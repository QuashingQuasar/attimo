import type { MarketGuideContent, ShipEvidence } from "./types";
import { en } from "./en";

// EUROPE buying guide, in English. A regional guide: it lists every oil of the
// Polyphenol Index that a buyer in Europe can order, with how each seller
// states that it ships there. Copy follows the English
// mother copy in en.ts; only the market facts and the Europe-specific lines differ.

// Shipping evidence per Index entry id, Europe. Rechecked on each seller's own
// shipping or product page on 2026-12-20; "not stated" means the page did not
// say, and a fact that could not be confirmed is left out. Ids are the
// latest-harvest entries of src/content/polyphenol-index/*.yaml (the page loads
// getIndexEntries({ latest: true })).
export const EUROPE_SHIPPING: Record<string, ShipEvidence> = {
  "olvlimits-green-machine-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "2–6 business days", cost: "not stated", free_from: "€50", quote: "Orders ship from the Netherlands, with fast delivery across the EU.", source_url: "https://www.sourceknown.com/en-be/policies/shipping-policy", checked: "2026-12-20", notes: "OlvLimits now trades as SOURCE KNOWN. Ships from the Netherlands: 1 business day there, 2 in Germany, 2 to 6 in the rest of the EU" },
  "pj-kabos-phenolic-shot-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "free", quote: "Free EU shipping on all orders!", source_url: "https://www.pjkabos.gr/policies/shipping-policy", checked: "2026-12-20", notes: "Free shipping in the EU; delivery time not stated" },
  "pamako-monovarietal": { ships: "yes", basis: "EU-wide statement", route: "webshop", seller: "Pamako UK", days: "not stated", cost: "£19.99", quote: "EU delivery is £19.99.", source_url: "https://www.pamako.co.uk/", checked: "2026-12-20", notes: "The Greek site has no shop; Pamako's UK shop ships to the EU for £19.99" },
  "morocco-gold": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "free", quote: "Standard delivery within the USA, Canada, Australia, Europe & UK – Free", source_url: "https://morocco-gold.com/shop/morocco-gold-extra-virgin-olive-oil/", checked: "2026-12-20", notes: "Free standard delivery to Europe; delivery time not stated per country. Scandinavia has its own rate, 230 kr for one bottle" },
  "olive-oil-club-picholine": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", free_from: "€100", quote: "We ship all over Europe - Free delivery above €100", source_url: "https://oliveoilclub.myshopify.com/", checked: "2026-12-20", notes: "Ships all over Europe, free above €100; cost below that and delivery time not stated" },
  "deliba-ottobratico": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", quote: "Orders to supported destinations in Europe and the United Kingdom are fulfilled from Italy", source_url: "https://delibaoliveoil.com/policies/shipping-policy", checked: "2026-12-20", notes: "Delivers to Europe from Italy; countries, cost and delivery time only shown at checkout" },
  "fratelli-carbone-deciso-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "€15", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Ships from the mill in Basilicata; €15 to the EU, free within Italy, delivery time to the EU not stated" },
  "fratelli-carbone-equilibrato-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "€15", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Same shop and terms as the Deciso" },
  "the-governor-limited-2627": { ships: "yes", basis: "EU-wide statement", route: "retailer", seller: "The Olivest", days: "3–6 business days", cost: "not stated", free_from: "€349", quote: "Free shipping for orders in Europe more than €349 EUR (vat included) delivered via DHL Economy shipping method.", source_url: "https://theolivest.com/policies/shipping-policy", checked: "2026-12-20", notes: "The producer's own shop delivers in the United Kingdom only. The Greek retailer The Olivest ships it across Europe, DHL Express in 3 to 6 business days, cost shown at checkout" },
  "blueprint-snake-oil": { ships: "yes", basis: "lists country", route: "retailer", seller: "BONO", days: "not stated", cost: "€4.95", free_from: "€35", quote: "Voor België geldt: bestel voor 23:30 uur, en ontvang je producten de volgende dag.", source_url: "https://support.bono.nl/nl/articles/8979368-wat-is-jullie-levertijd", checked: "2026-12-20", notes: "Through BONO, Blueprint's official European partner, in the Netherlands and Belgium (next business day there). Blueprint's own shop ships to other countries in 1 to 3 weeks" },
  "oro-del-desierto-picual": { ships: "yes", basis: "lists country", route: "retailer", seller: "Oliva Oliva", days: "not stated", cost: "from €11.50 excl. VAT", quote: "Belgium, France, Luxembourg, Monaco, Netherlands", source_url: "https://olivaoliva.com/en/content/9-shipping-costs", checked: "2026-12-20", notes: "Through the Spanish specialist Oliva Oliva, which lists its shipping zones per country: €11.50 to zones S and T (Benelux, France, Monaco, Germany, Austria, Italy), €13.75 to zone U (Denmark, Finland, Sweden, Greece, Ireland), €25 to zone V (Poland and other central and eastern EU countries), all excl. VAT" },
  "rapunzel-polyphenolia": { ships: "yes", basis: "lists country", route: "retailer", seller: "Piccantino", days: "3 business days", cost: "€6.90", free_from: "€54.90", quote: "Belgium: Free standard delivery from € 54,90", source_url: "https://www.piccantino.com/rapunzel/organic-extra-virgin-polyphenolia-olive-oil", checked: "2026-12-20", notes: "Rapunzel's own shop delivers in Germany and Austria only. The Austrian retailer Piccantino ships to other European countries; the rate shown is for Belgium" },
  "marina-palusci-novus-2627": { ships: "yes", basis: "lists country", route: "retailer", seller: "Olijfoliemarkt", days: "1–3 business days", cost: "€6.99", free_from: "€80", quote: "De leveringstijd binnen Nederland is meestal 1-3 werkdagen, afhankelijk van de locatie.", source_url: "https://www.olijfoliemarkt.nl/", checked: "2026-12-20", notes: "Through the Dutch shop Olijfoliemarkt. Its shipping policy names the Netherlands only; its banner also names Belgium and Germany. The rate shown is for the Netherlands" },
  "olio-intini-coratina": { ships: "not stated", basis: "none", route: "request", days: "not stated", cost: "not stated", quote: "Per spedizioni all'estero o richieste particolari compilate il form contatti e cercheremo di soddisfare le vostre esigenze.", source_url: "https://oliointini.it/prodotto/coratina/", checked: "2026-12-20", notes: "Abroad on request through the contact form; the site lists no countries or rates outside Italy" },
  "laconiko-zoi-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "", source_url: "https://laconiko.com/", checked: "2026-12-20", notes: "US shop with no shipping policy on the site; shipping to Europe not confirmed" },
  "olivea-ultra-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Olive oil ships within the US only.", source_url: "https://www.myolivea.com/pages/llms-full-txt", checked: "2026-12-20", notes: "Olive oil within the United States only" },
  "kyoord-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Kyoord is currently shipping to addresses in the United States and Canada.", source_url: "https://kyoord.com/policies/shipping-policy", checked: "2026-12-20", notes: "United States and Canada only" },
  "oleum-crete-koroneiki": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Free delivery on all UAE orders.", source_url: "https://oleumcrete.ae/policies/shipping-policy", checked: "2026-12-20", notes: "United Arab Emirates only" },
  "sakellaropoulos-fyllikon": { ships: "not stated", basis: "none", route: "none", days: "not stated", quote: "Telephone Orders 6932309909", source_url: "https://www.bioarmonia.gr/products", checked: "2026-12-20", notes: "Telephone orders in Greece only; no route to the rest of Europe found" },
};

