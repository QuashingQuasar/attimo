import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsSv: LegalDoc = {
  lang: "sv",
  metaTitle: "Allmänna villkor | ATTIMO sortren extra jungfruolja",
  metaDescription: "ATTIMO allmänna villkor: beställningar, priser, frakt, returer, betalning och tillämplig lag.",
  title: "Allmänna villkor",
  updated: "Senast uppdaterad: december 2026",
  sections: [
    { h2: "Om ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO är en webbutik för olivolja som drivs av Ablaze Growth Studio CV, ett bolag registrerat i Belgien med adress Gelijkheidstraat 5, 2018 Antwerpen (Momsnr: BE0732.647.334). Genom att lägga en beställning eller använda vår webbplats godkänner du dessa villkor." },
    ]},
    { h2: "Produkter och priser", blocks: [
      { kind: "p", text: "Alla priser på vår webbplats anges i euro (EUR) och inkluderar moms. Vi är noga med att produktbeskrivningar och priser ska vara korrekta, men förbehåller oss rätten att rätta fel. Om ett prisfel påverkar din beställning kontaktar vi dig innan vi behandlar den. Produktbilder är representativa; naturliga variationer i färg och förpackning kan förekomma." },
    ]},
    { h2: "Beställningar och bekräftelse", blocks: [
      { kind: "p", text: "När du lägger en beställning får du en orderbekräftelse via e-post med dina beställningsuppgifter. Denna bekräftelse utgör ett bindande avtal mellan dig och ATTIMO. Vi förbehåller oss rätten att neka eller annullera beställningar vid misstänkt bedrägeri, lagerproblem eller prisfel. Om vi annullerar din beställning återbetalas hela beloppet." },
    ]},
    { h2: "Frakt", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("Vi levererar för närvarande till de {total} länderna nedan, alla {euCount} EU-medlemsländer inräknade. Uppskattade leveranstider är:", "sv") },
      { kind: "ul", items: termsDeliveryItems("sv") },
      { kind: "p", text: "Leveranstiderna är uppskattningar och kan variera beroende på var du bor och transportörens tillgänglighet. Eventuella fraktkostnader visas i kassan innan du slutför ditt köp. Risken för varan övergår på dig vid leverans." },
    ]},
    { h2: "Returer och återbetalning", blocks: [
      { kind: "p", text: "Olivolja är ett livsmedel, så EU:s vanliga 14-dagars ångerrätt gäller inte för den." },
      { kind: "p", text: "**Vi tar inte emot returer av olivolja.** Varje flaska förvaras mörkt och temperaturkontrollerat tills den skickas; när den har lämnat lagret kan den inte läggas tillbaka i lager." },
      { kind: "p", text: "Om din beställning kommer skadad eller defekt:" },
      { kind: "ul", items: ["Kontakta oss inom 14 dagar från det att du tog emot din beställning", "Skicka fotobevis på skadan till [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "Vi ordnar en ersättningsprodukt eller gör en full återbetalning, efter vår bedömning"] },
    ]},
    { h2: "Betalning", blocks: [
      { kind: "p", text: "Betalningen behandlas säkert av vår externa betalleverantör i kassan. Vi accepterar de betalningsmetoder som visas på vår webbplats. Alla transaktioner är krypterade och vi lagrar aldrig dina kortuppgifter." },
    ]},
    { h2: "Ansvarsbegränsning", blocks: [
      { kind: "p", text: "I den utsträckning belgisk lag och EU-rätt tillåter ansvarar ATTIMO (Ablaze Growth Studio CV) inte för indirekta skador, oförutsedda skador eller följdskador som uppstår till följd av användningen av vår webbplats eller våra produkter. Vårt totala ansvar är begränsat till det belopp du betalade för din beställning. Ingenting i dessa villkor begränsar dina lagstadgade konsumenträttigheter enligt belgisk lag eller EU-rätt." },
    ]},
    { h2: "Immateriella rättigheter", blocks: [
      { kind: "p", text: "Allt innehåll på denna webbplats, inklusive text, bilder, logotyper och design, tillhör Ablaze Growth Studio CV och skyddas av upphovsrätt och lagar om immateriella rättigheter. Du får inte reproducera, sprida eller använda något innehåll utan vårt föregående skriftliga medgivande." },
    ]},
    { h2: "Tillämplig lag", blocks: [
      { kind: "p", text: "Dessa villkor regleras av och tolkas i enlighet med belgisk lag. Eventuella tvister som uppstår till följd av dessa villkor eller din användning av vår webbplats ska avgöras exklusivt av domstolarna i Antwerpen, Belgien, utan att det påverkar din rätt som konsument att väcka talan vid domstol där du har din hemvist." },
    ]},
    { h2: "Ändringar av dessa villkor", blocks: [
      { kind: "p", text: "Vi kan komma att uppdatera dessa villkor från tid till annan. Ändringar publiceras på denna sida med ett uppdaterat revisionsdatum. Fortsatt användning av vår webbplats efter att ändringar har publicerats innebär att du godkänner de reviderade villkoren." },
    ]},
    { h2: "Kontakt", blocks: [
      { kind: "p", text: "Om du har frågor om dessa villkor är du välkommen att kontakta oss:" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Antwerpen, Belgien", "Momsnr: BE0732.647.334", "E-post: [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
