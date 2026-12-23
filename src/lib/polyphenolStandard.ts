// The Polyphenol Index on one standard. Every entry keeps the figures its
// producer published, each with its lab method, and gets a second set stated
// on IOC Method 2 (COI/T.20/Doc. No 29/Rev. 2, 2022, "Method of analysis No 2").
// A figure measured by Method 2 passes through unchanged. A figure measured
// another way is converted with the factors below and carries its range.
//
// The factors are estimates. Each one names its basis, and each is expected
// to tighten as more same-oil pairs are published. Change a factor here and
// every page, the JSON export and the FAQ follow.
import { getCollection } from "astro:content";
import { getCertificates, SITE } from "./certificates";
import { valueOf, type IndexEntryData } from "./polyphenolIndex";
import { computeScore, scoreOrder, SCORE_VERSION, SCORE_DATE, SCORE_WEIGHTS, PAIR_SCALE, TOTAL_SCALE, PROOF_POINTS, type Score, type ScoreInputs } from "./polyphenolScore";

export type MethodId = "IOC-2" | "IOC-1" | "IOC" | "NMR" | "HPLC" | "LC-MS/MS" | "Folin-Ciocalteu" | "Internal" | "not stated";
export const STANDARD: MethodId = "IOC-2";

/** Method names are the same in every language. "not stated" is translated by the page. */
export const METHOD_NAME: Record<MethodId, string> = {
  "IOC-2": "IOC Method 2",
  "IOC-1": "IOC Method 1",
  IOC: "IOC HPLC",
  NMR: "NMR",
  HPLC: "HPLC",
  "LC-MS/MS": "LC-MS/MS",
  "Folin-Ciocalteu": "Folin-Ciocalteu",
  Internal: "internal lab method",
  "not stated": "not stated",
};

export type Factor = { mid: number; low: number; high: number };
export type Confidence = "measured" | "good" | "fair" | "low";
type Conversion = {
  oleocanthal: Factor | null;
  oleacein: Factor | null;
  /** For a total printed without the two compounds. */
  total: Factor | null;
  /** For a total printed with the two compounds: they carry over at their own
   *  factor, and this factor applies to the rest of the total. Keeps a
   *  standardised total from ever falling below its own two compounds. */
  rest?: Factor;
  compoundsConfidence: Confidence | null;
  totalConfidence: Confidence | null;
};
const one: Factor = { mid: 1, low: 1, high: 1 };
const f = (mid: number, low: number, high: number): Factor => ({ mid, low, high });

