// The Polyphenol Index score: one number per oil and harvest that adds up what
// its public lab report proves. Rules agreed with Gilles on 6 Dec 2026
// (~/brain/Attimo/handoff-index-score-2026-12-06.md). Version 3.0 (17 Dec 2026,
// Gilles): polyphenols decide the order. Freshness figures stay on each card as
// published, unscored. Lab accreditation is no longer scored; the report part
// rewards an IOC method (Method 2 slightly above Method 1) and a report tied to
// the oil sold (harvest and lot printed). Pure functions, no data
// access, so the page, the board in the browser and the JSON export all use
// the same code.
//
//   Entry       a public lab report for that oil and harvest, else no score
//   Pair        oleocanthal + oleacein, 70 points, log scale 65 → 1,000 mg/kg
//   Total       total polyphenols on IOC Method 2, 20 points, log 150 → 1,500
//   Proof       10 points: measured on IOC Method 2 4, or on IOC Method 1 (or an
//               IOC method without its variant) 3, other methods 0; harvest on
//               the report 3; lot or tank on the report 3
//   Raw         the sum, 0 to 100
//   Displayed   50 + raw / 2, rounded (50 = supermarket oil, nothing proven)
//   Order       displayed score, then total on Method 2; per harvest
//
// Scores are computed on the rounded figures the page shows, so a reader can
// recompute any score from the card.

export const SCORE_VERSION = "3.0";
export const SCORE_DATE = "2026-12-17";

export const SCORE_WEIGHTS = { pair: 70, total: 20, freshness: 0, proof: 10 } as const;
export const PAIR_SCALE = { floor: 65, cap: 1000 } as const;
export const TOTAL_SCALE = { floor: 150, cap: 1500 } as const;

export type FreshKey = "acidity" | "peroxides" | "k232" | "k268";
/** Full points at `best`, zero at `limit` (the EU extra virgin limit). */
export const FRESHNESS: Record<FreshKey, { best: number; limit: number; points: number }> = {
  acidity: { best: 0.1, limit: 0.8, points: 0 },
  peroxides: { best: 3, limit: 20, points: 0 },
  k232: { best: 1.5, limit: 2.5, points: 0 },
  k268: { best: 0.1, limit: 0.22, points: 0 },
};
export const FRESH_KEYS: FreshKey[] = ["acidity", "peroxides", "k232", "k268"];

export type Accreditation = "in_scope" | "lab_only" | "none";
export const PROOF_POINTS = { method2: 4, method1: 3, harvest: 3, lot: 3 } as const;
/** The lab method family the score reads: IOC Method 2, IOC Method 1 (or an
 *  IOC method without its variant), or any other method. */
export type ScoreMethod = "ioc2" | "ioc1" | "other";

export interface ScoreInputs {
  reportPublic: boolean;
  /** Oleocanthal + oleacein as the card shows it; null when not published. */
  pair: number | null;
  /** Total on IOC Method 2 as the card shows it. */
  total: number | null;
  totalMeasured: boolean;
  quality: { acidity: number | null; peroxides: number | null; k232: number | null; k268: number | null; accredited: boolean } | null;
  proof: { accreditation: Accreditation; harvest: boolean; lot: boolean } | null;
  method: ScoreMethod;
}

export interface Score {
  display: number;
  raw: number;
  parts: { pair: number; total: number; freshness: number; proof: number };
  freshness: Record<FreshKey, { value: number | null; points: number }>;
  freshnessCounted: boolean;
  proof: { method: number; harvest: number; lot: number };
}

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const r1 = (x: number) => Math.round(x * 10) / 10;
const logPart = (x: number | null, floor: number, cap: number, weight: number) =>
  x && x > 0 ? weight * clamp(Math.log(x / floor) / Math.log(cap / floor)) : 0;

export function computeScore(i: ScoreInputs): Score | null {
  if (!i.reportPublic) return null;
  const pair = logPart(i.pair, PAIR_SCALE.floor, PAIR_SCALE.cap, SCORE_WEIGHTS.pair);
  const total = logPart(i.total, TOTAL_SCALE.floor, TOTAL_SCALE.cap, SCORE_WEIGHTS.total);
  const counted = !!i.quality?.accredited;
  const freshness = Object.fromEntries(
    FRESH_KEYS.map((k) => {
      const v = i.quality?.[k] ?? null;
      const a = FRESHNESS[k];
      return [k, { value: v, points: counted && v !== null ? a.points * clamp((a.limit - v) / (a.limit - a.best)) : 0 }];
    }),
  ) as Score["freshness"];
  const fresh = FRESH_KEYS.reduce((s, k) => s + freshness[k].points, 0);
  const p = i.proof ?? { accreditation: "none" as Accreditation, harvest: false, lot: false };
  const proof = {
    method: i.method === "ioc2" ? PROOF_POINTS.method2 : i.method === "ioc1" ? PROOF_POINTS.method1 : 0,
    harvest: p.harvest ? PROOF_POINTS.harvest : 0,
    lot: p.lot ? PROOF_POINTS.lot : 0,
  };
  const proofSum = proof.method + proof.harvest + proof.lot;
  const raw = pair + total + fresh + proofSum;
  return {
    display: Math.round(50 + raw / 2),
    raw: r1(raw),
    parts: { pair: r1(pair), total: r1(total), freshness: r1(fresh), proof: proofSum },
    freshness: Object.fromEntries(FRESH_KEYS.map((k) => [k, { value: freshness[k].value, points: r1(freshness[k].points) }])) as Score["freshness"],
    freshnessCounted: counted,
    proof,
  };
}

/** Order within a harvest: scored oils by displayed score, ties by total on
 *  Method 2; then oils without a score, by total. */
export function scoreOrder<T extends { score: { display: number } | null; total: number | null }>(a: T, b: T): number {
  if (!!a.score !== !!b.score) return a.score ? -1 : 1;
  if (a.score && b.score && a.score.display !== b.score.display) return b.score.display - a.score.display;
  return (b.total ?? 0) - (a.total ?? 0);
}