export const europe: MarketGuideContent = {
  ...en,
  slug: "/buy-high-polyphenol-olive-oil-europe",
  market: "Europe",
  country: "Europe",
  regional: true,
  // ATTIMO's own range across its shipping tiers, filled from src/lib/shippingData.ts.
  attimoShipping: { cost: "{minCost} to {maxCost} by country", freeFrom: "{freeFrom} bottles in {freeCount} countries", days: "{minDays}–{maxDays} business days", daysText: "{daysRangeAll}", short: "{minCost} to {maxCost} by country" },
  siblings: [],
  updated: "20 December 2026",
  meta: {
    title: "Buying high-polyphenol olive oil in Europe | ATTIMO",
    description: "Buying guide for high-polyphenol olive oil in Europe. Which oils you can order from a European address, how high their polyphenol figure is and how it was measured, and what shipping costs. Updated {updated}.",
  },
  hero: {
    ...en.hero,
    eyebrow: "Buying guide · Europe",
    h1: "Buying high-polyphenol olive oil in Europe",
    lead: "Every high-polyphenol olive oil you can order in Europe, compared on polyphenols, price and delivery.",
    checkedLine: "Facts taken from each seller's own website",
  },
  glance: en.glance,
  criteria: {
    ...en.criteria,
    items: en.criteria.items,
  },
  table: {
    ...en.table,
    cols: { ...en.table.cols, buy: "How to buy in Europe" },
    buy: { webshop: "Web shop, ships to some European countries", webshopEu: "Web shop, ships EU-wide", webshopWorld: "Web shop, ships internationally", retailer: "Through a shop", distributor: "Through a distributor", request: "On request" },
    footnote: en.table.footnote,
  },
  oils: {
    ...en.oils,
    pros: { ...en.oils.pros, shipsNl: "Ships to some European countries, {days}", shipsEu: "Ships EU-wide" },
    cons: { ...en.oils.cons, noDays: "Delivery time not stated", nlNotNamed: "Europe not named separately" },
    perOil: {
      "attimo-coratina-2627": {
        cons: ["No free shipping to Liechtenstein, Malta, Norway and Switzerland"],
        forWho: "Anyone who takes olive oil as a daily shot, or wants a strong, bitter, peppery oil to finish a dish.",
        standsOut: "Certified organic. The report, the method, the variety and the harvest date are all online.",
      },
      "olvlimits-green-machine-2627": { forWho: "Anyone in or near the Netherlands who wants the bottle fast: Dutch brand, 1 business day there and 2 in Germany.", standsOut: "OlvLimits became SOURCE KNOWN in 2026. A Dutch brand bottling early-harvest Puglian Coratina. The 2026/27 certificate reads 1,733 in total by NMR, with the two headline compounds at about a sixth of it." },
    },
  },
  attimo: {
    eyebrow: "ATTIMO in Europe",
    h2: "Three single-variety oils, picked early",
    intro: "Fresh from the latest harvest, with the lab report online.",
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      { question: "Where can I buy high-polyphenol olive oil in Europe?", answer: "From the producers' own web shops or from a few specialist retailers. SOURCE KNOWN (formerly OlvLimits), PJ Kabos, Pamako, Morocco Gold, Fratelli Carbone and ATTIMO state on their own sites that they ship across Europe. The Governor, Blueprint, Oro del Desierto, Rapunzel and Marina Palusci reach European buyers through a retailer. The cards above give the route, the shipping cost and the source for each oil." },
      { question: "Which olive oil in Europe has the highest polyphenol figure?", answer: "It depends on how it was measured. The table shows every published figure with its method, and the two main compounds in their own column. ATTIMO Coratina 26/27 measures 1,094 mg/kg (HPLC, IOC Method 2), of which 307 mg/kg oleocanthal plus oleacein." },
      { question: "Can I order American high-polyphenol brands from Europe?", answer: "Few of them. Kyoord ships to the United States and Canada only. Olivea ships its olive oil within the United States only. Laconiko's site states no shipping policy, so shipping to Europe is not confirmed. Blueprint is sold in the Netherlands and Belgium through BONO, and its own shop ships to other countries in 1 to 3 weeks." },
      { question: "Does ATTIMO ship to my country?", answer: "ATTIMO ships from Belgium to 31 European countries. Shipping costs {standard} and is free from {freeFrom}. Orders arrive within {daysText}. The shipping page lists the rate and delivery time for every country." },
      { question: "How do I compare different brands?", answer: "The way this guide does it. First a real harvest date on the bottle, so you know how old the oil is. Then a polyphenol figure with the lab report behind it, and the method it was measured with, because different methods give different figures for the same oil; when methods differ, compare on oleocanthal + oleacein, which every lab reports separately. Then whether the brand ships to your country, in how many days and at what cost, in its own words." },
      { question: "Do supermarkets sell high-polyphenol olive oil?", answer: "Rarely with a figure. The supermarket brands we checked on their own sites, Gkazas in Belgium and the Netherlands and Zeta in Sweden, publish no polyphenol figure for any oil. Rapunzel Polyphenolia, sold in organic shops, states 500 mg/kg." },
      { question: "When does the 26/27 harvest ship?", answer: "From early January 2027. Pressing started in mid-October 2026." },
      { question: "How do I store a high-polyphenol olive oil?", answer: "Dark, cool and closed. Light, oxygen and heat break polyphenols down. Use an opened bottle within a few months." },
    ],
  },
  verdict: {
    eyebrow: "Our advice",
    h2: "Choose the oil you can check end to end",
    body: "A high figure is only worth something with a report, a method and a harvest date behind it, and with a brand that says it ships to your country.",
    cta: "See the ATTIMO oils",
  },
};
