// Oils in the Polyphenol Index made from a variety, with the Index's own
// figures (every total on IOC Method 2, converted where the lab used another
// method) and the figure as the lab printed it. Read-only use of the Index
// data: nothing here changes how the Index ranks or shows an oil.
import { getStandardIndex, METHOD_NAME, type StdEntry } from "@/lib/polyphenolStandard";
import { INDEX_SLUGS } from "@/lib/polyphenolIndexContent";
import type { Variety } from "./data";
import { getIndexCutouts } from "@/lib/indexCutouts";
import { bottleField } from "@/lib/indexBottleFields";

export interface VarietyIndexOil {
  id: string;
  brand: string;
  oil: string;
  variety: string | null;
  origin: string;
  country: string;
  image: string | null;
  mine: boolean;
  /** "2026/27", or null when the producer states no harvest. */
  harvest: string | null;
  /** Total polyphenols on IOC Method 2: measured, or estimated (with its band). */
  total: { value: number; low: number; high: number; measured: boolean } | null;
  /** The total as printed, with its method name. */
  printedTotal: number | null;
  printedMethod: string;
  lab: string | null;
  /** Oleocanthal + oleacein as the Index card shows it. */
  compounds: number | null;
  compoundsMeasured: boolean;
  score: number | null;
  rank: number | null;
  rankedInHarvest: number;
  reportPublic: boolean;
  reportHref: string;
  sourceUrl: string;
  /** The oil's own address on the English Index board. */
  indexPath: string;
  blend: boolean;
  /** Cut-out bottle photo and the label-colour field behind it, as on the Index cards. */
  cutout: string | null;
  field: string;
  oleocanthal: { value: number; measured: boolean } | null;
  oleacein: { value: number; measured: boolean } | null;
}

const harvestSlug = (h: string | null) => (h ? h.replace("/", "-") : "not-stated");

export async function getVarietyIndexOils(v: Variety): Promise<VarietyIndexOil[]> {
  const { harvests, all } = await getStandardIndex();
  // Newest harvest of each oil: skip an entry a newer one replaces.
  const replaced = new Set(all.map((e) => e.supersedes).filter(Boolean) as string[]);
  const names = new Set(v.indexNames.map((n) => n.toLowerCase()));
  const own = all.filter((e) => !replaced.has(e.id) && ((e.variety && names.has(e.variety.toLowerCase())) || v.indexBlends.includes(e.id)));
  const cut = getIndexCutouts();
  const est = (x: StdEntry["std"]["oleocanthal"]) => (x ? { value: x.value, measured: x.measured } : null);
  const toOil = (e: StdEntry): VarietyIndexOil => {
    const slug = e.supersedes ?? e.id;
    const t = e.std.total;
    const printed = e.std.total?.from ?? e.readings.find((r) => r.total !== null) ?? null;
    const pairFrom = e.std.compounds?.from ?? null;
    return {
      id: e.id,
      brand: e.brand,
      oil: e.oil,
      variety: e.variety,
      origin: e.origin,
      country: e.country,
      image: e.image ?? null,
      mine: e.mine,
      harvest: e.harvestKey,
      total: t ? { value: t.value, low: t.low, high: t.high, measured: t.measured } : null,
      printedTotal: printed?.total ?? e.total ?? null,
      printedMethod: printed ? METHOD_NAME[printed.method] : e.method,
      lab: e.lab,
      compounds: e.pairShown,
      compoundsMeasured: !!pairFrom && (e.std.compounds?.measured || pairFrom.method === "NMR" || pairFrom.method === "LC-MS/MS"),
      score: e.score ? e.score.display : null,
      rank: e.rank,
      rankedInHarvest: harvests.find((h) => h.key === e.harvestKey)?.ranked.length ?? 0,
      reportPublic: e.report.status === "viewable",
      reportHref: e.reportHref,
      sourceUrl: e.source_url,
      indexPath: `${INDEX_SLUGS.en}/${harvestSlug(e.harvestKey)}/${e.supersedes ?? e.id}`,
      blend: v.indexBlends.includes(e.id),
      cutout: cut[e.id] ?? cut[slug] ?? null,
      field: bottleField(e.id, slug),
      oleocanthal: est(e.std.oleocanthal),
      oleacein: est(e.std.oleacein),
    };
  };
  return own
    .map(toOil)
    .sort((a, b) => Number(a.blend) - Number(b.blend) || (b.total?.value ?? -1) - (a.total?.value ?? -1));
}

/** How many single-variety Index oils each variety has (for the hub table). */
export async function countIndexOils(vs: Variety[]): Promise<Record<string, number>> {
  const out: Record<string, number> = {};
  for (const v of vs) out[v.slug] = (await getVarietyIndexOils(v)).filter((o) => !o.blend).length;
  return out;
}

/** The oil's Index page in the page's language (each localised Index has the same oil paths). */
export const indexPathFor = (lang: keyof typeof INDEX_SLUGS, path: string) => path.replace(INDEX_SLUGS.en, INDEX_SLUGS[lang]);
