import type { Locale } from "@/lib/i18n/config";
import { quizQuestionsFr, oilSummariesFr, type QuizTextQuestion } from "@/lib/quizData.fr";
import { quizQuestionsDe, oilSummariesDe } from "@/lib/quizData.de";
import { quizQuestionsSv, oilSummariesSv } from "@/lib/quizData.sv";
import { quizQuestionsDa, oilSummariesDa } from "@/lib/quizData.da";
import { quizQuestionsNl, oilSummariesNl } from "@/lib/quizData.nl";
import { quizQuestionsPl, oilSummariesPl } from "@/lib/quizData.pl";
import { quizQuestionsCs, oilSummariesCs } from "@/lib/quizData.cs";
import { quizQuestionsIt, oilSummariesIt } from "@/lib/quizData.it";

export interface QuizOption {
  label: string;
  description: string;
  scores: { coratina: number; picual: number; peranzana: number };
}

export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: QuizOption[];
}

export interface OilResult {
  key: string;
  name: string;
  percentage: number;
  summary: string;
  handle: string;
}

// Points follow the 26/27 oils. Coratina: bitter, peppery, organic, most polyphenols.
// Peranzana: gentle, fruity, organic, second on polyphenols. Picual: grassy, bright,
// the all-round cooking oil, not organic, fewest polyphenols.
export const quizQuestions: QuizQuestion[] = [
  {
    id: "intensity",
    category: "Intensity",
    question: "How do you take your espresso?",
    options: [
      { label: "Ristretto, no sugar", description: "The punch is the point", scores: { coratina: 3, picual: 1, peranzana: 0 } },
      { label: "Double shot, maybe a splash of milk", description: "", scores: { coratina: 1, picual: 2, peranzana: 1 } },
      { label: "Flat white or cappuccino", description: "", scores: { coratina: 0, picual: 1, peranzana: 2 } },
      { label: "I don't drink coffee", description: "", scores: { coratina: 0, picual: 0, peranzana: 3 } },
    ],
  },
  {
    id: "bitterness",
    category: "Bitterness",
    question: "Dark chocolate: what % do you reach for?",
    options: [
      { label: "85% or higher", description: "", scores: { coratina: 3, picual: 1, peranzana: 0 } },
      { label: "70% — some edge, still enjoyable", description: "", scores: { coratina: 1, picual: 2, peranzana: 1 } },
      { label: "Milk chocolate", description: "", scores: { coratina: 0, picual: 0, peranzana: 3 } },
      { label: "I skip chocolate", description: "", scores: { coratina: 0, picual: 1, peranzana: 2 } },
    ],
  },
  {
    id: "peppery",
    category: "Peppery Finish",
    question: "A throat catch at the end of an olive oil — that slight burn:",
    options: [
      { label: "That's exactly what I want", description: "", scores: { coratina: 3, picual: 2, peranzana: 0 } },
      { label: "Fine, but not the main event", description: "", scores: { coratina: 0, picual: 2, peranzana: 1 } },
      { label: "I'd rather not feel it", description: "", scores: { coratina: 0, picual: 0, peranzana: 3 } },
    ],
  },
  {
    id: "use",
    category: "Use",
    question: "Where does this oil end up most?",
    options: [
      { label: "Raw, straight on food", description: "Drizzled at the table", scores: { coratina: 2, picual: 2, peranzana: 2 } },
      { label: "Cooking — sautéing, roasting, high heat", description: "", scores: { coratina: 0, picual: 3, peranzana: 2 } },
      { label: "Dipping, bread, cheese", description: "", scores: { coratina: 0, picual: 1, peranzana: 3 } },
      { label: "All of the above", description: "", scores: { coratina: 1, picual: 2, peranzana: 2 } },
    ],
  },
  {
    id: "food",
    category: "Food",
    question: "Pick the dish you'd most want a great olive oil on:",
    options: [
      { label: "Grilled lamb with charred aubergine", description: "", scores: { coratina: 3, picual: 1, peranzana: 0 } },
      { label: "Burrata, tomatoes, sea salt", description: "", scores: { coratina: 0, picual: 1, peranzana: 3 } },
      { label: "Gazpacho or pan con tomate", description: "", scores: { coratina: 1, picual: 3, peranzana: 0 } },
      { label: "Soft-boiled egg on toast", description: "", scores: { coratina: 0, picual: 0, peranzana: 3 } },
    ],
  },
  {
    id: "health",
    category: "Health Intent",
    question: "Why are you here?",
    options: [
      { label: "Polyphenols first, taste second", description: "", scores: { coratina: 3, picual: 0, peranzana: 2 } },
      { label: "I want both — high quality and good for me", description: "", scores: { coratina: 2, picual: 1, peranzana: 3 } },
      { label: "Taste is everything, health is a bonus", description: "", scores: { coratina: 0, picual: 3, peranzana: 2 } },
      { label: "I honestly just want something that tastes good", description: "", scores: { coratina: 0, picual: 1, peranzana: 3 } },
    ],
  },
  {
    id: "complexity",
    category: "Complexity",
    question: "When you eat, do you pick up subtle flavours or just enjoy the whole?",
    options: [
      { label: "I notice everything", description: "The back-of-throat finish, the aftertaste", scores: { coratina: 3, picual: 1, peranzana: 0 } },
      { label: "I appreciate complexity when it's there", description: "", scores: { coratina: 1, picual: 2, peranzana: 1 } },
      { label: "I eat for pleasure, not analysis", description: "", scores: { coratina: 0, picual: 1, peranzana: 3 } },
    ],
  },
  {
    id: "provenance",
    category: "Provenance",
    question: "How important is organic certification to you?",
    options: [
      { label: "Essential — it's a baseline requirement", description: "", scores: { coratina: 3, picual: 0, peranzana: 3 } },
      { label: "Important but not a dealbreaker", description: "", scores: { coratina: 2, picual: 0, peranzana: 2 } },
      { label: "Nice to have, not something I actively seek", description: "", scores: { coratina: 1, picual: 1, peranzana: 1 } },
      { label: "Doesn't factor into my decisions", description: "", scores: { coratina: 0, picual: 2, peranzana: 0 } },
    ],
  },
  {
    id: "pairing",
    category: "Pairing",
    question: "Which sounds most like your kitchen right now?",
    options: [
      { label: "Lentil soup, hearty stews, bitter greens", description: "", scores: { coratina: 3, picual: 1, peranzana: 0 } },
      { label: "Fish, salads, light pasta", description: "", scores: { coratina: 0, picual: 1, peranzana: 3 } },
      { label: "Tapas, seafood, anything Mediterranean", description: "", scores: { coratina: 0, picual: 3, peranzana: 1 } },
      { label: "Lots of eggs, bread, simple weeknight food", description: "", scores: { coratina: 0, picual: 2, peranzana: 2 } },
    ],
  },
  {
    id: "occasion",
    category: "Occasion",
    question: "When do you reach for a special bottle?",
    options: [
      { label: "Every meal", description: "Good oil is a daily non-negotiable", scores: { coratina: 2, picual: 2, peranzana: 2 } },
      { label: "When I want to impress", description: "A dinner, guests, something worth showing off", scores: { coratina: 0, picual: 1, peranzana: 3 } },
      { label: "When I'm eating simply and want the oil to be the thing", description: "", scores: { coratina: 3, picual: 1, peranzana: 0 } },
      { label: "I don't really think about it that way", description: "", scores: { coratina: 0, picual: 2, peranzana: 2 } },
    ],
  },
  {
    id: "memory",
    category: "Memory",
    question: "Pick the meal that stays with you:",
    options: [
      { label: "Ripe tomatoes, warm bread, oil that tasted like the harvest", description: "Soft, fruity, generous", scores: { coratina: 0, picual: 1, peranzana: 3 } },
      { label: "Bitter greens, white beans, oil so green it almost stung", description: "Intense, peppery, uncompromising", scores: { coratina: 3, picual: 1, peranzana: 0 } },
      { label: "Grilled fish, lemon, something bright and clean", description: "Grassy, fresh, direct", scores: { coratina: 0, picual: 3, peranzana: 1 } },
      { label: "None of these — I'm building the memory", description: "", scores: { coratina: 1, picual: 2, peranzana: 2 } },
    ],
  },
];