// Multiply a published figure by the factor to state it on IOC Method 2.
//
// NMR, compounds: three oils measured by NMR and by calibrated HPLC agree
//   within about 10% (Starec et al., Molecules 2021;26:242). Band set to 15%.
// NMR, total: no same-oil pair exists. Two Puglian Coratinas of the 2026/27
//   harvest, ATTIMO by Method 2 (1,094, of which 307 the two compounds) and
//   OlvLimits by NMR (1,733, of which 281), are the basis. The two compounds
//   carry over; the rest of the NMR total (1,452) corresponds to 787 on
//   Method 2, a factor of 0.54. NMR counts the heavy aglycone forms in full
//   and no lignans or phenolic acids, so the band is wide. A total printed
//   without compounds uses the flat ratio of the two totals.
//   That flat ratio is 0.66 (set 4 Dec 2026, Gilles): producers' own pairs put
//   an NMR total at 1.2 to 1.56 times an IOC Method 1 total for the same oil,
//   and the IOC states Method 1 reads at or below Method 2, which points above
//   0.62. Band 0.57 to 0.85. To be replaced by a same-oil NMR + Method 2 pair.
// LC-MS/MS: weighs each molecule against its own standard, as Method 2 and NMR
//   do. No same-oil pair on record, so the band is wider than NMR's.
// IOC Method 1, compounds: one oil measured by the IOC HPLC method and by NMR
//   (Olivea 2025/26: oleocanthal 143 vs 244, oleacein 185 vs 175) gives the
//   low end; the IOC's response factors (DDLA 1.843, DDOA 1.303, tyrosol
//   0.829) give the high end.
// IOC Method 1, total: two oils with an HPLC and an NMR total (Olivea 874 vs
//   1,046; PJ Kabos 995 vs 1,473), chained through the NMR total factor.
// IOC / HPLC, variant not stated: the band covers both Method 1 and Method 2.
// Internal, Folin-Ciocalteu, not stated: no basis for a factor yet.
export const CONVERSION: Record<MethodId, Conversion> = {
  "IOC-2": { oleocanthal: one, oleacein: one, total: one, compoundsConfidence: "measured", totalConfidence: "measured" },
  NMR: { oleocanthal: f(1, 0.85, 1.15), oleacein: f(1, 0.85, 1.15), total: f(0.66, 0.57, 0.85), rest: f(0.54, 0.4, 0.7), compoundsConfidence: "good", totalConfidence: "low" },
  "LC-MS/MS": { oleocanthal: f(1, 0.8, 1.2), oleacein: f(1, 0.8, 1.2), total: f(1, 0.75, 1.25), compoundsConfidence: "fair", totalConfidence: "low" },
  "IOC-1": { oleocanthal: f(1.95, 1.7, 2.2), oleacein: f(1.3, 1, 1.6), total: f(0.85, 0.68, 1.1), compoundsConfidence: "fair", totalConfidence: "low" },
  IOC: { oleocanthal: f(1.6, 1, 2.2), oleacein: f(1.3, 1, 1.6), total: f(0.9, 0.68, 1.1), compoundsConfidence: "low", totalConfidence: "low" },
  HPLC: { oleocanthal: f(1.6, 1, 2.2), oleacein: f(1.3, 1, 1.6), total: f(0.9, 0.68, 1.1), compoundsConfidence: "low", totalConfidence: "low" },
  Internal: { oleocanthal: null, oleacein: null, total: null, compoundsConfidence: null, totalConfidence: null },
  "Folin-Ciocalteu": { oleocanthal: null, oleacein: null, total: null, compoundsConfidence: null, totalConfidence: null },
  "not stated": { oleocanthal: null, oleacein: null, total: null, compoundsConfidence: null, totalConfidence: null },
};
/** Which reading the Index converts from when an oil is published under several methods. */
const PRIORITY: MethodId[] = ["IOC-2", "NMR", "LC-MS/MS", "IOC-1", "IOC", "HPLC"];

/** One published measurement of an oil. */
export interface Reading {
  method: MethodId;
  lab: string | null;
  total: number | null;
  oleocanthal: number | null;
  oleacein: number | null;
  /** Oleocanthal + oleacein as the document prints it (or the sum). */
  compounds: number | null;
  note: string | null;
}
/** A figure stated on IOC Method 2. `measured` means no conversion took place. */
export interface Est {
  value: number;
  low: number;
  high: number;
  measured: boolean;
  confidence: Confidence;
  /** The reading it was converted from. */
  from: Reading;
}

export interface StdEntry extends IndexEntryData {
  mine: boolean;
  readings: Reading[];
  /** The reading shown as "published": the one the conversion starts from, else the first. */
  primary: Reading;
  std: { compounds: Est | null; oleocanthal: Est | null; oleacein: Est | null; total: Est | null };
  ranked: boolean;
  rank: number | null;
  /** The Index score (polyphenolScore.ts); null without a public lab report or a total on the scale. */
  score: Score | null;
  /** Oleocanthal + oleacein as the card shows it, the figure the score uses. */
  pairShown: number | null;
  reportHref: string;
  /** The harvest this entry is ranked in, e.g. "2025/26"; null when not stated. Rank is within this harvest. */
  harvestKey: string | null;
  price_eur_500ml: number | null;
  /** Euros per 100 mg oleocanthal + oleacein, on the Method 2 figure. */
  value_per_100mg: number | null;
}

const LEGACY_METHOD: Record<string, MethodId> = { NMR: "NMR", HPLC: "HPLC", COI: "IOC", "LC-MS/MS": "LC-MS/MS", "Folin-Ciocalteu": "Folin-Ciocalteu", "not stated": "not stated" };
const round = (v: number) => (v >= 100 ? Math.round(v / 10) * 10 : Math.round(v / 5) * 5);

function convert(v: number, fac: Factor, confidence: Confidence, from: Reading): Est {
  const measured = from.method === STANDARD;
  return measured
    ? { value: v, low: v, high: v, measured, confidence, from }
    : { value: round(v * fac.mid), low: round(v * fac.low), high: round(v * fac.high), measured, confidence, from };
}
const pick = (readings: Reading[], has: (r: Reading) => boolean, convertible: (m: MethodId) => boolean) =>
  PRIORITY.map((m) => readings.find((r) => r.method === m && has(r))).find((r) => r && convertible(r.method)) ?? null;

