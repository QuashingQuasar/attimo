import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsDe: LegalDoc = {
  lang: "de",
  metaTitle: "Allgemeine Geschäftsbedingungen | ATTIMO Natives Olivenöl Extra",
  metaDescription: "Allgemeine Geschäftsbedingungen von ATTIMO: Bestellungen, Preise, Versand, Rückgabe, Zahlung und anwendbares Recht.",
  title: "Allgemeine Geschäftsbedingungen",
  updated: "Zuletzt aktualisiert: Dezember 2026",
  sections: [
    { h2: "Über ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO ist ein Online-Shop für Olivenöl, der von Ablaze Growth Studio CV betrieben wird, einem in Belgien eingetragenen Unternehmen mit Sitz in Gelijkheidstraat 5, 2018 Antwerpen (USt-IdNr.: BE0732.647.334). Mit der Aufgabe einer Bestellung oder der Nutzung unserer Website erklären Sie sich mit diesen Bedingungen einverstanden." },
    ]},
    { h2: "Produkte und Preise", blocks: [
      { kind: "p", text: "Alle Preise auf unserer Website sind in Euro (EUR) angegeben und verstehen sich inklusive Mehrwertsteuer. Wir achten darauf, dass Produktbeschreibungen und Preise korrekt sind, behalten uns jedoch das Recht vor, Fehler zu berichtigen. Wenn ein Preisfehler Ihre Bestellung betrifft, kontaktieren wir Sie, bevor wir sie bearbeiten. Produktbilder sind beispielhaft; natürliche Abweichungen in Farbe und Verpackung können auftreten." },
    ]},
    { h2: "Bestellungen und Bestätigung", blocks: [
      { kind: "p", text: "Wenn Sie eine Bestellung aufgeben, erhalten Sie eine E-Mail-Bestätigung mit Ihren Bestelldaten. Diese Bestätigung stellt einen verbindlichen Vertrag zwischen Ihnen und ATTIMO dar. Wir behalten uns das Recht vor, Bestellungen bei Betrugsverdacht, Lagerbestandsproblemen oder Preisfehlern abzulehnen oder zu stornieren. Wenn wir Ihre Bestellung stornieren, erhalten Sie eine vollständige Erstattung." },
    ]},
    { h2: "Versand", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("Wir liefern derzeit in die {total} unten aufgeführten Länder, alle {euCount} EU-Mitgliedstaaten eingeschlossen. Die voraussichtlichen Lieferzeiten sind:", "de") },
      { kind: "ul", items: termsDeliveryItems("de") },
      { kind: "p", text: "Lieferzeiten sind Schätzungen und können je nach Ihrem Standort und der Verfügbarkeit des Versanddienstleisters variieren. Versandkosten werden, sofern sie anfallen, an der Kasse angezeigt, bevor Sie Ihren Kauf abschließen. Die Gefahr des Verlusts geht mit der Lieferung auf Sie über." },
    ]},
    { h2: "Rückgabe und Erstattung", blocks: [
      { kind: "p", text: "Olivenöl ist ein Lebensmittel, daher gilt das übliche 14-tägige EU-Widerrufsrecht dafür nicht." },
      { kind: "p", text: "**Wir nehmen Olivenöl nicht zurück.** Jede Flasche wird bis zum Versand dunkel und temperaturkontrolliert gelagert; sobald sie dieses Lager verlassen hat, kann sie nicht wieder in den Bestand aufgenommen werden." },
      { kind: "p", text: "Wenn Ihre Bestellung beschädigt oder fehlerhaft ankommt:" },
      { kind: "ul", items: ["Kontaktieren Sie uns innerhalb von 14 Tagen nach Erhalt Ihrer Bestellung", "Senden Sie Fotos des Schadens an [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "Wir veranlassen nach unserem Ermessen einen Ersatz oder eine vollständige Erstattung"] },
    ]},
    { h2: "Zahlung", blocks: [
      { kind: "p", text: "Die Zahlung wird zum Zeitpunkt des Bestellabschlusses sicher über unseren externen Zahlungsdienstleister abgewickelt. Wir akzeptieren die auf unserer Website angezeigten Zahlungsmethoden. Alle Transaktionen sind verschlüsselt, und wir speichern Ihre Zahlungskartendaten niemals." },
    ]},
    { h2: "Haftungsbeschränkung", blocks: [
      { kind: "p", text: "Soweit nach belgischem und EU-Recht zulässig, haftet ATTIMO (Ablaze Growth Studio CV) nicht für mittelbare Schäden, Nebenschäden oder Folgeschäden, die aus der Nutzung unserer Website oder unserer Produkte entstehen. Unsere Gesamthaftung ist auf den Betrag beschränkt, den Sie für Ihre Bestellung bezahlt haben. Nichts in diesen Bedingungen schränkt Ihre gesetzlichen Verbraucherrechte nach belgischem oder EU-Recht ein." },
    ]},
    { h2: "Geistiges Eigentum", blocks: [
      { kind: "p", text: "Alle Inhalte dieser Website, einschließlich Texte, Bilder, Logos und Design, sind Eigentum von Ablaze Growth Studio CV und durch Urheberrechte und Gesetze zum Schutz des geistigen Eigentums geschützt. Ohne unsere vorherige schriftliche Zustimmung dürfen Sie keine Inhalte vervielfältigen, verbreiten oder verwenden." },
    ]},
    { h2: "Anwendbares Recht", blocks: [
      { kind: "p", text: "Diese Bedingungen unterliegen belgischem Recht und sind nach diesem auszulegen. Für alle Streitigkeiten, die sich aus diesen Bedingungen oder Ihrer Nutzung unserer Website ergeben, sind ausschließlich die Gerichte von Antwerpen, Belgien, zuständig, unbeschadet Ihres Rechts als Verbraucher, Klage vor den Gerichten Ihres Wohnsitzes zu erheben." },
    ]},
    { h2: "Änderungen dieser Bedingungen", blocks: [
      { kind: "p", text: "Wir können diese Bedingungen von Zeit zu Zeit aktualisieren. Änderungen werden auf dieser Seite mit einem aktualisierten Datum veröffentlicht. Die weitere Nutzung unserer Website nach Veröffentlichung von Änderungen gilt als Annahme der geänderten Bedingungen." },
    ]},
    { h2: "Kontakt", blocks: [
      { kind: "p", text: "Bei Fragen zu diesen Bedingungen kontaktieren Sie uns bitte:" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Antwerpen, Belgien", "USt-IdNr.: BE0732.647.334", "E-Mail: [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
