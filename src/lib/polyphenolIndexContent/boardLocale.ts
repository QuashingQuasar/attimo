// Every string the Index board shows, per language. English is the mother: it
// is assembled here from the files it has always lived in (board.en.ts,
// page.en.ts, en.ts and ui.en.ts), and each translation (board.<lang>.ts)
// fills the same shape. buildBoardPage(lang) and the board routes read only
// this, so a language version is the English page in that language.
import type { MethodId } from "../polyphenolStandard";
import { board } from "./board.en";
import { pageCopy, type PageCopy } from "./page.en";
import { en as legacyEn } from "./en";
import { uiEn, type BoardUi } from "./ui.en";

export type BoardLocale = {
  lang: string;
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    answer: string;
    answerScoreSame: string;
    answerScore: string;
    fromMeasured: string;
    fromEstimated: string;
    filling: string;
    scoreHead: string;
    scoreParts: { key: string; name: string; note: string }[];
    points: string;
    facts: string[];
    /** The living-index chip and the submit button at the top. */
    living: string;
    updateNote: string;
    lastUpdate: string;
    ctaSubmit: string;
  };
  methodLine: Record<MethodId, string>;
  methodNotStated: string;
  who: { eyebrow: string; h2: string };
  faq: { heading: string; items: { question: string; answer: string }[] };
  sources: { summary: string; intro: string };
  /** Notes on single oils, by Index entry id. */
  entryNotes: Record<string, string>;
  page: PageCopy;
  ui: BoardUi;
};

export const boardEn: BoardLocale = {
  lang: "en",
  meta: board.meta,
  hero: {
    eyebrow: board.hero.eyebrow,
    h1: board.hero.h1,
    answer: board.hero.answer,
    answerScoreSame: board.hero.answerScoreSame,
    answerScore: board.hero.answerScore,
    fromMeasured: board.hero.fromMeasured,
    fromEstimated: board.hero.fromEstimated,
    filling: board.hero.filling,
    scoreHead: board.hero.scoreHead,
    scoreParts: board.hero.scoreParts,
    points: board.hero.points,
    facts: board.hero.facts,
    living: legacyEn.hero.living,
    updateNote: legacyEn.hero.updateNote,
    lastUpdate: legacyEn.hero.lastUpdate,
    ctaSubmit: legacyEn.hero.ctaSubmit,
  },
  methodLine: board.methodLine,
  methodNotStated: board.methodNotStated,
  who: { eyebrow: board.who.eyebrow, h2: board.who.h2 },
  faq: board.faq,
  sources: board.sources,
  entryNotes: board.entryNotes,
  page: pageCopy,
  ui: uiEn,
};
