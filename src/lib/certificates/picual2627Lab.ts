// Picual 26/27 lab figures for the prototype product pages, as the lab printed
// them: Laboratorio Tello report 61211161526 / M1/I (11 Dec 2026), biophenols
// by HPLC per COI/T.20/Doc.29 expressed as tyrosol, i.e. IOC Method 1. ATTIMO's
// own pages quote the measured figures and name the method; only the Polyphenol
// Index converts onto IOC Method 2. Freshness figures (acidity, peroxides, K)
// were requested from the lab on 11 Dec and are not in yet. Links and the Index
// rank come from the 26/27 certificate record picual-2627-hplc-2026-12.
import { buildPdpLab, type PdpLab } from "@/lib/certificates/pdpLab";

const METHOD = "IOC Method 1";
const FIG = { total: 389, oleocanthal: 38.8, oleacein: 80.7 };
// Whole numbers on the page, as for every other oil (38.8 shows as 39).
const fmt = (v: number) => String(Math.round(v));

export async function picual2627Lab(): Promise<PdpLab> {
  // The 26/27 certificate record gives the shape, the links and the Index rank.
  const base = await buildPdpLab("picual-2627-hplc-2026-12");
  const avg = (a: string) => `${a} · ${METHOD}`;
  return {
    ...base,
    harvest: "26/27",
    polyphenolValue: FIG.total,
    polyphenolDisplay: `${fmt(FIG.total)} mg/kg`,
    headline: `${fmt(FIG.total)} mg/kg polyphenols on ${METHOD}`,
    labTiles: [
      { key: "polyphenols", label: "Total polyphenols", value: fmt(FIG.total), unit: "mg/kg", avg: avg("avg. ~150"), description: "Every phenolic compound in the oil, measured by HPLC." },
      { key: "oleocanthal", label: "Oleocanthal", value: fmt(FIG.oleocanthal), unit: "mg/kg", avg: avg("avg. ~45"), description: "The compound behind the peppery catch at the back of the throat." },
      { key: "oleacin", label: "Oleacein", value: fmt(FIG.oleacein), unit: "mg/kg", avg: avg("avg. ~20"), description: "Oleocanthal's close relative, built on hydroxytyrosol." },
    ],
    labTrustValues: [
      { label: "Total polyphenols", value: fmt(FIG.total), unit: "mg/kg", standard: avg("avg. ~150 mg/kg"), description: "Every phenolic compound in the oil, measured by HPLC." },
      { label: "Oleocanthal", value: fmt(FIG.oleocanthal), unit: "mg/kg", standard: avg("avg. ~45 mg/kg"), description: "The compound behind the peppery catch at the back of the throat." },
      { label: "Oleacein", value: fmt(FIG.oleacein), unit: "mg/kg", standard: avg("avg. ~20 mg/kg"), description: "Oleocanthal's close relative, built on hydroxytyrosol." },
    ],
    analysis: {
      ...base.analysis,
      lab: "Laboratorio Tello, Jaén",
      reportDate: "11 December 2026",
      reportIso: "2026-12-11",
      method: METHOD,
      compounds: [
        { key: "total", label: "Total polyphenols", value: FIG.total, display: fmt(FIG.total), unit: "mg/kg", ref: 150, refLabel: "Supermarket average ~150", refShort: "Supermarket ~150", description: "Every phenolic compound in the oil." },
        { key: "oleocanthal", label: "Oleocanthal", value: FIG.oleocanthal, display: fmt(FIG.oleocanthal), unit: "mg/kg", ref: 45, refLabel: "Supermarket average ~45", refShort: "Supermarket ~45", description: "The compound behind the peppery catch at the back of the throat." },
        { key: "oleacein", label: "Oleacein", value: FIG.oleacein, display: fmt(FIG.oleacein), unit: "mg/kg", ref: 20, refLabel: "Supermarket average ~20", refShort: "Supermarket ~20", description: "Oleocanthal's close relative, built on hydroxytyrosol." },
      ],
      quality: [],
    },
  };
}
