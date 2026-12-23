// The lab figures as a sheet of paper: a cream card with the report's header
// (harvest, method, lab, date) and the figures as cells ruled by hairlines,
// the way a lab report prints them. Each polyphenol cell compares the oil with
// its reference (supermarket average or EU level) on one linear scale; each
// quality cell shows the figure against the EU limit for extra virgin.
// Colours come from the oil's palette (pagePalette), so every variety's sheet
// carries its own ink and field.
import type { PdpLab, PdpCompound, PdpQuality } from "@/lib/certificates/pdpLab";
import type { PagePalette } from "@/lib/oilColours";
import { alpha } from "@/lib/theme";
import type { SheetStrings } from "@/lib/pdpSheetI18n";

const GROTESK = "Space Grotesk, sans-serif";

/** Optional colour accents: the band in the oil's print colour, the oil's bars in it too, the cells a light tint of it. */
export interface SheetTone { band: string; bandText: string; bar: string }
const DISPLAY = "UDC Working Man Sans, sans-serif";

/** The field darkened a step toward the ink: the reference bar on cream. */
const refColour = (p: PagePalette) => {
  const h = (x: string) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
  const a = h(p.field), b = h(p.ink);
  return `rgb(${a.map((v, i) => Math.round(v * 0.8 + b[i] * 0.2)).join(",")})`;
};

export function Figure({ value, unit, p, size }: { value: string; unit: string; p: PagePalette; size: "md" | "lg" }) {
  return (
    <p style={{ fontFamily: DISPLAY, color: p.ink, fontSize: size === "lg" ? "clamp(2.2rem, 2.8vw, 2.9rem)" : "clamp(1.9rem, 2.3vw, 2.4rem)", lineHeight: 1 }}>
      {value}
      {unit && <span style={{ fontFamily: GROTESK, fontSize: "0.85rem", color: alpha(p.ink, "cc"), marginLeft: 6 }}>{unit}</span>}
    </p>
  );
}

export function CompoundCell({ c, p, size, refBar, bar }: { c: PdpCompound; p: PagePalette; size: "md" | "lg"; refBar: string; bar?: string }) {
  const scale = Math.max(c.value, c.ref);
  return (
    <div className="p-5 md:p-6">
      <p style={{ fontFamily: GROTESK, fontSize: "0.95rem", color: alpha(p.ink, "cc") }}>{c.label}</p>
      <div className="mt-2"><Figure value={c.display} unit={c.pending ? "" : c.unit} p={p} size={size} /></div>
      <div className="mt-4 space-y-1.5" aria-hidden="true">
        <div style={{ width: `${(c.value / scale) * 100}%`, height: 6, borderRadius: 3, background: c.pending ? "transparent" : bar ?? p.ink }} />
        <div style={{ width: `${(c.ref / scale) * 100}%`, minWidth: 4, height: 6, borderRadius: 3, background: refBar }} />
      </div>
      <p className="mt-2" style={{ fontFamily: GROTESK, fontSize: "0.85rem", color: alpha(p.ink, "cc") }}>{c.refLabel}</p>
      <p className="mt-3" style={{ fontFamily: GROTESK, fontSize: "0.95rem", color: alpha(p.ink, "d9"), lineHeight: 1.45 }}>{c.description}</p>
    </div>
  );
}

function QualityCell({ q, p, size, refBar, bar }: { q: PdpQuality; p: PagePalette; size: "md" | "lg"; refBar: string; bar?: string }) {
  return (
    <div className="p-5 md:p-6">
      <p style={{ fontFamily: GROTESK, fontSize: "0.95rem", color: alpha(p.ink, "cc") }}>{q.label}</p>
      <div className="mt-2"><Figure value={q.display} unit={q.pending ? "" : q.unit} p={p} size={size} /></div>
      <div className="mt-4 relative" aria-hidden="true" style={{ height: 6, borderRadius: 3, background: refBar }}>
        <div style={{ width: q.pending ? 0 : `${Math.min(100, (q.value / q.max) * 100)}%`, height: "100%", borderRadius: 3, background: bar ?? p.ink }} />
      </div>
      <p className="mt-2" style={{ fontFamily: GROTESK, fontSize: "0.85rem", color: alpha(p.ink, "cc") }}>{q.limitLabel ?? `EU limit for extra virgin ${q.maxDisplay}`}</p>
      <p className="mt-3" style={{ fontFamily: GROTESK, fontSize: "0.95rem", color: alpha(p.ink, "d9"), lineHeight: 1.45 }}>{q.description}</p>
    </div>
  );
}

