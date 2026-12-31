// Lab figures for a product page, read from one certificate and its Polyphenol
// Index entry, so the page states the same numbers as the certificate and the
// Index: polyphenols on IOC Method 2, quality figures beside their EU limit.
// Serialisable: built in Astro and handed to the React product page.
import { getCertificates, qualityRows } from "./index";
import { certHrefFor } from "@/lib/certificatesContent";
import { indexHrefFor } from "@/lib/polyphenolIndexContent";
import { indexEntryFor, harvestKey } from "./standard";
import { METHOD_NAME, type Est } from "@/lib/polyphenolStandard";

export interface PdpLabTile { key: string; label: string; value: string; unit: string; avg: string; description: string }
export interface PdpLabValue { label: string; value: string; unit: string; standard: string; description: string }
export interface PdpLab {
  certId: string;
  harvest: string;
  labReportUrl: string;
  polyphenolValue: number;
  polyphenolDisplay: string;
  /** "1,094 mg/kg polyphenols on IOC Method 2" for titles and descriptions. */
  headline: string;
  labTiles: PdpLabTile[];
  labTrustValues: PdpLabValue[];
  index: { score: number; rank: number; of: number; harvest: string; href: string } | null;
  /** Structured figures for the redesigned lab panels: each figure, its reference and the lab. */
  analysis: PdpAnalysis;
}

export interface PdpCompound {
  key: string; label: string; value: number; display: string; unit: string;
  /** The reference drawn beside the figure: the supermarket average, or the EU level. */
  ref: number; refLabel: string; refShort: string; description: string;
  /** Prototype: the figure is not in yet; the cell shows a dash and the reference only. */
  pending?: boolean;
}
export interface PdpQuality { key: string; label: string; value: number; display: string; unit: string; max: number; maxDisplay: string; description: string;
  /** The line under the bar (default "EU limit for extra virgin {max}"). */ limitLabel?: string; pending?: boolean }
export interface PdpAnalysis {
  lab: string; reportDate: string; method: string; reportUrl: string; pdf: string;
  /** ISO report date, for dates in other languages. */ reportIso?: string;
  /** Replaces the band's method line (the page names the method elsewhere). */ meta?: string;
  compounds: PdpCompound[];
  quality: PdpQuality[];
}

const n0 = (v: number) => Math.round(v).toLocaleString("en-US");
// Supermarket benchmark: Da Ros et al., Molecules 2019 (25 Italian supermarket
// extra virgin blends, HPLC): ~150 total, ~45 oleocanthal, ~20 oleacein mg/kg.
// The same figures set the Index score's zero points (polyphenolScore.ts).
const AVG = { total: "avg. ~150", oleocanthal: "avg. ~45", oleacein: "avg. ~20" };
const withAvg = (avg: string, method: string) => (method ? `${avg} · ${method}` : avg);

