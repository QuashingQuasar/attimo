import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsIt: LegalDoc = {
  lang: "it",
  metaTitle: "Condizioni generali di vendita | ATTIMO olio extravergine specialty",
  metaDescription: "Condizioni generali di vendita di ATTIMO: ordini, prezzi, spedizione, resi, pagamento e legge applicabile.",
  title: "Condizioni generali di vendita",
  updated: "Ultimo aggiornamento: dicembre 2026",
  sections: [
    { h2: "Informazioni su ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO è un negozio online di olio di oliva gestito da Ablaze Growth Studio CV, società registrata in Belgio con sede in Gelijkheidstraat 5, 2018 Anversa (partita IVA: BE0732.647.334). Effettuando un ordine o usando il nostro sito, accetti le presenti condizioni." },
    ]},
    { h2: "Prodotti e prezzi", blocks: [
      { kind: "p", text: "Tutti i prezzi sul nostro sito sono indicati in euro (EUR) e comprendono l'IVA. Curiamo l'esattezza delle descrizioni dei prodotti e dei prezzi, ma ci riserviamo il diritto di correggere eventuali errori. Se un errore di prezzo riguarda il tuo ordine, ti contatteremo prima di elaborarlo. Le immagini dei prodotti sono indicative; sono possibili variazioni naturali di colore e di confezione." },
    ]},
    { h2: "Ordini e conferma", blocks: [
      { kind: "p", text: "Quando effettui un ordine, ricevi un'email di conferma con i dettagli dell'ordine. Questa conferma costituisce un accordo vincolante tra te e ATTIMO. Ci riserviamo il diritto di rifiutare o annullare ordini in caso di sospetta frode, problemi di disponibilità o errori di prezzo. Se annulliamo il tuo ordine, riceverai un rimborso completo." },
    ]},
    { h2: "Spedizione", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("Attualmente spediamo nei {total} paesi elencati di seguito, compresi tutti i {euCount} Stati membri dell'UE. I tempi di consegna stimati sono:", "it") },
      { kind: "ul", items: termsDeliveryItems("it") },
      { kind: "p", text: "I tempi di consegna sono stime e possono variare in base alla destinazione e alla disponibilità dei corrieri. Le eventuali spese di spedizione sono indicate al momento del pagamento, prima di completare l'acquisto. Il rischio di perdita passa a te alla consegna." },
    ]},
    { h2: "Resi e rimborsi", blocks: [
      { kind: "p", text: "L'olio di oliva è un prodotto alimentare, quindi non si applica il diritto di recesso ordinario di 14 giorni previsto dall'UE." },
      { kind: "p", text: "**Non accettiamo resi di olio di oliva.** Fino alla spedizione ogni bottiglia è conservata al buio e a temperatura controllata; una volta uscita dal magazzino, non può più rientrarvi." },
      { kind: "p", text: "Se il tuo ordine arriva danneggiato o difettoso:" },
      { kind: "ul", items: ["Contattaci entro 14 giorni dalla ricezione dell'ordine", "Invia le foto del danno a [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "Provvederemo, a nostra discrezione, alla sostituzione o al rimborso completo"] },
    ]},
    { h2: "Pagamento", blocks: [
      { kind: "p", text: "Il pagamento è elaborato in modo sicuro dal nostro fornitore esterno di servizi di pagamento al momento dell'ordine. Accettiamo i metodi di pagamento indicati sul nostro sito. Tutte le transazioni sono crittografate e non conserviamo mai i dati della tua carta di pagamento." },
    ]},
    { h2: "Limitazione di responsabilità", blocks: [
      { kind: "p", text: "Nella misura massima consentita dal diritto belga e dell'UE, ATTIMO (Ablaze Growth Studio CV) non è responsabile di danni indiretti, incidentali o consequenziali derivanti dall'uso del nostro sito o dei nostri prodotti. La nostra responsabilità complessiva è limitata all'importo che hai pagato per il tuo ordine. Nessuna disposizione delle presenti condizioni limita i diritti che la legge belga o dell'UE ti riconosce come consumatore." },
    ]},
    { h2: "Proprietà intellettuale", blocks: [
      { kind: "p", text: "Tutti i contenuti di questo sito, compresi testi, immagini, loghi e design, sono di proprietà di Ablaze Growth Studio CV e sono protetti dalle leggi sul diritto d'autore e sulla proprietà intellettuale. Non puoi riprodurre, distribuire o usare alcun contenuto senza il nostro previo consenso scritto." },
    ]},
    { h2: "Legge applicabile e foro competente", blocks: [
      { kind: "p", text: "Le presenti condizioni sono regolate dal diritto belga e interpretate in conformità a esso. Qualsiasi controversia derivante dalle presenti condizioni o dall'uso del nostro sito è di competenza esclusiva dei tribunali di Anversa, Belgio, fatto salvo il tuo diritto, come consumatore, di agire davanti ai tribunali del tuo luogo di residenza." },
    ]},
    { h2: "Modifiche alle presenti condizioni", blocks: [
      { kind: "p", text: "Possiamo aggiornare periodicamente le presenti condizioni. Le modifiche saranno pubblicate su questa pagina con la nuova data di aggiornamento. Continuare a usare il nostro sito dopo la pubblicazione delle modifiche comporta l'accettazione delle condizioni aggiornate." },
    ]},
    { h2: "Contatti", blocks: [
      { kind: "p", text: "Per qualsiasi domanda sulle presenti condizioni, contattaci:" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Anversa, Belgio", "Partita IVA: BE0732.647.334", "Email: [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
