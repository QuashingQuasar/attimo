import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsNl: LegalDoc = {
  lang: "nl",
  metaTitle: "Algemene voorwaarden | ATTIMO Specialty Extra Vierge Olijfolie",
  metaDescription: "Algemene voorwaarden van ATTIMO: bestellingen, prijzen, verzending, retouren, betaling en toepasselijk recht.",
  title: "Algemene voorwaarden",
  updated: "Laatst bijgewerkt: december 2026",
  sections: [
    { h2: "Over ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO is een online olijfoliewinkel die wordt geëxploiteerd door Ablaze Growth Studio CV, een in België geregistreerde vennootschap, gevestigd te Gelijkheidstraat 5, 2018 Antwerpen (btw: BE0732.647.334). Door een bestelling te plaatsen of onze website te gebruiken, ga je akkoord met deze voorwaarden." },
    ]},
    { h2: "Producten en prijzen", blocks: [
      { kind: "p", text: "Alle prijzen op onze website zijn vermeld in euro (EUR) en zijn inclusief btw. We besteden zorg aan de juistheid van productbeschrijvingen en prijzen, maar we behouden ons het recht voor fouten te corrigeren. Als een prijsfout gevolgen heeft voor je bestelling, nemen we contact met je op voordat we die verwerken. Productafbeeldingen zijn representatief; natuurlijke variaties in kleur en verpakking zijn mogelijk." },
    ]},
    { h2: "Bestellingen en bevestiging", blocks: [
      { kind: "p", text: "Wanneer je een bestelling plaatst, ontvang je een bevestiging per e-mail met de details van je bestelling. Deze bevestiging vormt een bindende overeenkomst tussen jou en ATTIMO. We behouden ons het recht voor bestellingen te weigeren of te annuleren bij vermoeden van fraude, voorraadproblemen of prijsfouten. Als we je bestelling annuleren, krijg je het volledige bedrag terugbetaald." },
    ]},
    { h2: "Verzending", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("We leveren momenteel in de {total} landen hieronder, alle {euCount} EU-lidstaten inbegrepen. De geschatte levertijden zijn:", "nl") },
      { kind: "ul", items: termsDeliveryItems("nl") },
      { kind: "p", text: "Levertijden zijn schattingen en kunnen variëren afhankelijk van je locatie en de beschikbaarheid van vervoerders. Eventuele verzendkosten worden bij het afrekenen getoond voordat je je aankoop afrondt. Het risico van verlies gaat bij levering op jou over." },
    ]},
    { h2: "Retouren en terugbetalingen", blocks: [
      { kind: "p", text: "Olijfolie is een levensmiddel; het standaard Europese herroepingsrecht van 14 dagen geldt er dus niet voor." },
      { kind: "p", text: "**We nemen olijfolie niet retour.** Elke fles wordt donker en op gecontroleerde temperatuur bewaard tot de verzending; een fles die deze opslag heeft verlaten, kan niet terug in de voorraad." },
      { kind: "p", text: "Als je bestelling beschadigd of defect aankomt:" },
      { kind: "ul", items: ["Neem binnen 14 dagen na ontvangst van je bestelling contact met ons op", "Stuur fotobewijs van de schade naar [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "We regelen naar onze keuze een vervanging of een volledige terugbetaling"] },
    ]},
    { h2: "Betaling", blocks: [
      { kind: "p", text: "De betaling wordt bij het afrekenen veilig verwerkt door onze externe betaalprovider. We accepteren de betaalmethoden die op onze website worden weergegeven. Alle transacties zijn versleuteld en we slaan je betaalkaartgegevens nooit op." },
    ]},
    { h2: "Beperking van aansprakelijkheid", blocks: [
      { kind: "p", text: "Voor zover het Belgische en Europese recht dit toestaat, is ATTIMO (Ablaze Growth Studio CV) niet aansprakelijk voor indirecte, bijkomende of gevolgschade die voortvloeit uit het gebruik van onze website of producten. Onze totale aansprakelijkheid is beperkt tot het bedrag dat je voor je bestelling hebt betaald. Niets in deze voorwaarden beperkt je wettelijke rechten als consument onder het Belgische of Europese recht." },
    ]},
    { h2: "Intellectuele eigendom", blocks: [
      { kind: "p", text: "Alle inhoud op deze website, waaronder tekst, afbeeldingen, logo's en vormgeving, is eigendom van Ablaze Growth Studio CV en wordt beschermd door het auteursrecht en andere intellectuele-eigendomsrechten. Je mag geen inhoud reproduceren, verspreiden of gebruiken zonder onze voorafgaande schriftelijke toestemming." },
    ]},
    { h2: "Toepasselijk recht", blocks: [
      { kind: "p", text: "Op deze voorwaarden is het Belgische recht van toepassing en ze worden overeenkomstig het Belgische recht uitgelegd. Geschillen die voortvloeien uit deze voorwaarden of uit je gebruik van onze website vallen onder de exclusieve bevoegdheid van de rechtbanken van Antwerpen, België, onverminderd je recht als consument om een procedure aanhangig te maken bij de rechtbank van je woonplaats." },
    ]},
    { h2: "Wijzigingen van deze voorwaarden", blocks: [
      { kind: "p", text: "We kunnen deze voorwaarden van tijd tot tijd bijwerken. Wijzigingen worden op deze pagina gepubliceerd met een bijgewerkte revisiedatum. Als je onze website na de publicatie van wijzigingen blijft gebruiken, aanvaard je de herziene voorwaarden." },
    ]},
    { h2: "Contact", blocks: [
      { kind: "p", text: "Voor vragen over deze voorwaarden kun je contact met ons opnemen:" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Antwerpen, België", "btw: BE0732.647.334", "E-mail: [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
