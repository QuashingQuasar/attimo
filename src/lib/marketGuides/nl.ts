import type { MarketGuideContent, ShipEvidence } from "./types";

// Shipping evidence per Index entry id, Netherlands. Rechecked on each seller's own
// shipping or product page on 2026-12-20; "not stated" means the page did not
// say, and a fact that could not be confirmed is left out. Ids are the
// latest-harvest entries of src/content/polyphenol-index/*.yaml (the page loads
// getIndexEntries({ latest: true })).
export const NL_SHIPPING: Record<string, ShipEvidence> = {
  "the-governor-limited-2627": { ships: "yes", basis: "EU-wide statement", route: "retailer", seller: "The Olivest", days: "3–6 werkdagen", cost: "not stated", free_from: "€349", quote: "Free shipping for orders in Europe more than €349 EUR (vat included) delivered via DHL Economy shipping method.", source_url: "https://theolivest.com/policies/shipping-policy", checked: "2026-12-20", notes: "De webshop van de producent verzendt alleen in het Verenigd Koninkrijk; de Griekse winkel The Olivest verzendt in Europa, DHL Express in 3 tot 6 werkdagen, kosten berekend bij het afrekenen" },
  "olvlimits-green-machine-2627": { ships: "yes", basis: "lists country", route: "webshop", days: "1 werkdag", cost: "not stated", free_from: "€50", quote: "Netherlands: 1 business day", source_url: "https://www.sourceknown.com/en-be/policies/shipping-policy", checked: "2026-12-20", notes: "OlvLimits heet nu SOURCE KNOWN (olvlimits.com stuurt door naar sourceknown.com); verzendt vanuit Nederland" },
  "marina-palusci-novus-2627": { ships: "yes", basis: "lists country", route: "retailer", seller: "Olijfoliemarkt", days: "1–3 werkdagen", cost: "€6,99", free_from: "€80", quote: "De leveringstijd binnen Nederland is meestal 1-3 werkdagen, afhankelijk van de locatie.", source_url: "https://www.olijfoliemarkt.nl/", checked: "2026-12-20", notes: "Via de Nederlandse webwinkel Olijfoliemarkt, die volgens zijn verzendbeleid alleen binnen Nederland verzendt" },
  "pj-kabos-phenolic-shot-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratis", quote: "Free EU shipping on all orders!", source_url: "https://www.pjkabos.gr/policies/shipping-policy", checked: "2026-12-20", notes: "Gratis verzending in de EU; levertijd niet vermeld" },
  "fratelli-carbone-deciso-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "€15", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Verzendt vanuit de oliemolen in Basilicata; naar de EU €15, levertijd naar de EU niet vermeld" },
  "fratelli-carbone-equilibrato-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "€15", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Zelfde webshop en voorwaarden als Deciso" },
  "blueprint-snake-oil": { ships: "yes", basis: "lists country", route: "retailer", seller: "BONO", days: "volgende werkdag", cost: "€4,95", free_from: "€35", quote: "Voor 23:59 besteld in Nederland (elke dag behalve zaterdag), is morgen al in huis.", source_url: "https://support.bono.nl/nl/articles/8979368-wat-is-jullie-levertijd", checked: "2026-12-20", notes: "Via BONO, officiële Europese partner van Blueprint; fles van 750 ml voor €43,95" },
  "rapunzel-polyphenolia": { ships: "yes", basis: "lists country", route: "retailer", seller: "Piccantino", days: "3 werkdagen", cost: "€6,90", free_from: "€59,90", quote: "Nederland: Gratis standaardverzending vanaf € 59,90", source_url: "https://www.piccantino.nl/rapunzel/organic-extra-virgin-polyphenolia-olive-oil", checked: "2026-12-20", notes: "De webshop van Rapunzel levert alleen in Duitsland en Oostenrijk; via de Nederlandse webshop van Piccantino, fles van 250 ml voor €12,99" },
  "oro-del-desierto-picual": { ships: "yes", basis: "lists country", route: "retailer", seller: "Oliva Oliva", days: "not stated", cost: "€11,50 excl. btw", quote: "Belgium, France, Luxembourg, Monaco, Netherlands", source_url: "https://olivaoliva.com/en/content/9-shipping-costs", checked: "2026-12-20", notes: "Via Spaanse speciaalzaak Oliva Oliva; Nederland staat in hun verzendzone S, levertijd niet vermeld" },
  "pamako-monovarietal": { ships: "yes", basis: "EU-wide statement", route: "webshop", seller: "Pamako UK", days: "not stated", cost: "£19.99", quote: "EU delivery is £19.99.", source_url: "https://www.pamako.co.uk/", checked: "2026-12-20", notes: "De Griekse site heeft geen webshop; de Britse webshop van Pamako verzendt naar de EU voor £19,99" },
  "morocco-gold": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratis", quote: "Standard delivery within the USA, Canada, Australia, Europe & UK – Free", source_url: "https://morocco-gold.com/shop/morocco-gold-extra-virgin-olive-oil/", checked: "2026-12-20", notes: "Gratis standaardverzending naar Europa; levertijd niet per land vermeld" },
  "olive-oil-club-picholine": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", free_from: "€100", quote: "We ship all over Europe - Free delivery above €100", source_url: "https://oliveoilclub.myshopify.com/", checked: "2026-12-20", notes: "Verzendt door heel Europa, gratis vanaf €100; kosten daaronder en levertijd niet vermeld" },
  "deliba-ottobratico": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", quote: "Orders to supported destinations in Europe and the United Kingdom are fulfilled from Italy", source_url: "https://delibaoliveoil.com/policies/shipping-policy", checked: "2026-12-20", notes: "Levert in Europa vanuit Italië; landen, kosten en levertijd pas zichtbaar bij het afrekenen" },
  "olio-intini-coratina": { ships: "not stated", basis: "none", route: "request", days: "not stated", cost: "not stated", quote: "Per spedizioni all'estero o richieste particolari compilate il form contatti e cercheremo di soddisfare le vostre esigenze.", source_url: "https://oliointini.it/prodotto/coratina/", checked: "2026-12-20", notes: "Buitenland op aanvraag via het contactformulier" },
  "laconiko-zoi-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "", source_url: "https://laconiko.com/", checked: "2026-12-20", notes: "Webshop in de VS zonder verzendbeleid op de site; verzending naar Nederland niet bevestigd" },
  "olivea-ultra-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Olive oil ships within the US only.", source_url: "https://www.myolivea.com/pages/llms-full-txt", checked: "2026-12-20", notes: "Olijfolie alleen binnen de VS" },
  "kyoord-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Kyoord is currently shipping to addresses in the United States and Canada.", source_url: "https://kyoord.com/policies/shipping-policy", checked: "2026-12-20", notes: "Alleen VS en Canada" },
  "oleum-crete-koroneiki": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Free delivery on all UAE orders.", source_url: "https://oleumcrete.ae/policies/shipping-policy", checked: "2026-12-20", notes: "Alleen Verenigde Arabische Emiraten" },
  "sakellaropoulos-fyllikon": { ships: "not stated", basis: "none", route: "none", days: "not stated", quote: "Telephone Orders 6932309909", source_url: "https://www.bioarmonia.gr/products", checked: "2026-12-20", notes: "Alleen telefonische bestelling in Griekenland" },
};

