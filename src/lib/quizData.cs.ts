// Czech quiz overlay, AI-drafted from the English (pending native review).
// Mirrors the question order and the per-option order in quizData.ts EXACTLY;
// only the language differs. Scores, ids and result math live in quizData.ts
// and are language-independent. Oil proper names (Coratina d'Italia, …) are NOT
// translated. Informal "ty", phrased gender-neutral where Czech allows.
import type { QuizTextQuestion } from "./quizData.fr";

// Keyed by quizData question id.
export const quizQuestionsCs: Record<string, QuizTextQuestion> = {
  intensity: {
    category: "Intenzita",
    question: "Jaké espresso piješ?",
    options: [
      { label: "Ristretto, bez cukru", description: "Jde o tu sílu" },
      { label: "Dvojité, možná s trochou mléka", description: "" },
      { label: "Flat white nebo cappuccino", description: "" },
      { label: "Kávu nepiju", description: "" },
    ],
  },
  bitterness: {
    category: "Hořkost",
    question: "Hořká čokoláda: kolik procent kakaa si vybereš?",
    options: [
      { label: "85 % nebo víc", description: "" },
      { label: "70 %: trochu kousne, ale pořád je příjemná", description: "" },
      { label: "Mléčná čokoláda", description: "" },
      { label: "Čokoládu nejím", description: "" },
    ],
  },
  peppery: {
    category: "Pepřový dozvuk",
    question: "Škrábnutí v krku na konci, to lehké pálení po doušku olivového oleje:",
    options: [
      { label: "Tohle chci", description: "" },
      { label: "V pohodě, ale nemusí to být hlavní", description: "" },
      { label: "Radši bez něj", description: "" },
    ],
  },
  use: {
    category: "Použití",
    question: "Kde tenhle olej skončí nejčastěji?",
    options: [
      { label: "Za syrova, rovnou na jídle", description: "Pokapaný u stolu" },
      { label: "Při vaření: restování, pečení, vysoká teplota", description: "" },
      { label: "Na namáčení, k pečivu a sýrům", description: "" },
      { label: "Všechno z toho", description: "" },
    ],
  },
  food: {
    category: "Jídlo",
    question: "Které jídlo si nejvíc zaslouží skvělý olivový olej?",
    options: [
      { label: "Grilované jehněčí s opečeným lilkem", description: "" },
      { label: "Burrata, rajčata, mořská sůl", description: "" },
      { label: "Gazpacho nebo pan con tomate", description: "" },
      { label: "Vejce naměkko na toastu", description: "" },
    ],
  },
  health: {
    category: "Zdraví",
    question: "Proč tu jsi?",
    options: [
      { label: "Nejdřív polyfenoly, pak chuť", description: "" },
      { label: "Chci obojí: kvalitu i něco, co mi prospívá", description: "" },
      { label: "Chuť je všechno, zdraví je bonus", description: "" },
      { label: "Hlavně ať to chutná", description: "" },
    ],
  },
  complexity: {
    category: "Komplexnost",
    question: "Když jíš, vnímáš jemné chutě, nebo si užíváš celek?",
    options: [
      { label: "Všimnu si všeho", description: "Dozvuk v krku, pochuť" },
      { label: "Komplexnost ocením, když tam je", description: "" },
      { label: "Jím pro radost, ne kvůli analýze", description: "" },
    ],
  },
  provenance: {
    category: "Původ",
    question: "Jak důležitý je pro tebe certifikát bio?",
    options: [
      { label: "Zásadní: je to základní požadavek", description: "" },
      { label: "Důležitý, ale není podmínkou", description: "" },
      { label: "Fajn bonus, ale cíleně ho nehledám", description: "" },
      { label: "Při rozhodování nehraje roli", description: "" },
    ],
  },
  pairing: {
    category: "Kombinace",
    question: "Co teď nejvíc odpovídá tvé kuchyni?",
    options: [
      { label: "Čočková polévka, syté guláše, hořká listová zelenina", description: "" },
      { label: "Ryby, saláty, lehké těstoviny", description: "" },
      { label: "Tapas, mořské plody, cokoli středomořského", description: "" },
      { label: "Hodně vajec, chleba, jednoduchá jídla na všední den", description: "" },
    ],
  },
  occasion: {
    category: "Příležitost",
    question: "Kdy sáhneš po výjimečné lahvi?",
    options: [
      { label: "Ke každému jídlu", description: "Dobrý olej je každodenní nutnost" },
      { label: "Když chci zapůsobit", description: "Večeře, hosté, něco, čím se dá pochlubit" },
      { label: "Když jím jednoduše a chci, aby hlavní roli hrál olej", description: "" },
      { label: "Takhle o tom nepřemýšlím", description: "" },
    ],
  },
  memory: {
    category: "Vzpomínka",
    question: "Vyber jídlo, které ti utkvělo v paměti:",
    options: [
      { label: "Zralá rajčata, teplý chléb, olej, který chutnal jako sklizeň", description: "Jemný, ovocný, štědrý" },
      { label: "Hořká zelenina, bílé fazole, olej tak zelený, že skoro štípal", description: "Intenzivní, pepřový, nekompromisní" },
      { label: "Grilovaná ryba, citron, něco svěžího a čistého", description: "Travnatý, svěží, přímý" },
      { label: "Nic z toho: tu vzpomínku si teprve vytvářím", description: "" },
    ],
  },
};

export const oilSummariesCs: Record<string, string> = {
  nocellara:
    "Jemný, kulatý a elegantní. Olej, který nechá jídlo vyniknout a nenápadně mu přidá něco krásného.",
  picual:
    "Svěží, travnatý a univerzální. Hodí se za syrova i na vaření, má středomořský charakter a jídlo nepřebíjí.",
  coratina:
    "Intenzivní, hořký, pepřový: pro ty, kdo chtějí olej cítit. Nejvyšší obsah polyfenolů v naší nabídce.",
};
