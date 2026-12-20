import type { MarketGuideContent, ShipEvidence } from "./types";

// Shipping evidence per Index entry id, Austria. Read on each seller's own
// shipping or product page on 2026-12-20; "not stated" means the page did not
// say. Ids are the latest-harvest entries of src/content/polyphenol-index/*.yaml
// (the page loads getIndexEntries({ latest: true })). English master copy:
// ~/brain/Attimo/edits/at-buying-guide-en.md.
export const AT_SHIPPING: Record<string, ShipEvidence> = {
  "rapunzel-polyphenolia": { ships: "yes", basis: "lists country", route: "webshop", days: "not stated", cost: "14 €", quote: "Lieferung ausschließlich innerhalb Deutschlands und nach Österreich.", source_url: "https://shop.rapunzel.de/versand-und-zahlungsbedingungen/", checked: "2026-12-20", notes: "Eigener Onlineshop, nur Deutschland und Österreich; Versand nach Österreich 14 € je Bestellung, Übergabe an DHL innerhalb von zwei Werktagen" },
  "fratelli-carbone-deciso-2627": { ships: "yes", basis: "lists country", route: "webshop", days: "not stated", cost: "15 €", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Versand aus der Ölmühle in der Basilikata; Österreich ausdrücklich genannt, 15 €, Lieferzeit in die EU nicht angegeben" },
  "fratelli-carbone-equilibrato-2627": { ships: "yes", basis: "lists country", route: "webshop", days: "not stated", cost: "15 €", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Derselbe Shop und dieselben Bedingungen wie beim Deciso" },
  "oro-del-desierto-picual": { ships: "yes", basis: "lists country", route: "retailer", seller: "Oliva Oliva", days: "not stated", cost: "11,50 € zzgl. MwSt.", quote: "Germany, Austria, Vatican City, Italy", source_url: "https://olivaoliva.com/en/content/9-shipping-costs", checked: "2026-12-20", notes: "Über den spanischen Feinkosthändler Oliva Oliva; Österreich steht in dessen Versandzone T, unter 2 kg nennt die Seite 11,50 € und an anderer Stelle 11,95 € zzgl. MwSt., Lieferzeit nicht angegeben" },
  "olvlimits-green-machine-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "2–6 Werktage", cost: "not stated", free_from: "50 €", quote: "Orders ship from the Netherlands, with fast delivery across the EU.", source_url: "https://www.sourceknown.com/en-be/policies/shipping-policy", checked: "2026-12-20", notes: "OlvLimits heißt jetzt SOURCE KNOWN; Versand aus den Niederlanden, in die EU in 2 bis 6 Werktagen, Österreich nicht eigens genannt" },
  "pj-kabos-phenolic-shot-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "kostenlos", quote: "Free EU shipping on all orders!", source_url: "https://www.pjkabos.gr/policies/shipping-policy", checked: "2026-12-20", notes: "Kostenloser Versand in der EU; Lieferzeit nicht angegeben" },
  "pamako-monovarietal": { ships: "yes", basis: "EU-wide statement", route: "webshop", seller: "Pamako UK", days: "not stated", cost: "£19.99", quote: "EU delivery is £19.99.", source_url: "https://www.pamako.co.uk/", checked: "2026-12-20", notes: "Die griechische Seite hat keinen Shop; der britische Shop von Pamako liefert für 19,99 £ in die EU" },
  "morocco-gold": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "kostenlos", quote: "Standard delivery within the USA, Canada, Australia, Europe & UK – Free", source_url: "https://morocco-gold.com/shop/morocco-gold-extra-virgin-olive-oil/", checked: "2026-12-20", notes: "Kostenloser Standardversand nach Europa; Lieferzeit nicht je Land angegeben" },
  "olive-oil-club-picholine": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", free_from: "100 €", quote: "We ship all over Europe - Free delivery above €100", source_url: "https://oliveoilclub.myshopify.com/", checked: "2026-12-20", notes: "Versand in ganz Europa, kostenlos ab 100 €; Kosten darunter und Lieferzeit nicht angegeben" },
  "deliba-ottobratico": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", quote: "Orders to supported destinations in Europe and the United Kingdom are fulfilled from Italy", source_url: "https://delibaoliveoil.com/policies/shipping-policy", checked: "2026-12-20", notes: "Liefert aus Italien nach Europa; Österreich steht nur in der Länderauswahl, Kosten und Lieferzeit erst im Checkout sichtbar" },
  "the-governor-limited-2627": { ships: "yes", basis: "EU-wide statement", route: "retailer", seller: "The Olivest", days: "3–6 Werktage", cost: "not stated", free_from: "349 €", quote: "Free shipping for orders in Europe more than €349 EUR (vat included) delivered via DHL Economy shipping method.", source_url: "https://theolivest.com/policies/shipping-policy", checked: "2026-12-20", notes: "Der Shop des Herstellers liefert nur im Vereinigten Königreich; der griechische Händler The Olivest versendet in Europa, DHL Express in 3 bis 6 Werktagen, Kosten erst im Checkout" },
  "blueprint-snake-oil": { ships: "yes", basis: "worldwide statement", route: "webshop", days: "1–3 Wochen", cost: "not stated", quote: "All other international destinations | 1–3 weeks", source_url: "https://blueprint.bryanjohnson.com/policies/shipping-policy", checked: "2026-12-20", notes: "Der eigene Shop versendet international; Österreich steht nicht in der Liefertabelle, 1 bis 3 Wochen für die übrigen Länder, Versandkosten erst im Checkout" },
  "olio-intini-coratina": { ships: "not stated", basis: "none", route: "request", days: "not stated", cost: "not stated", quote: "Per spedizioni all'estero o richieste particolari compilate il form contatti e cercheremo di soddisfare le vostre esigenze.", source_url: "https://oliointini.it/prodotto/coratina/", checked: "2026-12-20", notes: "Ausland auf Anfrage über das Kontaktformular" },
  "laconiko-zoi-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "", source_url: "https://laconiko.com/", checked: "2026-12-20", notes: "Shop in den USA ohne Versandbedingungen auf der Website; Versand nach Österreich nicht bestätigt" },
  "marina-palusci-novus-2627": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Op dit moment verzenden wij uitsluitend binnen Nederland.", source_url: "https://olijfoliemarkt.nl/policies/shipping-policy", checked: "2026-12-20", notes: "Der Händler versendet nur innerhalb der Niederlande" },
  "olivea-ultra-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Olive oil ships within the US only.", source_url: "https://www.myolivea.com/pages/llms-full-txt", checked: "2026-12-20", notes: "Olivenöl nur innerhalb der USA" },
  "kyoord-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Kyoord is currently shipping to addresses in the United States and Canada.", source_url: "https://kyoord.com/policies/shipping-policy", checked: "2026-12-20", notes: "Nur USA und Kanada" },
  "oleum-crete-koroneiki": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Free delivery on all UAE orders.", source_url: "https://oleumcrete.ae/policies/shipping-policy", checked: "2026-12-20", notes: "Nur Vereinigte Arabische Emirate" },
  "sakellaropoulos-fyllikon": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Telephone Orders 6932309909", source_url: "https://www.bioarmonia.gr/products", checked: "2026-12-20", notes: "Nur telefonische Bestellung in Griechenland" },
};

