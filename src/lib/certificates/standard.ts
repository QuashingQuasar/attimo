// The Polyphenol Index's reading of a certificate: the same oil on the Index's
// standard (IOC Method 2), every reading per method, and the Index score. The
// certificate pages take their headline figures from here, so a certificate
// and the Index never state two different numbers for one oil.
import { getStandardIndex, METHOD_NAME, type Est, type MethodId, type StdEntry } from "@/lib/polyphenolStandard";
import type { Certificate } from "./index";

/** "26/27" → "2026/27", the harvest key the Index uses. */
export const harvestKey = (h: string) => (/^\d{2}\/\d{2}$/.test(h) ? `20${h}` : h);

export interface IndexReading { entry: StdEntry; of: number }

/** The Index entry for a certificate: fed from it directly, or ATTIMO's own entry for the same oil and harvest. */
export async function indexEntryFor(c: Certificate): Promise<IndexReading | null> {
  const { all, harvests } = await getStandardIndex();
  const entry =
    all.find((e) => e.attimo_certificate === c.id) ??
    all.find((e) => e.mine && e.harvestKey === harvestKey(c.harvest) && (e.variety ?? e.oil).toLowerCase() === c.oil);
  if (!entry) return null;
  const of = harvests.find((h) => h.key === entry.harvestKey)?.ranked.length ?? 0;
  return { entry, of };
}

/** One cell of the readings table: a figure, and whether it was converted onto Method 2. */
export interface Fig { v: number; est: boolean; low: number | null; high: number | null }
export interface Cell { oleocanthal: Fig | null; oleacein: Fig | null; pair: Fig | null; total: Fig | null }
export interface MethodRow { method: MethodId | "std"; label: string; note: string | null; cells: Record<string, Cell | null> }

const fromEst = (e: Est | null): Fig | null => (e ? { v: e.value, est: !e.measured, low: e.measured ? null : e.low, high: e.measured ? null : e.high } : null);
const printed = (v: number | null): Fig | null => (v === null ? null : { v, est: false, low: null, high: null });

/**
 * Every reading of one oil across its harvests: first the Index's standard
 * (IOC Method 2, measured or estimated), then each method a lab printed, as
 * printed. A harvest tested on Method 2 shows its figures once, in the first row.
 */
export function readingsByMethod(perHarvest: { harvest: string; entry: StdEntry | null }[]): MethodRow[] {
  const cols = perHarvest.map((p) => p.harvest);
  const std: MethodRow = {
    method: "std",
    label: METHOD_NAME["IOC-2"],
    note: null,
    cells: Object.fromEntries(perHarvest.map(({ harvest, entry }) => [harvest, entry ? {
      oleocanthal: fromEst(entry.std.oleocanthal),
      oleacein: fromEst(entry.std.oleacein),
      pair: fromEst(entry.std.compounds),
      total: fromEst(entry.std.total),
    } : null])),
  };
  const rows = new Map<string, MethodRow>();
  for (const { harvest, entry } of perHarvest) {
    for (const r of entry?.readings ?? []) {
      if (r.method === "IOC-2") continue;
      const key = `${r.method}|${r.method === "Internal" ? r.note ?? "" : ""}`;
      if (!rows.has(key)) rows.set(key, { method: r.method, label: r.method === "Internal" && r.note ? r.note : METHOD_NAME[r.method], note: null, cells: Object.fromEntries(cols.map((h) => [h, null])) });
      rows.get(key)!.cells[harvest] = { oleocanthal: printed(r.oleocanthal), oleacein: printed(r.oleacein), pair: printed(r.compounds), total: printed(r.total) };
    }
  }
  return [std, ...rows.values()];
}