/** Cells in a ruled grid: hairlines between cells, none on the outer edge. */
function Ruled({ children, cols, p }: { children: React.ReactNode[]; cols: 2 | 4; p: PagePalette }) {
  const line = `1px solid ${alpha(p.ink, "1f")}`;
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : ""}`}>
      {children.map((child, i) => (
        <div
          key={i}
          className={`pdp-sheet-cell${cols === 4 ? " pdp-sheet-cell-4" : ""}`}
          style={{ borderTop: line, ["--rule" as string]: line }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}

const SHEET_CSS = `
.pdp-sheet-cell:nth-child(2n){border-left:var(--rule)}
@media (max-width:639px){.pdp-sheet-cell:nth-child(2n){border-left:0}}
@media (min-width:1024px){.pdp-sheet-cell-4:nth-child(n){border-left:var(--rule)}.pdp-sheet-cell-4:nth-child(4n+1){border-left:0}}
`;

/** A slim band naming a group of figures, with optional meta on the right. */
function Band({ title, meta, p, first, tone }: { title: string; meta?: string; p: PagePalette; first?: boolean; tone?: SheetTone }) {
  return (
    <div className="px-5 md:px-6 py-2.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5" style={tone ? { background: tone.band, color: tone.bandText } : { background: alpha(p.field, "59"), borderTop: first ? undefined : `1px solid ${alpha(p.ink, "1f")}` }}>
      <p style={{ fontFamily: DISPLAY, fontSize: "1rem" }}>{title}</p>
      {meta && <p className={tone ? undefined : "lab-band-meta"} style={{ fontFamily: GROTESK, fontSize: "0.8rem", color: tone ? tone.bandText : alpha(p.ink, "cc") }}>{meta}</p>}
    </div>
  );
}

export function LabSheet({ lab, p, quality = false, size = "md", bg, strings, tone }: { lab: PdpLab; p: PagePalette; quality?: boolean; size?: "md" | "lg"; bg?: string; strings?: SheetStrings; tone?: SheetTone }) {
  const a = lab.analysis;
  // On cream the reference bar is the field a step darker; on the field it is the ink, faded.
  const refBar = bg ? alpha(p.ink, "40") : refColour(p);
  const cols = size === "lg" ? 4 : 2;
  // The short sheet in the product hero: when the polyphenol cells leave the
  // grid short (fewer than four), free acidity takes the next cell, as the
  // page's original four values had it.
  const heroAcidity = !quality && a.compounds.length < 4 ? a.quality.find((q) => q.key === "free_acidity" || q.key === "acidity") : undefined;
  // Method once for the whole sheet; the lab by its short name, the month of the report.
  const meta = a.meta ?? [a.method, a.lab.split(",")[0].replace(/\s*\(.*?\)/g, "").replace(/\s+S\.L\.U\.$|\s+S\.r\.l\.$/i, ""), a.reportDate.replace(/^\d+\s+/, "")].filter(Boolean).join(" · ");
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: tone ? `color-mix(in srgb, ${tone.band} 9%, ${bg ?? p.cream})` : bg ?? p.cream, color: p.ink }}>
      <style dangerouslySetInnerHTML={{ __html: SHEET_CSS }} />
      <Band title={heroAcidity ? strings?.labValues ?? "Lab values" : strings?.polyphenols ?? "Polyphenols"} meta={meta} p={p} first tone={tone} />
      <Ruled cols={cols} p={p}>{[
        ...a.compounds.map((c) => <CompoundCell key={c.key} c={c} p={p} size={size} refBar={refBar} bar={tone?.bar} />),
        ...(heroAcidity ? [<QualityCell key="acidity" q={heroAcidity} p={p} size={size} refBar={refBar} bar={tone?.bar} />] : []),
      ]}</Ruled>
      {quality && a.quality.length > 0 && (
        <>
          <Band title={strings?.freshness ?? "Freshness and quality"} p={p} tone={tone} />
          <Ruled cols={cols} p={p}>{a.quality.map((q) => <QualityCell key={q.key} q={q} p={p} size={size} refBar={refBar} bar={tone?.bar} />)}</Ruled>
        </>
      )}
    </div>
  );
}
