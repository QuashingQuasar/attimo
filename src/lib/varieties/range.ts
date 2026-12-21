// How a sourced polyphenol figure reads: a range when the source gives one,
// otherwise its average. One function, so the hub and the variety pages agree.
import type { PolyRange } from "./data";
import type { VarietyContent } from "./types";
import { fill } from "./inline";

export function rangeText(r: PolyRange, c: VarietyContent, num: (x: number) => string) {
  const hasRange = r.low !== undefined && r.high !== undefined;
  const big = hasRange ? `${num(r.low!)}–${num(r.high!)}` : num(r.mean!);
  const unit = hasRange ? "mg/kg" : c.page.sheet.averageUnit;
  const vars = { mean: r.mean !== undefined ? num(r.mean) : "", high: r.high !== undefined ? num(r.high) : "", method: c.methods[r.method], basis: c.basis[r.basis] ?? "" };
  const tpl = hasRange ? (r.mean !== undefined ? c.page.sheet.rangeLine : c.page.sheet.rangeLineNoMean) : r.high !== undefined ? c.page.sheet.meanLineMax : c.page.sheet.meanLine;
  /** Sort key: the average, else the middle of the range. */
  const key = r.mean ?? (r.low! + r.high!) / 2;
  const short = hasRange ? (r.mean !== undefined ? fill(c.hub.table.average, { mean: num(r.mean) }) : "") : r.high !== undefined ? fill(c.hub.table.upTo, { high: num(r.high) }) : "";
  return { big, unit, line: fill(tpl, vars), key, short, hasRange };
}