/** `lang` picks the language of the certificate and Index links; the texts stay English (the page brings its own). */
export async function buildPdpLab(certId: string, lang = "en"): Promise<PdpLab> {
  const c = (await getCertificates()).find((x) => x.id === certId);
  if (!c) throw new Error(`No certificate ${certId}`);
  const std = await indexEntryFor(c);
  const e = std?.entry ?? null;
  const p = c.phenolics;
  const total = e?.std.total ?? null;
  // An oil outside the Index (no standard entry) keeps its certificate's
  // printed figures, as its certificate page does.
  const printed = (v: unknown) => (typeof v === "number" ? ({ value: v, measured: true } as Est) : null);
  const oc = e?.std.oleocanthal ?? (e ? null : printed(p.oleocanthal)), oa = e?.std.oleacein ?? (e ? null : printed(p.oleacein));
  const til = (x: { measured: boolean } | null) => (x && !x.measured ? "~" : "");
  const methodOf = (x: Est | null) =>
    x ? (x.measured ? "IOC Method 2" : `IOC Method 2, estimated from ${METHOD_NAME[x.from.method]}`) : "";
  const tv = total ? total.value : p.total ?? 0;
  const claim = typeof p.hydroxytyrosol_and_derivatives === "number" ? p.hydroxytyrosol_and_derivatives : null;

  const labTiles: PdpLabTile[] = [
    { key: "polyphenols", label: "Total polyphenols", value: `${til(total)}${n0(tv)}`, unit: "mg/kg", avg: withAvg(AVG.total, methodOf(total)), description: "Every phenolic compound in the oil, on the International Olive Council's standard method." },
    oc && { key: "oleocanthal", label: "Oleocanthal", value: `${til(oc)}${n0(oc.value)}`, unit: "mg/kg", avg: withAvg(AVG.oleocanthal, methodOf(oc)), description: "The compound behind the peppery catch at the back of the throat." },
    oa && { key: "oleacin", label: "Oleacein", value: `${til(oa)}${n0(oa.value)}`, unit: "mg/kg", avg: withAvg(AVG.oleacein, methodOf(oa)), description: "Oleocanthal's close relative, built on hydroxytyrosol." },
    claim !== null && { key: "claim", label: "Hydroxytyrosol and derivatives", value: n0(claim), unit: "mg/kg", avg: "EU level 250", description: "The compounds the EU health claim for olive oil counts. The EU sets the level at 250 mg/kg." },
  ].filter(Boolean) as PdpLabTile[];

  const q = qualityRows(c);
  const qv = (key: string, label: string, unit: string, description: string): PdpLabValue | null => {
    const r = q.find((x) => x.key === key);
    if (!r) return null;
    const dec = key === "k268_or_k270" || key === "delta_k" ? 3 : r.decimals;
    return { label, value: r.value.toFixed(dec), unit, standard: `EU limit ≤ ${r.max.toFixed(r.decimals)}`, description };
  };
  const labTrustValues = [
    { label: "Total polyphenols", value: `${til(total)}${n0(tv)}`, unit: "mg/kg", standard: withAvg(`${AVG.total} mg/kg`, methodOf(total)), description: "Every phenolic compound in the oil, on the International Olive Council's standard method." },
    oc && { label: "Oleocanthal", value: `${til(oc)}${n0(oc.value)}`, unit: "mg/kg", standard: withAvg(`${AVG.oleocanthal} mg/kg`, methodOf(oc)), description: "The compound behind the peppery catch at the back of the throat." },
    oa && { label: "Oleacein", value: `${til(oa)}${n0(oa.value)}`, unit: "mg/kg", standard: withAvg(`${AVG.oleacein} mg/kg`, methodOf(oa)), description: "Oleocanthal's close relative, built on hydroxytyrosol." },
    qv("free_acidity", "Acidity", "%", "Free fatty acids, as oleic acid. Rises when olives are damaged or wait before pressing."),
    qv("peroxide_value", "Peroxides", "meq O₂/kg", "The first products of oxidation in the oil."),
    qv("k268_or_k270", c.quality?.k_wavelength ?? "K268", "", "Ultraviolet absorbance from later oxidation products."),
  ].filter(Boolean) as PdpLabValue[];

  const QUALITY_TEXT: Record<string, { label: string; unit: string; description: string }> = {
    free_acidity: { label: "Free acidity", unit: "%", description: "Free fatty acids, as oleic acid. Rises when olives are damaged or wait before pressing." },
    peroxide_value: { label: "Peroxides", unit: "meq O₂/kg", description: "The first products of oxidation in the oil." },
    k232: { label: "K232", unit: "", description: "Ultraviolet absorbance from early oxidation products." },
    k268_or_k270: { label: c.quality?.k_wavelength ?? "K268", unit: "", description: "Ultraviolet absorbance from later oxidation products." },
  };
  const quality: PdpQuality[] = q.flatMap((r) => {
    const tx = QUALITY_TEXT[r.key];
    if (!tx) return [];
    const dec = r.key === "k268_or_k270" ? 3 : r.decimals;
    return [{ key: r.key, label: tx.label, value: r.value, display: r.value.toFixed(dec), unit: tx.unit, max: r.max, maxDisplay: r.max.toFixed(r.decimals), description: tx.description }];
  });
  const compounds: PdpCompound[] = [
    { key: "total", label: "Total polyphenols", value: tv, display: `${til(total)}${n0(tv)}`, unit: "mg/kg", ref: 150, refLabel: "Supermarket average ~150", refShort: "Supermarket ~150", description: "Every phenolic compound in the oil." },
    oc && { key: "oleocanthal", label: "Oleocanthal", value: oc.value, display: `${til(oc)}${n0(oc.value)}`, unit: "mg/kg", ref: 45, refLabel: "Supermarket average ~45", refShort: "Supermarket ~45", description: "The compound behind the peppery catch at the back of the throat." },
    oa && { key: "oleacein", label: "Oleacein", value: oa.value, display: `${til(oa)}${n0(oa.value)}`, unit: "mg/kg", ref: 20, refLabel: "Supermarket average ~20", refShort: "Supermarket ~20", description: "Oleocanthal's close relative, built on hydroxytyrosol." },
    claim !== null && { key: "hydroxytyrosol", label: "Hydroxytyrosol and derivatives", value: claim, display: n0(claim), unit: "mg/kg", ref: 250, refLabel: "EU health claim level 250", refShort: "EU level 250", description: "The compounds the EU health claim for olive oil counts." },
  ].filter(Boolean) as PdpCompound[];
  const cert = c.certificate;
  const rd = cert.report_date ? new Date(cert.report_date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
  const analysis: PdpAnalysis = {
    lab: `${cert.lab_name.replace(/ S\.r\.l\.$/, "")}, ${cert.lab_city}`,
    reportDate: rd,
    reportIso: cert.report_date ?? undefined,
    // No Index figure: the certificate's own method (e.g. Folin-Ciocalteu).
    method: total ? (total.measured ? "IOC Method 2" : "IOC Method 2, estimated") : c.method.name,
    reportUrl: certHrefFor(lang, c.id),
    pdf: cert.pdf,
    compounds,
    quality,
  };

  return {
    analysis,
    certId: c.id,
    harvest: harvestKey(c.harvest),
    labReportUrl: certHrefFor(lang, c.id),
    polyphenolValue: Math.round(tv),
    polyphenolDisplay: `${til(total)}${n0(tv)} mg/kg`,
    headline: `${til(total)}${n0(tv)} mg/kg polyphenols on IOC Method 2`,
    labTiles,
    labTrustValues,
    index: e?.score && e.rank && std ? { score: e.score.display, rank: e.rank, of: std.of, harvest: e.harvestKey ?? harvestKey(c.harvest), href: indexHrefFor(lang) } : null,
  };
}
