// Italian quiz overlay, AI-drafted from the English (pending native review).
// Mirrors the question order and the per-option order in quizData.ts EXACTLY;
// only the language differs. Scores, ids and result math live in quizData.ts
// and are language-independent. Oil proper names (Coratina d'Italia, …) are NOT
// translated. Informal "tu", without participles that gender the reader.
import type { QuizTextQuestion } from "./quizData.fr";

// Keyed by quizData question id.
export const quizQuestionsIt: Record<string, QuizTextQuestion> = {
  intensity: {
    category: "Intensità",
    question: "Come prendi il caffè?",
    options: [
      { label: "Ristretto, senza zucchero", description: "La carica è tutto" },
      { label: "Doppio, magari macchiato", description: "" },
      { label: "Cappuccino o flat white", description: "" },
      { label: "Non bevo caffè", description: "" },
    ],
  },
  bitterness: {
    category: "Amaro",
    question: "Cioccolato fondente: che percentuale scegli?",
    options: [
      { label: "85% o più", description: "" },
      { label: "70%: un po' di carattere, ma ancora piacevole", description: "" },
      { label: "Cioccolato al latte", description: "" },
      { label: "Il cioccolato lo salto", description: "" },
    ],
  },
  peppery: {
    category: "Finale piccante",
    question: "Il pizzicore in gola che l'olio lascia alla fine, quel leggero bruciore:",
    options: [
      { label: "È proprio quello che cerco", description: "" },
      { label: "Va bene, ma non è la cosa principale", description: "" },
      { label: "Preferisco non sentirlo", description: "" },
    ],
  },
  use: {
    category: "Uso",
    question: "Dove finisce più spesso il tuo olio?",
    options: [
      { label: "A crudo, direttamente sul piatto", description: "Un filo a tavola" },
      { label: "In cottura: in padella, al forno, ad alta temperatura", description: "" },
      { label: "Per intingere, con pane e formaggi", description: "" },
      { label: "Tutte queste cose", description: "" },
    ],
  },
  food: {
    category: "Cibo",
    question: "Su quale piatto vorresti di più un grande olio?",
    options: [
      { label: "Agnello alla griglia con melanzane abbrustolite", description: "" },
      { label: "Burrata, pomodori, sale marino", description: "" },
      { label: "Gazpacho o pan con tomate", description: "" },
      { label: "Uovo barzotto su pane tostato", description: "" },
    ],
  },
  health: {
    category: "Salute",
    question: "Cosa ti porta qui?",
    options: [
      { label: "Prima i polifenoli, poi il gusto", description: "" },
      { label: "Voglio entrambe le cose: alta qualità e un olio che mi faccia bene", description: "" },
      { label: "Il gusto è tutto, la salute è un di più", description: "" },
      { label: "Voglio solo qualcosa di buono", description: "" },
    ],
  },
  complexity: {
    category: "Complessità",
    question: "Quando mangi, cogli le sfumature o ti godi l'insieme?",
    options: [
      { label: "Noto tutto", description: "Il finale in fondo alla gola, il retrogusto" },
      { label: "Apprezzo la complessità, quando c'è", description: "" },
      { label: "Mangio per piacere, senza analizzare", description: "" },
    ],
  },
  provenance: {
    category: "Provenienza",
    question: "Quanto conta per te la certificazione biologica?",
    options: [
      { label: "È essenziale: un requisito di base", description: "" },
      { label: "È importante, ma non decisiva", description: "" },
      { label: "Fa piacere, ma non la cerco apposta", description: "" },
      { label: "Non influisce sulle mie scelte", description: "" },
    ],
  },
  pairing: {
    category: "Abbinamento",
    question: "Cosa somiglia di più alla tua cucina in questo periodo?",
    options: [
      { label: "Zuppa di lenticchie, stufati sostanziosi, verdure amare", description: "" },
      { label: "Pesce, insalate, pasta leggera", description: "" },
      { label: "Tapas, frutti di mare, tutto ciò che è mediterraneo", description: "" },
      { label: "Tante uova, pane, piatti semplici per la sera", description: "" },
    ],
  },
  occasion: {
    category: "Occasione",
    question: "Quando tiri fuori una bottiglia speciale?",
    options: [
      { label: "A ogni pasto", description: "Un buon olio è irrinunciabile, ogni giorno" },
      { label: "Quando voglio fare colpo", description: "Una cena, degli ospiti, qualcosa di cui andare fieri" },
      { label: "Quando mangio semplice e voglio che il protagonista sia l'olio", description: "" },
      { label: "Non la vedo in questi termini", description: "" },
    ],
  },
  memory: {
    category: "Ricordo",
    question: "Scegli il pasto che ti resta in mente:",
    options: [
      { label: "Pomodori maturi, pane caldo, un olio che sapeva di raccolta", description: "Morbido, fruttato, generoso" },
      { label: "Verdure amare, fagioli bianchi, un olio così verde che quasi pungeva", description: "Intenso, piccante, senza compromessi" },
      { label: "Pesce alla griglia, limone, qualcosa di vivo e pulito", description: "Erbaceo, fresco, diretto" },
      { label: "Nessuno di questi: il ricordo me lo sto costruendo", description: "" },
    ],
  },
};

export const oilSummariesIt: Record<string, string> = {
  peranzana:
    "Note di frutta a polpa bianca, lattuga croccante e mandorla tostata, con un finale morbido e leggermente piccante.",
  picual:
    "Vivace, erbaceo e versatile. A suo agio a crudo o in cottura, porta il carattere mediterraneo senza rubare la scena.",
  coratina:
    "Intenso, amaro, piccante: fatto per chi l'olio lo vuole sentire. Il contenuto di polifenoli più alto della nostra gamma.",
};