function standardise(readings: Reading[]) {
  const cr = pick(readings, (r) => r.oleocanthal !== null && r.oleacein !== null, (m) => CONVERSION[m].oleocanthal !== null);
  const tr = pick(readings, (r) => r.total !== null, (m) => CONVERSION[m].total !== null);
  let compounds: Est | null = null, oleocanthal: Est | null = null, oleacein: Est | null = null;
  if (cr) {
    const c = CONVERSION[cr.method];
    oleocanthal = convert(cr.oleocanthal!, c.oleocanthal!, c.compoundsConfidence!, cr);
    oleacein = convert(cr.oleacein!, c.oleacein!, c.compoundsConfidence!, cr);
    const same = c.oleocanthal!.mid === c.oleacein!.mid && c.oleocanthal!.low === c.oleacein!.low && c.oleocanthal!.high === c.oleacein!.high;
    compounds = same
      ? convert(cr.compounds!, c.oleocanthal!, c.compoundsConfidence!, cr)
      : {
          value: round(cr.oleocanthal! * c.oleocanthal!.mid + cr.oleacein! * c.oleacein!.mid),
          low: round(cr.oleocanthal! * c.oleocanthal!.low + cr.oleacein! * c.oleacein!.low),
          high: round(cr.oleocanthal! * c.oleocanthal!.high + cr.oleacein! * c.oleacein!.high),
          measured: false,
          confidence: c.compoundsConfidence!,
          from: cr,
        };
  }
  let total = tr ? convert(tr.total!, CONVERSION[tr.method].total!, CONVERSION[tr.method].totalConfidence!, tr) : null;
  const rest = tr ? CONVERSION[tr.method].rest : undefined;
  if (total && rest && compounds && tr === cr && tr!.compounds !== null) {
    const other = Math.max(0, tr!.total! - tr!.compounds);
    total = { ...total, value: round(compounds.value + other * rest.mid), low: round(compounds.low + other * rest.low), high: round(compounds.high + other * rest.high) };
  }
  // A total holds its two compounds, on any scale.
  if (total && compounds && !total.measured) total = { ...total, value: Math.max(total.value, compounds.value), low: Math.max(total.low, compounds.low), high: Math.max(total.high, compounds.high) };
  return { compounds, oleocanthal, oleacein, total, primary: cr ?? tr ?? readings[0] };
}

const whole = (v: number | null) => (v === null ? null : Math.round(v));
const sum = (a: number | null, b: number | null, printed: number | null) => (a !== null && b !== null ? (printed ?? a + b) : null);

