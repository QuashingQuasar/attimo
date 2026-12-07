// Lab figures for a product page, read from one certificate and its Polyphenol
// Index entry, so the page states the same numbers as the certificate and the
// Index: polyphenols on IOC Method 2, quality figures beside their EU limit.
// Serialisable: built in Astro and handed to the React product page.
import { getCertificates, certificatePath, qualityRows } from "./index";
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
}

const n0 = (v: number) => Math.round(v).toLocaleString("en-US");
// Supermarket benchmark: Da Ros et al., Molecules 2019 (25 Italian supermarket
// extra virgin blends, HPLC): ~150 total, ~45 oleocanthal, ~20 oleacein mg/kg.
// The same figures set the Index score's zero points (polyphenolScore.ts).
const AVG = { total: "avg. ~150", oleocanthal: "avg. ~45", oleacein: "avg. ~20" };
const withAvg = (avg: string, method: string) => (method ? `${avg} · ${method}` : avg);

export async function buildPdpLab(certId: string): Promise<PdpLab> {
  const c = (await getCertificates()).find((x) => x.id === certId);
  if (!c) throw new Error(`No certificate ${certId}`);
  const std = await indexEntryFor(c);
  const e = std?.entry ?? null;
  const p = c.phenolics;
  const total = e?.std.total ?? null;
  const oc = e?.std.oleocanthal ?? null, oa = e?.std.oleacein ?? null;
  const til = (x: { measured: boolean } | null) => (x && !x.measured ? "~" : "");
  const methodOf = (x: Est | null) =>
    x ? (x.measured ? "IOC Method 2" : `IOC Method 2, estimated from ${METHOD_NAME[x.from.method]}`) : "";
  const tv = total ? total.value : p.total ?? 0;
  const claim = typeof p.hydroxytyrosol_and_derivatives === "number" ? p.hydroxytyrosol_and_derivatives : null;

  const labTiles: PdpLabTile[] = [
    { key: "polyphenols", label: "Total polyphenols", value: `${til(total)}${n0(tv)}`, unit: "mg/kg", avg: withAvg(AVG.total, methodOf(total)), description: "Every phenolic compound in the oil, on the International Olive Council's standard method." },
    oc && { key: "oleocanthal", label: "Oleocanthal", value: `${til(oc)}${n0(oc.value)}`, unit: "mg/kg", avg: withAvg(AVG.oleocanthal, methodOf(oc)), description: "The compound behind the peppery catch at the back of the throat." },
    oa && { key: "oleacin", label: "Oleacein", value: `${til(oa)}${n0(oa.value)}`, unit: "mg/kg", avg: withAvg(AVG.oleacein, methodOf(oa)), description: "Oleocanthal's close relative, built on hydroxytyrosol." },
    claim !== null && { key: "claim", label: "Health-claim polyphenols", value: n0(claim), unit: "mg/kg", avg: "EU claim sets 250", description: "Hydroxytyrosol and its derivatives, the fraction the EU olive oil health claim counts." },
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

  return {
    certId: c.id,
    harvest: harvestKey(c.harvest),
    labReportUrl: certificatePath(c.id),
    polyphenolValue: Math.round(tv),
    polyphenolDisplay: `${til(total)}${n0(tv)} mg/kg`,
    headline: `${til(total)}${n0(tv)} mg/kg polyphenols on IOC Method 2`,
    labTiles,
    labTrustValues,
    index: e?.score && e.rank && std ? { score: e.score.display, rank: e.rank, of: std.of, harvest: e.harvestKey ?? harvestKey(c.harvest), href: "/polyphenol-index" } : null,
  };
}
