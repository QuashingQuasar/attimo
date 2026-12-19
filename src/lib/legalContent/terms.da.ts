import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsDa: LegalDoc = {
  lang: "da",
  metaTitle: "Handelsbetingelser | ATTIMO Specialty Extra Virgin Olive Oil",
  metaDescription: "ATTIMO handelsbetingelser: ordrer, priser, levering, returnering, betaling og lovvalg.",
  title: "Handelsbetingelser",
  updated: "Senest opdateret: december 2026",
  sections: [
    { h2: "Om ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO er en online olivenoliebutik, der drives af Ablaze Growth Studio CV, et selskab registreret i Belgien på Gelijkheidstraat 5, 2018 Antwerpen (Moms: BE0732.647.334). Ved at afgive en ordre eller bruge vores hjemmeside accepterer du disse betingelser." },
    ]},
    { h2: "Produkter og priser", blocks: [
      { kind: "p", text: "Alle priser på vores hjemmeside er angivet i euro (EUR) og er inklusive moms. Vi bestræber os på, at produktbeskrivelser og priser er korrekte, men vi forbeholder os retten til at rette fejl. Hvis en prisfejl påvirker din ordre, kontakter vi dig, før vi behandler den. Produktbilleder er vejledende; naturlige variationer i farve og emballage kan forekomme." },
    ]},
    { h2: "Ordrer og bekræftelse", blocks: [
      { kind: "p", text: "Når du afgiver en ordre, modtager du en ordrebekræftelse på e-mail med dine ordreoplysninger. Denne bekræftelse udgør en bindende aftale mellem dig og ATTIMO. Vi forbeholder os retten til at afvise eller annullere ordrer ved mistanke om svindel, lagerproblemer eller prisfejl. Hvis vi annullerer din ordre, får du det fulde beløb refunderet." },
    ]},
    { h2: "Levering", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("Vi leverer i øjeblikket til de {total} lande nedenfor, herunder alle {euCount} EU-medlemslande. De forventede leveringstider er:", "da") },
      { kind: "ul", items: termsDeliveryItems("da") },
      { kind: "p", text: "Leveringstider er vejledende og kan variere afhængigt af din adresse og transportørens kapacitet. Eventuelle fragtomkostninger vises ved kassen, før du gennemfører dit køb. Risikoen for varen overgår til dig ved levering." },
    ]},
    { h2: "Returnering og refundering", blocks: [
      { kind: "p", text: "Olivenolie er en fødevare, så EU's almindelige 14-dages fortrydelsesret gælder ikke for den." },
      { kind: "p", text: "**Vi tager ikke olivenolie retur.** Hver flaske opbevares mørkt og temperaturkontrolleret, indtil den sendes; når den har forladt lageret, kan den ikke komme tilbage på lager." },
      { kind: "p", text: "Hvis din ordre ankommer beskadiget eller defekt:" },
      { kind: "ul", items: ["Kontakt os inden for 14 dage efter, at du har modtaget din ordre", "Send fotodokumentation af skaden til [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "Vi arrangerer en erstatning eller giver fuld refundering efter vores skøn"] },
    ]},
    { h2: "Betaling", blocks: [
      { kind: "p", text: "Betalingen behandles sikkert gennem vores tredjeparts betalingsudbyder ved kassen. Vi accepterer de betalingsmetoder, der vises på vores hjemmeside. Alle transaktioner er krypterede, og vi gemmer aldrig dine betalingskortoplysninger." },
    ]},
    { h2: "Ansvarsbegrænsning", blocks: [
      { kind: "p", text: "I det omfang belgisk ret og EU-retten tillader det, er ATTIMO (Ablaze Growth Studio CV) ikke ansvarlig for indirekte tab, hændelige skader eller følgeskader, der opstår som følge af brugen af vores hjemmeside eller produkter. Vores samlede ansvar er begrænset til det beløb, du har betalt for din ordre. Intet i disse betingelser begrænser dine lovbestemte forbrugerrettigheder i henhold til belgisk ret eller EU-retten." },
    ]},
    { h2: "Immaterielle rettigheder", blocks: [
      { kind: "p", text: "Alt indhold på denne hjemmeside, herunder tekst, billeder, logoer og design, tilhører Ablaze Growth Studio CV og er beskyttet af ophavsret og lovgivningen om immaterielle rettigheder. Du må ikke gengive, distribuere eller bruge noget indhold uden vores forudgående skriftlige samtykke." },
    ]},
    { h2: "Lovvalg", blocks: [
      { kind: "p", text: "Disse betingelser er underlagt og fortolkes i overensstemmelse med belgisk ret. Enhver tvist, der opstår som følge af disse betingelser eller din brug af vores hjemmeside, er underlagt domstolene i Antwerpen, Belgien, som eneste værneting, uden at det berører din ret som forbruger til at anlægge sag ved domstolene på dit bopælssted." },
    ]},
    { h2: "Ændringer af disse betingelser", blocks: [
      { kind: "p", text: "Vi kan fra tid til anden opdatere disse betingelser. Ændringer offentliggøres på denne side med en opdateret revisionsdato. Fortsat brug af vores hjemmeside, efter at ændringer er offentliggjort, udgør accept af de reviderede betingelser." },
    ]},
    { h2: "Kontakt", blocks: [
      { kind: "p", text: "Har du spørgsmål til disse betingelser, er du velkommen til at kontakte os:" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Antwerpen, Belgien", "Moms: BE0732.647.334", "E-mail: [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