const oilSummaries: Record<string, string> = {
  peranzana: "Notes of white fruit, crisp lettuce and toasted almond, with a soft, peppery finish.",
  picual: "Bright, grassy, and versatile. At home raw or cooked, it carries Mediterranean character without demanding attention.",
  coratina: "Intense, bitter, peppery — built for people who want to feel the oil. The highest polyphenol count in our lineup.",
};

const oilNames: Record<string, string> = {
  peranzana: "Peranzana d'Italia",
  picual: "Picual de España",
  coratina: "Coratina d'Italia",
};

const oilKeys = ["coratina", "picual", "peranzana"] as const;
type OilKey = (typeof oilKeys)[number];
type OilScores = Record<OilKey, number>;

const maximumPossibleScores: OilScores = quizQuestions.reduce(
  (maxScores, question) => {
    oilKeys.forEach((key) => {
      const questionMax = Math.max(...question.options.map((option) => option.scores[key]));
      maxScores[key] += questionMax;
    });

    return maxScores;
  },
  { coratina: 0, picual: 0, peranzana: 0 }
);

// Returns the quiz questions with text localized for the given locale. Scores,
// ids and option order are taken from the canonical English `quizQuestions`;
// for French the visible text is overlaid from quizData.fr (by id + index).
export function getQuizQuestions(locale?: Pick<Locale, "lang">): QuizQuestion[] {
  const overlay: Record<string, QuizTextQuestion> | null =
    locale?.lang === "fr" ? quizQuestionsFr
    : locale?.lang === "de" ? quizQuestionsDe
    : locale?.lang === "sv" ? quizQuestionsSv
    : locale?.lang === "da" ? quizQuestionsDa
    : locale?.lang === "nl" ? quizQuestionsNl
    : locale?.lang === "pl" ? quizQuestionsPl
    : locale?.lang === "cs" ? quizQuestionsCs
    : locale?.lang === "it" ? quizQuestionsIt
    : null;
  if (!overlay) return quizQuestions;
  return quizQuestions.map((q) => {
    const o = overlay[q.id];
    if (!o) return q;
    return {
      ...q,
      category: o.category,
      question: o.question,
      options: q.options.map((opt, i) => ({
        ...opt,
        label: o.options[i]?.label ?? opt.label,
        description: o.options[i]?.description ?? opt.description,
      })),
    };
  });
}

