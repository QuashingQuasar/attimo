// Polish quiz overlay, AI-drafted from the English (pending native review).
// Mirrors the question order and the per-option order in quizData.ts EXACTLY;
// only the language differs. Scores, ids and result math live in quizData.ts
// and are language-independent. Oil proper names (Coratina d'Italia, …) are NOT
// translated.
import type { QuizTextQuestion } from "./quizData.fr";

// Keyed by quizData question id.
export const quizQuestionsPl: Record<string, QuizTextQuestion> = {
  intensity: {
    category: "Intensywność",
    question: "Jakie espresso pijesz?",
    options: [
      { label: "Ristretto, bez cukru", description: "Chodzi o moc" },
      { label: "Podwójne, może z odrobiną mleka", description: "" },
      { label: "Flat white albo cappuccino", description: "" },
      { label: "Nie piję kawy", description: "" },
    ],
  },
  bitterness: {
    category: "Goryczka",
    question: "Gorzka czekolada: ile procent kakao wybierasz?",
    options: [
      { label: "85% lub więcej", description: "" },
      { label: "70%: lekki pazur, ale wciąż przyjemna", description: "" },
      { label: "Mleczna czekolada", description: "" },
      { label: "Nie jem czekolady", description: "" },
    ],
  },
  peppery: {
    category: "Pieprzny finisz",
    question: "Drapanie w gardle na koniec, czyli lekkie pieczenie po łyku oliwy:",
    options: [
      { label: "Właśnie tego szukam", description: "" },
      { label: "Może być, ale nie jako główna atrakcja", description: "" },
      { label: "Wolę go nie czuć", description: "" },
    ],
  },
  use: {
    category: "Zastosowanie",
    question: "Do czego najczęściej trafi ta oliwa?",
    options: [
      { label: "Na surowo, prosto na jedzenie", description: "Polewana przy stole" },
      { label: "Do gotowania: smażenie, pieczenie, wysoka temperatura", description: "" },
      { label: "Do maczania chleba, do serów", description: "" },
      { label: "Do wszystkiego po trochu", description: "" },
    ],
  },
  food: {
    category: "Danie",
    question: "Które danie najbardziej zasługuje na świetną oliwę?",
    options: [
      { label: "Grillowana jagnięcina z opalanym bakłażanem", description: "" },
      { label: "Burrata, pomidory, sól morska", description: "" },
      { label: "Gazpacho albo pan con tomate", description: "" },
      { label: "Jajko na miękko z tostem", description: "" },
    ],
  },
  health: {
    category: "Zdrowie",
    question: "Czego szukasz?",
    options: [
      { label: "Najpierw polifenole, potem smak", description: "" },
      { label: "Chcę jednego i drugiego: jakości i czegoś dobrego dla zdrowia", description: "" },
      { label: "Smak jest najważniejszy, zdrowie to dodatek", description: "" },
      { label: "Po prostu chcę czegoś, co dobrze smakuje", description: "" },
    ],
  },
  complexity: {
    category: "Złożoność",
    question: "Kiedy jesz, wyłapujesz subtelne smaki czy cieszysz się całością?",
    options: [
      { label: "Zauważam wszystko", description: "Finisz w gardle, posmak" },
      { label: "Doceniam złożoność, kiedy jest", description: "" },
      { label: "Jem dla przyjemności, bez analizowania", description: "" },
    ],
  },
  provenance: {
    category: "Pochodzenie",
    question: "Jak ważny jest dla ciebie certyfikat ekologiczny?",
    options: [
      { label: "Niezbędny: to podstawowy wymóg", description: "" },
      { label: "Ważny, ale bez niego też kupię", description: "" },
      { label: "Miły dodatek, ale go nie szukam", description: "" },
      { label: "Nie ma wpływu na moje wybory", description: "" },
    ],
  },
  pairing: {
    category: "Połączenia",
    question: "Co najlepiej opisuje teraz twoją kuchnię?",
    options: [
      { label: "Zupa z soczewicy, sycące gulasze, gorzkie warzywa liściaste", description: "" },
      { label: "Ryby, sałatki, lekki makaron", description: "" },
      { label: "Tapas, owoce morza, wszystko śródziemnomorskie", description: "" },
      { label: "Dużo jajek, chleb, proste dania na co dzień", description: "" },
    ],
  },
  occasion: {
    category: "Okazja",
    question: "Kiedy sięgasz po wyjątkową butelkę?",
    options: [
      { label: "Do każdego posiłku", description: "Dobra oliwa to codzienna podstawa" },
      { label: "Kiedy chcę zrobić wrażenie", description: "Kolacja, goście, coś, czym warto się pochwalić" },
      { label: "Kiedy jem prosto i chcę, żeby oliwa grała główną rolę", description: "" },
      { label: "Nie myślę o tym w ten sposób", description: "" },
    ],
  },
  memory: {
    category: "Wspomnienie",
    question: "Wybierz posiłek, który zostaje w pamięci:",
    options: [
      { label: "Dojrzałe pomidory, ciepły chleb, oliwa o smaku zbiorów", description: "Łagodna, owocowa, pełna" },
      { label: "Gorzkie warzywa, biała fasola, oliwa tak zielona, że prawie piekła", description: "Intensywna, pieprzna, bezkompromisowa" },
      { label: "Grillowana ryba, cytryna, coś świeżego i czystego", description: "Trawiasta, świeża, czysta w smaku" },
      { label: "Żaden z nich: to wspomnienie dopiero powstaje", description: "" },
    ],
  },
};

export const oilSummariesPl: Record<string, string> = {
  nocellara:
    "Delikatna, okrągła i elegancka. Oliwa, która nie przykrywa jedzenia i po cichu dodaje mu coś pięknego.",
  picual:
    "Świeża, trawiasta i uniwersalna. Sprawdza się na surowo i na ciepło, wnosi śródziemnomorski charakter i nie dominuje dania.",
  coratina:
    "Intensywna, gorzka, pieprzna: dla tych, którzy chcą poczuć oliwę. Najwięcej polifenoli w naszej ofercie.",
};
