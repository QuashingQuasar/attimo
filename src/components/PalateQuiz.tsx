import { useState, useCallback, useEffect, useRef } from "react";
import { getQuizQuestions, calculateResults, type OilResult, type QuizQuestion } from "@/lib/quizData";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Link } from "@/lib/router-stub";
import { Header } from "@/components/Header";
import { DEFAULT_LOCALE, localizeHref, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import { PRODUCT_LOOKS } from "@/lib/oilColours";
import { OIL_SHEET_CSS } from "@/lib/oilSheet";
import { alpha } from "@/lib/theme";

type QuizDict = ReturnType<typeof getDict>["quiz"];

const UDC = "UDC Working Man Sans, sans-serif";
const SG = "Space Grotesk, sans-serif";
const SCRIPT = "Beverly Drive, serif";

// The picked answer and the progress bar: ink in light, chartreuse in dark.
const QUIZ_CSS =
  `.qz{--qz-pick:#1B4229;--qz-on-pick:#FFFAEA}:root[data-theme="dark"] .theme-scope .qz{--qz-pick:#CDDB2D;--qz-on-pick:#1B4229}` +
  `@media (hover:hover){.qz-option[aria-pressed="false"]:hover{background:${alpha("var(--ink)", "0f")}}}`;

const eyebrow = { fontFamily: UDC, fontWeight: 700, fontSize: "1rem", letterSpacing: "0.15em", lineHeight: 1.2 } as const;
const heading = { fontFamily: UDC, fontWeight: 300, letterSpacing: "-0.025em", lineHeight: 1.05 } as const;
const button = { fontFamily: UDC, fontWeight: 700, fontSize: "1.2rem", letterSpacing: "0.05em", lineHeight: 1.2, borderRadius: 8 } as const;

/** One bar on a faded track, as on the lab sheets. */
function Bar({ value, fill, track }: { value: number; fill: string; track: string }) {
  return (
    <div aria-hidden="true" style={{ height: 6, borderRadius: 3, background: track, overflow: "hidden" }}>
      <div className="transition-all duration-700 ease-out" style={{ width: `${value}%`, height: "100%", borderRadius: 3, background: fill }} />
    </div>
  );
}

// ── Question Step ────────────────────────────────────────────────────────

function QuestionStep({ question, selectedIndex, onSelect }: { question: QuizQuestion; selectedIndex: number | undefined; onSelect: (idx: number) => void }) {
  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      <h1 className="mb-7 md:mb-9" style={{ ...heading, color: "var(--ink)", fontSize: "clamp(2.1rem, 3.5vw, 3.2rem)" }}>
        {question.question}
      </h1>

      {/* The answers as one sheet ruled by hairlines, like the lab sheets. */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "var(--surface)", border: `1px solid ${alpha("var(--ink)", "26")}` }}>
        {question.options.map((option, idx) => {
          const picked = selectedIndex === idx;
          return (
            <button
              key={idx}
              type="button"
              aria-pressed={picked}
              onClick={() => onSelect(idx)}
              className="qz-option block w-full text-left px-5 md:px-6 py-4 md:py-5 transition-colors duration-200"
              style={{
                fontFamily: SG,
                borderTop: idx ? `1px solid ${alpha("var(--ink)", "1f")}` : undefined,
                ...(picked ? { background: "var(--qz-pick)", color: "var(--qz-on-pick)" } : { color: "var(--ink)" }),
              }}
            >
              <span className="block font-medium text-lg md:text-xl leading-snug">{option.label}</span>
              {option.description && <span className="block text-base mt-1" style={{ opacity: 0.8 }}>{option.description}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Results Screen ───────────────────────────────────────────────────────

function ResultsScreen({ results, onRestart, t, locale }: { results: OilResult[]; onRestart: () => void; t: QuizDict; locale: Locale }) {
  const top = results[0];
  const look = PRODUCT_LOOKS[top.key];

  return (
    // The whole result in the matched oil's colours, as on its product page.
    <div className={`hl-${top.key} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
      <p className="uppercase mb-3" style={{ ...eyebrow, color: "var(--ink-muted)" }}>{t.yourMatchIs}</p>
      <h1 className="uppercase mb-8 md:mb-10" style={{ ...heading, color: "var(--hl-text)", fontSize: "clamp(2.6rem, 5vw, 4.4rem)" }}>{top.name}</h1>

      <div className="grid gap-6 md:gap-8 md:grid-cols-2">
        {/* On phones the two right-hand blocks sit either side of the bottle. */}
        <div className="contents md:flex md:flex-col md:gap-8 md:order-2">
          {/* Match per oil */}
          <div className="order-1 rounded-2xl overflow-hidden" style={{ background: "color-mix(in srgb, var(--hl-accent) 9%, var(--hl-surface))", color: "var(--hl-text)" }}>
            <p className="px-5 md:px-6 py-3 uppercase" style={{ ...eyebrow, background: "var(--hl-accent)", color: "var(--hl-on)" }}>{t.resultsLabel}</p>
            {results.map((oil, i) => (
              <div key={oil.key} className="px-5 md:px-6 py-4 md:py-5" style={{ borderTop: i ? `1px solid ${alpha("var(--hl-text)", "1f")}` : undefined }}>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span style={{ fontFamily: SCRIPT, fontSize: "1.65rem", letterSpacing: "0.03em", lineHeight: 1.1 }}>{oil.name}</span>
                  <span className="tabular-nums" style={{ fontFamily: UDC, fontSize: "1.65rem", lineHeight: 1.1 }}>{oil.percentage}%</span>
                </div>
                <Bar value={oil.percentage} fill="var(--hl-bar)" track={alpha("var(--hl-text)", "26")} />
              </div>
            ))}
          </div>

          <div className="order-3">
            <h2 className="mb-3" style={{ ...heading, color: "var(--hl-text)", fontSize: "clamp(1.7rem, 2.2vw, 2.2rem)" }}>{t.why(top.name)}</h2>
            <p className="mb-7" style={{ fontFamily: SG, fontSize: "1.125rem", lineHeight: 1.6, color: "var(--ink-muted)" }}>{top.summary}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={localizeHref(`/product/${top.key}`, locale)}
                className="inline-flex items-center justify-center px-7 py-4 transition-opacity hover:opacity-90"
                style={{ ...button, background: "var(--hl-accent)", color: "var(--hl-on)" }}
              >
                {t.shop(top.name)}
              </Link>
              <button type="button" onClick={onRestart} className="inline-flex items-center gap-2 sm:px-4 py-4 transition-opacity hover:opacity-70" style={{ ...button, color: "var(--hl-text)" }}>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                {t.retake}
              </button>
            </div>
          </div>
        </div>

        {/* The matched bottle on its field */}
        <div className="rounded-2xl overflow-hidden aspect-[4/5] md:aspect-auto md:min-h-[560px] order-2 md:order-1 relative" style={{ backgroundColor: look.field }}>
          <img src={look.cutout} alt={top.name} className="absolute inset-0 w-full h-full object-contain py-[7%]" />
        </div>
      </div>
    </div>
  );
}

// ── Main Quiz Component ──────────────────────────────────────────────────

export function PalateQuiz({ locale = DEFAULT_LOCALE }: { locale?: Locale } = {}) {
  const t = getDict(locale).quiz;
  const quizQuestions = getQuizQuestions(locale);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [results, setResults] = useState<OilResult[] | null>(null);

  // Fire a single `quiz_complete` dataLayer event when the result screen first
  // renders (results goes null → set). Guarded by a ref so it fires once per
  // completion — never on re-renders, never when stepping back and forth
  // (results stays null then). Resets when results clears, so a genuine retake
  // can fire a fresh event. Analytics only — no UX/routing/visual change.
  const quizCompleteFiredRef = useRef(false);
  useEffect(() => {
    if (typeof window === "undefined") return; // SSR/hydration-safe
    if (!results) {
      quizCompleteFiredRef.current = false;
      return;
    }
    if (quizCompleteFiredRef.current) return;
    quizCompleteFiredRef.current = true;

    const top = results[0];
    const scores = results.reduce<Record<string, number>>((acc, r) => {
      acc[r.key] = r.percentage;
      return acc;
    }, {});

    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: "quiz_complete",
      quiz_top_match: top.name,
      quiz_match_score: top.percentage,
      quiz_scores: scores, // { coratina, picual, peranzana } → percentage
    });
  }, [results]);

  const totalQuestions = quizQuestions.length;
  const currentQuestion = quizQuestions[currentStep];

  const handleSelect = useCallback(
    (idx: number) => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx })),
    [currentQuestion]
  );

  const goNext = useCallback(() => {
    if (currentStep < totalQuestions - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      setResults(calculateResults(answers, locale));
      window.scrollTo({ top: 0 });
    }
  }, [currentStep, totalQuestions, answers, locale]);

  const goBack = useCallback(() => setCurrentStep((s) => Math.max(0, s - 1)), []);

  const restart = useCallback(() => {
    setCurrentStep(0);
    setAnswers({});
    setResults(null);
    window.scrollTo({ top: 0 });
  }, []);

  const canProceed = answers[currentQuestion?.id] !== undefined;

  return (
    <div className="qz min-h-screen relative" style={{ backgroundColor: "var(--page)" }}>
      <style dangerouslySetInnerHTML={{ __html: OIL_SHEET_CSS + QUIZ_CSS }} />
      <Header darkNav locale={locale} />

      <main className="container mx-auto px-6 pt-28 md:pt-40 pb-16 md:pb-24">
        {results ? (
          <div className="max-w-5xl mx-auto">
            <ResultsScreen results={results} onRestart={restart} t={t} locale={locale} />
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            {currentStep === 0 && (
              <p className="mb-8 md:mb-10" style={{ fontFamily: SG, fontSize: "1.2rem", lineHeight: 1.6, color: "var(--ink-muted)" }}>{t.intro}</p>
            )}

            <div className="flex items-baseline justify-between gap-4 mb-3 uppercase" style={{ ...eyebrow, color: "var(--ink-muted)" }}>
              <span>{currentQuestion.category}</span>
              <span className="tabular-nums whitespace-nowrap">{currentStep + 1} / {totalQuestions}</span>
            </div>
            <div className="mb-8 md:mb-10">
              <Bar value={((currentStep + 1) / totalQuestions) * 100} fill="var(--qz-pick)" track={alpha("var(--ink)", "26")} />
            </div>

            <QuestionStep key={currentQuestion.id} question={currentQuestion} selectedIndex={answers[currentQuestion.id]} onSelect={handleSelect} />

            <div className="flex items-center justify-between mt-8 md:mt-10">
              <button
                type="button"
                onClick={goBack}
                disabled={currentStep === 0}
                className="inline-flex items-center gap-2 py-3.5 pr-4 transition-opacity enabled:hover:opacity-70 disabled:invisible"
                style={{ ...button, color: "var(--ink)" }}
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                {t.back}
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canProceed}
                className="inline-flex items-center gap-2 px-7 py-3.5 transition-opacity enabled:hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ ...button, backgroundColor: "#CDDB2D", color: "#1B4229" }}
              >
                {currentStep === totalQuestions - 1 ? t.seeResults : t.next}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