export async function getStandardIndex(): Promise<{ harvests: HarvestGroup[]; ranked: StdEntry[]; unranked: StdEntry[]; all: StdEntry[] }> {
  const raw = (await getCollection("polyphenolIndex")).map((e) => e.data).filter((d) => d.listed);
  const certs = await getCertificates();

  const build = (d: IndexEntryData): Omit<StdEntry, "rank" | "harvestKey"> => {
    let readings: Reading[];
    let lab = d.lab;
    let reportHref = d.report.url;
    if (d.attimo_certificate) {
      // ATTIMO, from the certificate record: the IOC panel (Method 1, printed
      // "as tyrosol") is the reading that converts; the lab's internal assay
      // for the two compounds is kept beside it.
      const c = certs.find((x) => x.id === d.attimo_certificate);
      if (!c) throw new Error(`Index entry ${d.id} points at unknown certificate ${d.attimo_certificate}`);
      const n = (v: number | string | null | undefined) => (typeof v === "number" ? v : null);
      const other = (abbr: string) => n(c.phenolics.other.find((o) => o.abbreviation === abbr)?.value);
      lab = [c.certificate.lab_name.replace(/ S\.r\.l\.$/, ""), c.certificate.iso_17025 ? "ISO/IEC 17025" : null].filter(Boolean).join(", ");
      const ioc: MethodId = c.phenolics.total_expressed_as === "tyrosol" ? "IOC-1" : "IOC";
      const oc = other("p-HPEA-EDA"), oa = other("3,4-DHPEA-EDA");
      readings = [{ method: ioc, lab, total: c.phenolics.total, oleocanthal: oc, oleacein: oa, compounds: sum(oc, oa, null), note: c.method.reference }];
      if (c.secondary_method) {
        const ioc2 = n(c.phenolics.oleocanthal), ioa2 = n(c.phenolics.oleacein);
        readings.push({ method: "Internal", lab, total: null, oleocanthal: ioc2, oleacein: ioa2, compounds: sum(ioc2, ioa2, null), note: c.secondary_method.name });
      }
      reportHref = `/certificates/${c.id}`;
    } else {
      const method = d.index_method ?? LEGACY_METHOD[d.method] ?? "not stated";
      readings = [{ method, lab: d.lab, total: d.total, oleocanthal: d.oleocanthal, oleacein: d.oleacein, compounds: sum(d.oleocanthal, d.oleacein, d.compounds_printed), note: null }];
      if (d.total_secondary) {
        readings.push({ method: LEGACY_METHOD[d.total_secondary.method] ?? "not stated", lab: null, total: d.total_secondary.value, oleocanthal: null, oleacein: null, compounds: null, note: d.total_secondary.note });
      }
    }
    const { primary, ...std } = standardise(readings);
    // The pair as the card shows it: NMR and mass spectrometry convert at x1, so
    // their printed sum stands; other methods show the Method 2 estimate.
    const cr = std.compounds?.from ?? null;
    const cf = cr ? CONVERSION[cr.method] : null;
    const printedPair = !!(cr && cf?.oleocanthal?.mid === 1 && cf?.oleacein?.mid === 1 && cr.compounds !== null);
    const pairShown = printedPair ? cr!.compounds : std.compounds?.value ?? null;
    const score = std.total
      ? computeScore({
          reportPublic: d.report.status === "viewable",
          pair: pairShown,
          total: std.total.value,
          totalMeasured: std.total.measured,
          quality: d.quality as ScoreInputs["quality"],
          proof: d.proof ? { accreditation: d.proof.polyphenol_accreditation, harvest: d.proof.harvest_on_report, lot: d.proof.lot_on_report !== null } : null,
          method: readings.some((r) => r.method === "IOC-2") ? "ioc2" : readings.some((r) => r.method === "IOC-1" || r.method === "IOC") ? "ioc1" : "other",
        })
      : null;
    // ATTIMO's own readings print in whole numbers, as everywhere on the site
    // (39 + 81, never 38.8 + 80.7). The estimates and the score above are
    // worked out from the lab's exact figures first.
    const mine = d.mine || d.attimo_certificate !== null;
    if (mine) {
      for (const r of readings) {
        r.oleocanthal = whole(r.oleocanthal);
        r.oleacein = whole(r.oleacein);
        r.compounds = r.compounds === null ? null : sum(r.oleocanthal, r.oleacein, null) ?? whole(r.compounds);
      }
    }
    return {
      ...d,
      ...(mine ? { oleocanthal: whole(d.oleocanthal), oleacein: whole(d.oleacein) } : {}),
      lab,
      mine,
      readings,
      primary,
      std,
      // Ranked on the Index score (Gilles, 6 Dec 2026). An oil with a total on
      // the scale and no public report keeps its figures and gets no rank.
      ranked: score !== null,
      score,
      pairShown,
      reportHref,
      ...valueOf({ ...d, compounds: std.compounds?.value ?? null }),
    };
  };

  // One ranking per harvest year: every year's fruit is different and
  // polyphenols fall as oil ages, so an oil is only ranked against oils of the
  // same harvest. Entries with no stated harvest form their own group (null).
  const built = raw.map(build).map((e) => ({ ...e, harvestKey: harvestKeyOf(e.harvest) }));
  const keys = [...new Set(built.map((e) => e.harvestKey))].sort((a, b) => Number(b !== null) - Number(a !== null) || (b ?? "").localeCompare(a ?? ""));
  const harvests: HarvestGroup[] = keys.map((key) => {
    const own = built.filter((e) => e.harvestKey === key);
    const ranked = own
      .filter((e) => e.ranked)
      .sort((a, b) => scoreOrder({ score: a.score, total: a.std.total!.value }, { score: b.score, total: b.std.total!.value }))
      .map((e, i) => ({ ...e, rank: i + 1 }));
    // On the scale, no public lab report: listed with its figures, no score.
    const unscored = own
      .filter((e) => !e.ranked && e.std.total)
      .sort((a, b) => b.std.total!.value - a.std.total!.value)
      .map((e) => ({ ...e, rank: null }));
    const unranked = own
      .filter((e) => !e.ranked && !e.std.total)
      .sort((a, b) => (b.total ?? 0) - (a.total ?? 0))
      .map((e) => ({ ...e, rank: null }));
    return { key, ranked, unscored, unranked };
  });
  const ranked = harvests.flatMap((h) => h.ranked);
  const unranked = harvests.flatMap((h) => [...h.unscored, ...h.unranked]);
  return { harvests, ranked, unranked, all: [...ranked, ...unranked] };
}

