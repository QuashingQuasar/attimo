// The Polyphenol Index score: one number per oil and harvest that adds up what
// its public lab report proves. Rules agreed with Gilles on 6 Dec 2026
// (~/brain/Attimo/handoff-index-score-2026-12-06.md). Pure functions, no data
// access, so the page, the board in the browser and the JSON export all use
// the same code.
//
//   Entry       a public lab report for that oil and harvest, else no score
//   Pair        oleocanthal + oleacein, 45 points, log scale 65 → 1,000 mg/kg
//   Total       total polyphenols on IOC Method 2, 15 points, log 150 → 1,500
//   Freshness   20 points: acidity, peroxides, K232, K268/K270, 5 each, linear
//               from a best-practice level (full) to the EU limit (zero); only
//               from an accredited lab, else 0
//   Proof       20 points: accreditation of the polyphenol test 8 (in scope)
//               or 4 (lab accredited, test outside its scope), harvest on the
//               report 3, lot or tank on the report 3, total measured on IOC
//               Method 2 6
//   Raw         the sum, 0 to 100
//   Displayed   50 + raw / 2, rounded (50 = supermarket oil, nothing proven)
//   Order       displayed score, then total on Method 2; per harvest
//
// Scores are computed on the rounded figures the page shows, so a reader can
// recompute any score from the card.

export const SCORE_VERSION = "1.0";
export const SCORE_DATE = "2026-12-06";

export const SCORE_WEIGHTS = { pair: 45, total: 15, freshness: 20, proof: 20 } as const;
export const PAIR_SCALE = { floor: 65, cap: 1000 } as const;
export const TOTAL_SCALE = { floor: 150, cap: 1500 } as const;

export type FreshKey = "acidity" | "peroxides" | "k232" | "k268";
/** Full points at `best`, zero at `limit` (the EU extra virgin limit). */
export const FRESHNESS: Record<FreshKey, { best: number; limit: number; points: number }> = {
  acidity: { best: 0.1, limit: 0.8, points: 5 },
  peroxides: { best: 3, limit: 20, points: 5 },
  k232: { best: 1.5, limit: 2.5, points: 5 },
  k268: { best: 0.1, limit: 0.22, points: 5 },
};
export const FRESH_KEYS: FreshKey[] = ["acidity", "peroxides", "k232", "k268"];

export type Accreditation = "in_scope" | "lab_only" | "none";
export const PROOF_POINTS = { in_scope: 8, lab_only: 4, none: 0, harvest: 3, lot: 3, method2: 6 } as const;

export interface ScoreInputs {
  reportPublic: boolean;
  /** Oleocanthal + oleacein as the card shows it; null when not published. */
  pair: number | null;
  /** Total on IOC Method 2 as the card shows it. */
  total: number | null;
  totalMeasured: boolean;
  quality: { acidity: number | null; peroxides: number | null; k232: number | null; k268: number | null; accredited: boolean } | null;
  proof: { accreditation: Accreditation; harvest: boolean; lot: boolean } | null;
}

export interface Score {
  display: number;
  raw: number;
  parts: { pair: number; total: number; freshness: number; proof: number };
  freshness: Record<FreshKey, { value: number | null; points: number }>;
  freshnessCounted: boolean;
  proof: { accreditation: number; harvest: number; lot: number; method2: number };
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
    accreditation: PROOF_POINTS[p.accreditation],
    harvest: p.harvest ? PROOF_POINTS.harvest : 0,
    lot: p.lot ? PROOF_POINTS.lot : 0,
    method2: i.totalMeasured ? PROOF_POINTS.method2 : 0,
  };
  const proofSum = proof.accreditation + proof.harvest + proof.lot + proof.method2;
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