export function calculateResults(
  answers: Record<string, number>,
  locale?: Pick<Locale, "lang">,
): OilResult[] {
  const summaries =
    locale?.lang === "fr" ? oilSummariesFr
    : locale?.lang === "de" ? oilSummariesDe
    : locale?.lang === "sv" ? oilSummariesSv
    : locale?.lang === "da" ? oilSummariesDa
    : locale?.lang === "nl" ? oilSummariesNl
    : locale?.lang === "pl" ? oilSummariesPl
    : locale?.lang === "cs" ? oilSummariesCs
    : locale?.lang === "it" ? oilSummariesIt
    : oilSummaries;
  const totals: OilScores = { coratina: 0, picual: 0, peranzana: 0 };

  for (const [questionId, answerIdx] of Object.entries(answers)) {
    const question = quizQuestions.find((q) => q.id === questionId);
    if (!question) continue;

    const option = question.options[answerIdx];
    if (!option) continue;

    oilKeys.forEach((key) => {
      totals[key] += option.scores[key];
    });
  }

  const results: OilResult[] = oilKeys.map((key) => ({
    key,
    name: oilNames[key],
    percentage: Math.round((totals[key] / Math.max(maximumPossibleScores[key], 1)) * 100),
    summary: summaries[key],
    handle: key,
  }));

  results.sort((a, b) => b.percentage - a.percentage);
  return results;
}