/** "2025/26" for a stated harvest ("2025" is the autumn 2025 harvest); null when the producer states none. */
export function harvestKeyOf(h: string): string | null {
  const m = h.match(/^(\d{4})(?:\/(\d{2}))?$/);
  if (!m) return null;
  return m[2] ? h : `${m[1]}/${String((Number(m[1]) + 1) % 100).padStart(2, "0")}`;
}
/** ranked: scored, in score order. unscored: on the scale, no public report. unranked: not on the scale. */
export interface HarvestGroup { key: string | null; ranked: StdEntry[]; unscored: StdEntry[]; unranked: StdEntry[] }

const abs = (u: string) => (u.startsWith("/") ? `${SITE}${u}` : u);
const estOut = (e: Est | null) =>
  e === null ? null : { mg_kg: e.value, range: e.measured ? null : [e.low, e.high], measured: e.measured, converted_from: e.measured ? null : METHOD_NAME[e.from.method], confidence: e.confidence };

export function toStandardExport(e: StdEntry) {
  const s = e.score;
  return {
    rank: e.rank,
    score: s
      ? {
          displayed: s.display,
          raw: s.raw,
          parts: s.parts,
          freshness_points: Object.fromEntries(Object.entries(s.freshness).map(([k, x]) => [k, x.points])),
          proof_points: s.proof,
        }
      : null,
    score_inputs: {
      lab_report_public: e.report.status === "viewable",
      oleocanthal_plus_oleacein_mg_kg: e.pairShown,
      total_on_ioc_method_2_mg_kg: e.std.total?.value ?? null,
      total_measured_on_ioc_method_2: e.std.total?.measured ?? false,
      freshness: e.quality,
      proof: e.proof,
    },
    brand: e.brand,
    oil: e.oil,
    variety: e.variety,
    origin: e.origin,
    harvest: e.harvestKey,
    harvest_as_stated: e.harvest,
    lab: e.lab,
    on_ioc_method_2: {
      oleocanthal_plus_oleacein: estOut(e.std.compounds),
      oleocanthal: estOut(e.std.oleocanthal),
      oleacein: estOut(e.std.oleacein),
      total: estOut(e.std.total),
    },
    as_published: e.readings.map((r) => ({
      method: METHOD_NAME[r.method],
      total_mg_kg: r.total,
      oleocanthal_mg_kg: r.oleocanthal,
      oleacein_mg_kg: r.oleacein,
      oleocanthal_plus_oleacein_mg_kg: r.compounds,
      note: r.note,
    })),
    report: { status: e.report.status, url: abs(e.reportHref) },
    source_url: e.source_url,
    price: e.price,
    price_eur_per_500ml: e.price_eur_500ml,
    eur_per_100mg_oleocanthal_oleacein: e.value_per_100mg,
    availability: e.availability,
    ships_to: e.regions,
    verified: e.verified,
  };
}

export const conversionExport = () =>
  Object.fromEntries(
    (Object.keys(CONVERSION) as MethodId[]).map((m) => [METHOD_NAME[m], { oleocanthal: CONVERSION[m].oleocanthal, oleacein: CONVERSION[m].oleacein, total_printed_alone: CONVERSION[m].total, rest_of_total: CONVERSION[m].rest ?? null, confidence: { compounds: CONVERSION[m].compoundsConfidence, total: CONVERSION[m].totalConfidence } }]),
  );

/** The score's formula, for the JSON export: every constant the page states. */
export const scoreFormulaExport = () => ({
  version: SCORE_VERSION,
  date: SCORE_DATE,
  entry: "A public lab report for that oil and harvest; without one, no score.",
  weights: SCORE_WEIGHTS,
  oleocanthal_plus_oleacein: { scale: "log", zero_at_mg_kg: PAIR_SCALE.floor, full_at_mg_kg: PAIR_SCALE.cap },
  total_on_ioc_method_2: { scale: "log", zero_at_mg_kg: TOTAL_SCALE.floor, full_at_mg_kg: TOTAL_SCALE.cap },
  freshness: { scored: false, note: "Shown on each entry as published; not part of the score since version 2.0 (17 Dec 2026)" },
  proof: PROOF_POINTS,
  displayed: "round(50 + raw / 2)",
  order: "Displayed score, then total on IOC Method 2, within each harvest",
});