export const at: MarketGuideContent = {
  lang: "de",
  slug: "/de/polyphenolreiches-olivenoel-kaufen-oesterreich",
  market: "Österreich",
  country: "Austria",
  daysUnit: "Werktage",
  siblings: [],
  updated: "20. Dezember 2026",
  meta: {
    title: "Bestes Olivenöl in Österreich nach Labortest | ATTIMO",
    description: "Olivenöl-Test nach Laborbericht. Welche polyphenolreichen Olivenöle du nach Österreich bestellen kannst, wie viele Polyphenole sie haben und wie das Labor sie gemessen hat, und was der Versand nach Österreich kostet. Aktualisiert {updated}.",
  },
  nav: { glance: "Öle", criteria: "Kriterien", table: "Vergleich", oils: "Pro Öl", number: "Der Wert", faq: "FAQ" },
  hero: {
    eyebrow: "Kaufratgeber · Österreich",
    h1: "Bestes Olivenöl in Österreich nach Labortest",
    lead: "Ein Olivenöl-Test nach Laborbericht: alle polyphenolreichen Olivenöle, die du nach Österreich bestellen kannst, im Vergleich nach Polyphenolen, Preis und Lieferung.",
    cta: "Öle ansehen",
    ctaSecondary: "Was du prüfst",
    updatedLabel: "Aktualisiert",
    checkedLine: "Alle Angaben stammen von der Website des jeweiligen Herstellers",
  },
  glance: {
    eyebrow: "",
    h2: "{n} Öle mit veröffentlichtem Polyphenolwert",
    introPre: "Die reichsten an Oleocanthal und Oleacein zuerst, wie im ",
    introLink: "Polyphenol-Index",
    introPost: ". Das sind die zwei am besten erforschten Polyphenole. Labore messen sie auf dieselbe Weise, egal mit welcher Methode. Öle, die nur einen Gesamtwert veröffentlichen, stehen am Ende.",
    labels: { value: "€ je 100 mg Oleocanthal + Oleacein", attimoName: "ATTIMO Coratina", attimoSub: "Belgische Marke · auch Peranzana und Picual", price: "Preis", priceNote: "Preis des Herstellers, {verified}", method: "Gemessen mit", methodLink: "was bedeutet das?", compounds: "Oleocanthal + Oleacein", total: "Polyphenole gesamt", buy: "Kaufen", cost: "Versand", days: "Lieferzeit", source: "Quelle", notStated: "nicht angegeben", attimoAlso: "Auch {peranzana} und {picual}" },
  },
  criteria: {
    eyebrow: "Was du prüfst",
    h2: "Ein gutes polyphenolreiches Öl zeigt Erntedatum, Laborbericht, Messmethode und Versand",
    intro: "",
    items: [
      { key: "report", title: "Ein Laborbericht, den du öffnen kannst", text: "Polyphenole sind die Stoffe, die Olivenöl bitter und pfeffrig machen. Auf sie gehen die meisten erforschten Gesundheitswirkungen des Öls zurück. Eine Zahl auf dem Etikett ist eine Behauptung. Mit einem Laborbericht, auf dem der Name des Labors steht, kannst du sie prüfen.", weight: 30, icon: "/icons/flask.svg" },
      { key: "delivery", title: "Versand nach Österreich", text: "Viele polyphenolreiche Marken verkaufen nur in den USA. Die eigene Website des Verkäufers sollte Österreich nennen oder EU-weiten Versand angeben, mit Kosten und Lieferzeit.", weight: 30, icon: "/icons/branch-2.svg" },
      { key: "method", title: "Die Messmethode neben dem Wert", text: "Labore messen Polyphenole auf verschiedene Weise. Dasselbe Öl kann mit einer Methode 20 bis 48 % höher ausfallen als mit einer anderen. Ein Wert ohne seine Methode lässt sich deshalb nicht vergleichen.", weight: 20, icon: "/icons/olive.svg" },
      { key: "origin", title: "Ein Erntedatum und eine genannte Sorte", text: "Der Polyphenolgehalt sinkt ab dem Tag der Pressung, darum zeigt dir das Erntedatum, wie viel noch übrig ist. Auf Supermarktöl steht selten eins, weil es Öle aus mehreren Ernten mischt.", weight: 20, icon: "/icons/basket-2.svg" },
    ],
  },
  table: {
    eyebrow: "Vergleich",
    h2: "Vergleiche die Öle nach Polyphenolen, Preis und Versand",
    intro: "Klick auf eine Spalte, um danach zu sortieren. Klick auf ein Öl, um seine Karte zu öffnen.",
    footnotes: [
      "Polyphenole in mg/kg, aus dem Laborbericht des jeweiligen Herstellers.",
      "Preise laut Hersteller, Stand {verified}. Dollar- und Pfundpreise sind zum Kurs der Europäischen Zentralbank in Euro umgerechnet.",
      "Versandkosten wie am {checked} auf der Website des Verkäufers angegeben.",
    ],
    cols: { oil: "Öl", compounds: "Oleocanthal + Oleacein", total: "Polyphenole gesamt", method: "Messmethode", price: "Preis je 500 ml", value: "Preis je 100 mg Oleocanthal + Oleacein", buy: "Kaufen in Österreich", days: "Lieferzeit", score: "Punkte" },
    buy: { webshop: "Webshop, versendet nach Österreich", webshopEu: "Webshop, versendet EU-weit", webshopWorld: "Webshop, versendet international", retailer: "Über einen Händler", distributor: "Über einen Vertriebspartner", request: "Auf Anfrage" },
    footnote: "mg/kg. Versandangaben am {checked} auf der Website jedes Verkäufers gelesen; der Satz steht hinter dem Quellenlink. Polyphenolwerte stammen aus dem Polyphenol-Index, wo jede Zahl auf ihren Bericht verlinkt. Preise sind die des Herstellers, gelesen im {verified}.",
    links: {
      index: { title: "Der Polyphenol-Index", text: "Jedes Olivenöl der Welt, das einen Polyphenolwert veröffentlicht, auf einer Seite, sortiert nach den zwei Hauptstoffen." },
      methods: { title: "Warum Methoden sich unterscheiden", text: "HPLC, NMR und Folin-Ciocalteu liefern für dasselbe Öl verschiedene Zahlen. Was jede Methode misst, und was du vergleichen kannst." },
    },
  },
  oils: {
    eyebrow: "Pro Öl",
    h2: "Was jedes Öl zeigt und was nicht",
    intro: "Dieselben vier Kriterien, pro Öl ausgeschrieben. Plus und Minus kommen direkt aus dem, was der Hersteller veröffentlicht.",
    labels: { score: "Punkte", pros: "Plus", cons: "Minus", forWho: "Für wen", standsOut: "Warum es heraussticht", buy: "Kaufen", price: "Preis", source: "Quelle", priceOnSite: "nicht angegeben" },
    pros: { report: "Laborbericht online", hplc: "Oleocanthal und Oleacein getrennt ausgewiesen", method: "Methode benannt", origin: "Sorte und Ernte benannt", shipsNl: "Versendet nach Österreich, {days}", shipsEu: "Versendet EU-weit" },
    cons: { nmr: "Gesamtwert mit NMR gemessen: zählt eine lange Liste phenolischer Verbindungen mit vollem Gewicht, schwere abgeleitete Moleküle eingeschlossen, und fällt für dasselbe Öl 20 bis 48 % höher aus als HPLC. Vergleiche über Oleocanthal + Oleacein.", shipping: "Versand {cost}", shippingFree: "Versand {cost}, kostenlos ab {free}", noReport: "Kein Bericht zum Öffnen", noMethod: "Methode nicht angegeben", totalOnly: "Nur ein Gesamtwert, keine einzelnen Stoffe", noDays: "Lieferzeit nach Österreich nicht angegeben", nlNotNamed: "Österreich nicht eigens genannt", noOrigin: "Sorte oder Ernte nicht benannt" },
    perOil: {
      "attimo-coratina-2627": { cons: ["Noch keine Geschäfte in {market}"], forWho: "Wer Olivenöl als täglichen Shot nimmt oder ein kräftiges, bitteres, pfeffriges Öl zum Verfeinern eines Gerichts will.", standsOut: "Bio-zertifiziert. Bericht, Methode, Sorte und Erntedatum stehen alle online." },
      "the-governor-limited-2627": { standsOut: "Lianolia aus Agios Mattheos auf Korfu, gepresst in der eigenen Mühle von The Governor. Das Zertifikat 2026/27 nennt den Erntemonat, das Produktionsdatum und die Mühle." },
      "olvlimits-green-machine-2627": { standsOut: "OlvLimits heißt seit 2026 SOURCE KNOWN. Eine niederländische Marke, die früh geerntete Coratina aus Apulien abfüllt. Das Zertifikat 2026/27 nennt 1.733 gesamt mit NMR, die zwei Hauptstoffe machen etwa ein Sechstel davon aus." },
      "pj-kabos-phenolic-shot-2627": { standsOut: "Der Wert für 2026/27, 818 mg/kg mit HPLC, steht im Produkttext, ohne Dokument und ohne einzelne Stoffe. Für 2025/26 stand dasselbe Öl bei 1.473 mit NMR und 995 mit HPLC." },
      "fratelli-carbone-deciso-2627": { standsOut: "Eine Coratina aus dem Landesinneren der Basilikata, gepresst am 16. Oktober 2026 und im Karton zu sechs Flaschen à 75 cl verkauft." },
      "fratelli-carbone-equilibrato-2627": { standsOut: "Eine Mischung aus Peranzana, Favolosa und einer dritten Sorte, die der Hersteller Coriana schreibt. Jede wird für sich gepresst und dann vermischt. Der Laborbericht nennt kein Erntejahr und ist auf den 6. November 2026 datiert." },
    },
  },
  number: {
    eyebrow: "Der Wert",
    h2: "So liest du einen Polyphenolwert",
    intro: "Ein Polyphenolwert gibt die Milligramm Polyphenole in einem Kilo Öl an. Was er bedeutet, hängt an zwei Dingen: welche Stoffe gezählt wurden und wie.",
    steps: [
      { title: "Der Gesamtwert zählt Dutzende Stoffe zusammen", text: "Zwei davon, Oleocanthal und Oleacein, sind am besten erforscht. Oleocanthal sorgt für das pfeffrige Kratzen hinten im Hals." },
      { title: "Die Messmethode verändert den Gesamtwert", text: "NMR zählt eine längere Liste von Stoffen als HPLC und fällt deshalb für dasselbe Öl höher aus. Beide Werte stimmen." },
      { title: "Oleocanthal und Oleacein lassen sich über Methoden hinweg vergleichen", text: "Labore messen diese zwei Stoffe gleich, auf etwa 10 % genau. Damit sind sie die fairste Grundlage, um Öle zu vergleichen, die mit verschiedenen Methoden gemessen wurden." },
    ],
    cta: "So funktioniert jede Messmethode",
    visual: { title: "Verschiedene Methoden liefern verschiedene Polyphenolwerte", caption: "Beide Gesamtwerte und der Wert für Oleocanthal + Oleacein stammen aus den zwei veröffentlichten Zertifikaten des Herstellers für dasselbe Öl.", compounds: "Oleocanthal + Oleacein, NMR" },
  },
  avoid: {
    eyebrow: "Was im Regal bleibt",
    h2: "Vier Zeichen, eine Flasche zurückzustellen",
    items: [
      { title: "Kein Erntedatum", text: "Ein Mindesthaltbarkeitsdatum allein sagt dir nicht, wie alt das Öl ist." },
      { title: "\"Reich an Polyphenolen\" ohne Zahl", text: "Ohne Milligramm pro Kilo lässt sich die Behauptung weder prüfen noch vergleichen." },
      { title: "Eine Zahl ohne Methode oder Bericht", text: "Sie lässt sich weder mit anderen Ölen vergleichen noch prüfen." },
      { title: "\"Nativ extra\" als Qualitätsversprechen", text: "Nativ extra ist die Mindestanforderung der Kategorie. Es sagt nichts über Frische oder Polyphenole aus." },
    ],
  },
  attimo: {
    eyebrow: "ATTIMO in Österreich",
    h2: "Drei sortenreine Öle, früh geerntet",
    intro: "Frisch aus der letzten Ernte, mit dem Laborbericht online.",
  },
  faq: {
    heading: "Häufige Fragen",
    items: [
      { question: "Versendet ATTIMO nach Österreich?", answer: "Ja. Der Versand kostet {standard} und ist ab {freeFrom} kostenlos. Die Lieferung dauert {daysText}." },
      { question: "Welches Öl, das du in Österreich bekommst, hat den höchsten Polyphenolwert?", answer: "Das hängt davon ab, wie gemessen wurde. Die Tabelle zeigt jeden veröffentlichten Wert mit seiner Methode, und die zwei Hauptstoffe in einer eigenen Spalte. ATTIMO Coratina 26/27 misst 1.094 mg/kg (HPLC, IOC-Methode 2), davon 307 mg/kg Oleocanthal plus Oleacein." },
      { question: "Sind Supermarktöle von Billa, Spar, Hofer oder Lidl in diesem Test?", answer: "Nein. Dieser Ratgeber vergleicht Öle, deren Hersteller einen Polyphenolwert mit Laborbericht veröffentlicht. Supermarktöl nennt meist weder einen Polyphenolwert noch ein Erntedatum, also gibt es nichts, was in die Tabelle käme." },
      { question: "Wie vergleiche ich verschiedene Marken?", answer: "So, wie es dieser Ratgeber macht. Zuerst ein echtes Erntedatum auf der Flasche, damit du weißt, wie alt das Öl ist. Dann ein Polyphenolwert mit dem Laborbericht dahinter und der Methode, mit der gemessen wurde, denn verschiedene Methoden liefern verschiedene Werte für dasselbe Öl. Bei unterschiedlichen Methoden vergleichst du Oleocanthal + Oleacein, denn die weist jedes Labor einzeln aus. Zuletzt prüfst du auf der Website der Marke, ob sie nach {market} liefert, in wie vielen Tagen und zu welchen Kosten." },
      { question: "Kann ich ATTIMO in einem Geschäft in Österreich kaufen?", answer: "Derzeit über den Webshop. Geschäfte in Österreich werden hier genannt, sobald es sie gibt." },
      { question: "Wann wird die Ernte 26/27 verschickt?", answer: "Ab Anfang Jänner 2027. Gepresst wird seit Mitte Oktober 2026." },
      { question: "Wie bewahre ich ein polyphenolreiches Olivenöl auf?", answer: "Dunkel, kühl und verschlossen. Licht, Sauerstoff und Wärme bauen Polyphenole ab. Eine geöffnete Flasche brauchst du innerhalb weniger Monate auf." },
    ],
  },
  verdict: {
    eyebrow: "Unser Rat",
    h2: "Wähl das Öl, das du von Anfang bis Ende prüfen kannst",
    body: "Eine hohe Zahl ist erst etwas wert mit einem Bericht, einer Methode und einem Erntedatum dahinter, und mit einer Marke, die sagt, dass sie nach Österreich versendet.",
    cta: "ATTIMO-Öle ansehen",
  },
};