export const nl: MarketGuideContent = {
  lang: "nl",
  slug: "/nl/polyfenolrijke-olijfolie-kopen-nederland",
  market: "Nederland",
  country: "Netherlands",
  daysUnit: "werkdagen",
  siblings: [{ href: "/nl/polyfenolrijke-olijfolie-kopen-belgie", label: "Koop je in België? Naar de Belgische gids →" }],
  updated: "20 december 2026",
  meta: {
    title: "Polyfenolrijke olijfolie kopen in Nederland | ATTIMO",
    description:
      "Koopgids voor polyfenolrijke olijfolie in Nederland. Welke oliën je er kunt kopen, hoe hoog hun polyfenolgetal is en hoe dat gemeten werd, en wat verzending naar Nederland kost. Bijgewerkt {updated}.",
  },
  nav: { glance: "Oliën", criteria: "Criteria", table: "Vergelijking", oils: "Per olie", number: "Het getal", faq: "FAQ" },
  hero: {
    eyebrow: "Koopgids · Nederland",
    h1: "Polyfenolrijke olijfolie kopen in Nederland",
    lead: "Elke polyfenolrijke olijfolie die je in Nederland kunt bestellen, vergeleken op polyfenolen, prijs en verzending.",
    cta: "Bekijk de oliën",
    ctaSecondary: "Waar je op let",
    updatedLabel: "Bijgewerkt",
    checkedLine: "Gegevens van de eigen website van elke producent",
  },
  glance: {
    eyebrow: "",
    h2: "{n} oliën met een gepubliceerd polyfenolgetal",
    introPre: "De rijkste aan oleocanthal en oleaceïne eerst, zoals in de ",
    introLink: "Polyfenolindex",
    introPost: ". Dat zijn de twee best onderzochte polyfenolen. Labs meten ze op dezelfde manier, met welke methode ook. Oliën die alleen een totaal publiceren, staan achteraan.",
    labels: { value: "€ per 100 mg oleocanthal + oleaceïne", attimoName: "ATTIMO Coratina", attimoSub: "België · ook Peranzana en Picual", price: "Prijs", priceNote: "prijs van de producent, {verified}", method: "Gemeten met", methodLink: "wat betekent dit?", compounds: "Oleocanthal + oleaceïne", total: "Totaal polyfenolen", buy: "Kopen", cost: "Verzendkosten", days: "Levertijd", source: "Bron", notStated: "niet vermeld", attimoAlso: "Ook {peranzana} en {picual}" },
  },
  criteria: {
    eyebrow: "Hoe we beoordelen",
    h2: "Een goede polyfenolrijke olie vermeldt oogstdatum, labrapport, meetmethode en verzending",
    intro: "",
    items: [
      { key: "report", title: "Een labrapport dat je kunt openen", text: "Polyfenolen zijn de stoffen die olijfolie bitter en peperig maken. De meeste onderzochte gezondheidseffecten van olijfolie komen op hun rekening. Een getal op het etiket is een claim. Met een labrapport waarop de naam van het lab staat, kun je die claim nagaan.", weight: 30, icon: "/icons/flask.svg" },
      { key: "delivery", title: "Verzending naar je land", text: "Veel polyfenolrijke merken verkopen alleen in de Verenigde Staten. De website van de verkoper zelf hoort je land te noemen, of te zeggen dat hij in de hele EU levert, met de verzendkosten en de levertijd erbij.", weight: 30, icon: "/icons/branch-2.svg" },
      { key: "method", title: "De meetmethode naast het getal", text: "Labs meten polyfenolen op verschillende manieren. Dezelfde olie kan met de ene methode 20 tot 48% hoger uitkomen dan met de andere. Een getal zonder methode kun je dus niet vergelijken.", weight: 20, icon: "/icons/olive.svg" },
      { key: "origin", title: "Een oogstdatum en de naam van de variëteit", text: "Polyfenolen nemen af vanaf de dag dat de olie geperst wordt. De oogstdatum vertelt je dus hoeveel er nog over is. Supermarktolie vermeldt die zelden, omdat er oliën van verschillende oogsten in gemengd zijn.", weight: 20, icon: "/icons/basket-2.svg" },
    ],
  },
  table: {
    eyebrow: "Vergelijking",
    h2: "Vergelijk de oliën op polyfenolen, prijs en verzending",
    intro: "Klik op een kolom om erop te sorteren. Klik op een olie om de details te openen.",
    footnotes: [
      "Polyfenolen in mg/kg, uit het labrapport van elke producent.",
      "Prijzen zijn die van de producent zelf, nagekeken in {verified}. Prijzen in dollar en pond zijn omgerekend naar euro tegen de koers van de Europese Centrale Bank.",
      "Verzendkosten zoals vermeld op de website van de verkoper op {checked}.",
    ],
    cols: { oil: "Olie", compounds: "Oleocanthal + oleaceïne", total: "Totaal polyfenolen", method: "Meetmethode", price: "Prijs per 500 ml", value: "Prijs per 100 mg oleocanthal + oleaceïne", buy: "Kopen in Nederland", days: "Levertijd", score: "Score" },
    buy: { webshop: "Webshop, verzendt naar Nederland", webshopEu: "Webshop, verzendt EU-breed", webshopWorld: "Webshop, verzendt internationaal", retailer: "Via winkel", distributor: "Via distributeur", request: "Op aanvraag" },
    footnote: "mg/kg. Verzendinformatie gelezen op de website van elke verkoper op {checked}; de zin staat achter de bron. Polyfenolgetallen komen uit de Polyfenolindex, waar elk cijfer naar het rapport linkt. Prijzen zijn die van de producent, gelezen in {verified}.",
    links: {
      index: { title: "De Polyfenolindex", text: "Elke olijfolie ter wereld die een polyfenolgetal publiceert, op één pagina, gerangschikt op de twee hoofdstoffen." },
      methods: { title: "Waarom methodes verschillen", text: "HPLC, NMR en Folin-Ciocalteu geven voor dezelfde olie andere getallen. Wat elke methode meet, en wat je met elkaar kunt vergelijken." },
    },
  },
  oils: {
    eyebrow: "Per olie",
    h2: "Wat elke olie wel en niet laat zien",
    intro: "Dezelfde vier criteria, nu per olie uitgeschreven. Plus en min komen rechtstreeks uit wat de producent publiceert.",
    labels: { score: "Score", pros: "Plus", cons: "Min", forWho: "Voor wie", standsOut: "Waarom ze opvalt", buy: "Kopen", price: "Prijs", source: "Bron", priceOnSite: "niet vermeld" },
    pros: { report: "Labrapport online in te zien", hplc: "Oleocanthal en oleaceïne apart gerapporteerd", method: "Methode benoemd", origin: "Variëteit en oogst benoemd", shipsNl: "Verzendt naar Nederland, {days}", shipsEu: "Verzendt EU-breed" },
    cons: { nmr: "Totaal gemeten met NMR: telt een lange lijst fenolische stoffen voor hun volle gewicht mee, ook zware afgeleide moleculen, en valt daardoor voor dezelfde olie 20 tot 48% hoger uit dan HPLC. Vergelijk op oleocanthal + oleaceïne.", shipping: "Verzending {cost}", shippingFree: "Verzending {cost}, gratis vanaf {free}", noReport: "Geen rapport te openen", noMethod: "Methode niet vermeld", totalOnly: "Alleen een totaal, geen afzonderlijke stoffen", noDays: "Levertijd naar Nederland niet vermeld", nlNotNamed: "Nederland niet apart genoemd", noOrigin: "Variëteit of oogst niet benoemd" },
    perOil: {
      "attimo-coratina-2627": { cons: ["Nog geen winkels in {market}"], forWho: "Wie olijfolie als dagelijks shotje neemt, of een krachtige, bittere, peperige olie wil om af te werken.", standsOut: "Gecertificeerd biologisch. Het rapport, de methode, de variëteit en de oogstdatum staan allemaal online." },
      "the-governor-limited-2627": { standsOut: "Lianolia uit Agios Mattheos op Korfoe, geperst in de eigen molen van The Governor. Het certificaat 2026/27 noemt de oogstmaand, de productiedatum en de molen." },
      "olvlimits-green-machine-2627": { forWho: "Wie morgen al een fles in huis wil: Nederlands merk, verzending binnen één werkdag.", standsOut: "OlvLimits heet sinds 2026 SOURCE KNOWN. Een Nederlands merk dat vroeg geoogste Coratina uit Puglia bottelt. Het certificaat 2026/27 geeft een totaal van 1.733 met NMR, waarvan de twee hoofdstoffen ongeveer een zesde zijn." },
      "pj-kabos-phenolic-shot-2627": { standsOut: "Het getal voor 2026/27, 818 mg/kg met HPLC, staat in de producttekst, zonder document en zonder afzonderlijke stoffen. Voor 2025/26 stond dezelfde olie op 1.473 met NMR en 995 met HPLC." },
      "fratelli-carbone-deciso-2627": { standsOut: "Een Coratina uit het binnenland van Basilicata, geperst op 16 oktober 2026 en verkocht per doos van zes flessen van 75 cl." },
      "fratelli-carbone-equilibrato-2627": { standsOut: "Een blend van Peranzana, Favolosa en een derde variëteit die de producent Coriana schrijft, elk apart geperst en daarna samengevoegd. Het labrapport vermeldt geen oogstjaar en is gedateerd op 6 november 2026." },
      "marina-palusci-novus-2627": { standsOut: "Een blend van Dritta en Leccino uit Pianella in de Abruzzen, geplukt in september 2026. Verkocht via winkels in Nederland, het Verenigd Koninkrijk en de VS." },
    },
  },
  number: {
    eyebrow: "Het getal",
    h2: "Hoe je een polyfenolgetal leest",
    intro: "Een polyfenolgetal is het aantal milligram polyfenolen in een kilo olie. Wat het betekent, hangt af van twee dingen: welke stoffen er geteld zijn, en hoe.",
    steps: [
      { title: "Het totaal telt tientallen stoffen op", text: "Twee daarvan, oleocanthal en oleaceïne, zijn het best onderzocht. Oleocanthal geeft de peperige prikkel achter in je keel." },
      { title: "De meetmethode verandert het totaal", text: "NMR telt een langere lijst stoffen mee dan HPLC en komt daardoor voor dezelfde olie hoger uit. Beide getallen kloppen." },
      { title: "Oleocanthal en oleaceïne vergelijk je ongeacht de methode", text: "Labs meten deze twee stoffen op dezelfde manier. Hun uitkomsten liggen binnen ongeveer 10% van elkaar. Zo zijn ze de eerlijkste maatstaf om oliën te vergelijken die met verschillende methodes gemeten zijn." },
    ],
    cta: "Hoe elke meetmethode werkt",
    visual: { title: "Verschillende methodes geven verschillende polyfenolgetallen", caption: "Beide totalen en het getal voor oleocanthal + oleaceïne komen uit de twee certificaten die de producent voor dezelfde olie publiceerde.", compounds: "Oleocanthal + oleaceïne, NMR" },
  },
  avoid: {
    eyebrow: "Wat je laat staan",
    h2: "Vier signalen om een fles terug te zetten",
    items: [
      { title: "Geen oogstdatum", text: "Een houdbaarheidsdatum alleen zegt niet hoe oud de olie is." },
      { title: "\"Rijk aan polyfenolen\" zonder getal", text: "Zonder milligram per kilo kun je de claim niet controleren of vergelijken." },
      { title: "Een getal zonder methode of rapport", text: "Je kunt het niet met andere oliën vergelijken, en ook niet controleren." },
      { title: "Alleen \"extra vierge\" als kwaliteitsclaim", text: "Extra vierge is de minimumeis van de categorie. Het zegt niets over versheid of polyfenolen." },
    ],
  },
  attimo: {
    eyebrow: "ATTIMO in Nederland",
    h2: "Drie monocultivar-oliën, vroeg geoogst",
    intro: "Vers van de laatste oogst, met het labrapport online.",
  },
  faq: {
    heading: "Veelgestelde vragen",
    items: [
      { question: "Verzendt ATTIMO naar Nederland?", answer: "Ja. Verzending kost {standard} en is gratis vanaf {freeFrom}. Bestellingen zijn binnen {daysText} in huis." },
      { question: "Welke olie in Nederland heeft het hoogste polyfenolgetal?", answer: "Dat hangt af van hoe er gemeten is. De tabel toont elk gepubliceerd getal met de methode erbij, en de twee hoofdstoffen in een eigen kolom. ATTIMO Coratina 26/27 meet 1.094 mg/kg (HPLC, IOC-methode 2), waarvan 307 mg/kg oleocanthal plus oleaceïne." },
      { question: "Hoe vergelijk ik verschillende merken?", answer: "Zoals deze gids het doet. Eerst een echte oogstdatum op de fles, zodat je weet hoe oud de olie is. Dan een polyfenolgetal met het labrapport erachter, en de methode waarmee dat is gemeten, want verschillende methodes geven verschillende getallen voor dezelfde olie. Verschillen de methodes, vergelijk dan op oleocanthal + oleaceïne, want elk lab rapporteert die apart. Dan of het merk naar {market} verzendt, in hoeveel dagen en tegen welke kosten, in eigen woorden." },
      { question: "Kan ik ATTIMO in een winkel in Nederland kopen?", answer: "Op dit moment via de webshop. Winkels die ATTIMO voeren worden hier vermeld zodra ze er zijn." },
      { question: "Wanneer wordt de oogst 26/27 verzonden?", answer: "Vanaf begin januari 2027. Het persen begon half oktober 2026." },
      { question: "Hoe bewaar ik een polyfenolrijke olijfolie?", answer: "Donker, koel en dicht. Licht, zuurstof en warmte breken polyfenolen af. Gebruik een geopende fles binnen een paar maanden." },
    ],
  },
  verdict: {
    eyebrow: "Ons advies",
    h2: "Kies de olie waarvan je alles kunt controleren",
    body: "Een hoog getal is pas iets waard met een rapport, een methode en een oogstdatum erbij, en met een merk dat zegt dat het naar Nederland verzendt.",
    cta: "Bekijk de ATTIMO-oliën",
  },
};
