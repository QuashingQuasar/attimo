// The product page's lab figures as tiles, coloured from the oil's own
// palette (src/lib/oilColours.ts pagePalette). Each polyphenol tile draws the
// figure and its reference (the supermarket average, or the EU level) as two
// bars on one linear scale. The method is stated once, above the tiles.
import type { PdpLab, PdpCompound, PdpQuality } from "@/lib/certificates/pdpLab";
import type { PagePalette } from "@/lib/oilColours";

const GROTESK = "Space Grotesk, sans-serif";
const DISPLAY = "UDC Working Man Sans, sans-serif";

/** Colours of a tile: on a light surface, or on the label's ink (dark). */
const tone = (p: PagePalette, dark: boolean) => dark
  ? { text: p.cream, figure: p.accent, bar: p.accent, refBar: `${p.cream}55`, ref: `${p.cream}b3`, refOpacity: 1 }
  : { text: p.ink, figure: p.ink, bar: p.ink, refBar: p.compInk, ref: p.compInk, refOpacity: 0.55 };

export function CompoundTile({ c, p, bg, dark = false }: { c: PdpCompound; p: PagePalette; bg: string; dark?: boolean }) {
  const k = tone(p, dark);
  const scale = Math.max(c.value, c.ref);
  const ours = (c.value / scale) * 100;
  const ref = (c.ref / scale) * 100;
  return (
    <div className="rounded-xl p-4 md:p-5 flex flex-col" style={{ background: bg, color: k.text }}>
      <p style={{ fontFamily: GROTESK, fontSize: "0.95rem", opacity: 0.75 }}>{c.label}</p>
      <p className="mt-1" style={{ fontFamily: DISPLAY, fontSize: "clamp(1.9rem, 2.4vw, 2.5rem)", lineHeight: 1.05, color: k.figure }}>
        {c.display}
        <span style={{ fontFamily: GROTESK, fontSize: "0.85rem", opacity: 0.7, marginLeft: 6, color: k.text }}>{c.unit}</span>
      </p>
      <div className="mt-3 space-y-1.5" aria-hidden="true">
        <div style={{ width: `${ours}%`, height: 8, borderRadius: 4, background: k.bar }} />
        <div className="flex items-center gap-2">
          <div style={{ width: `${ref}%`, minWidth: 4, height: 8, borderRadius: 4, background: k.refBar, opacity: k.refOpacity }} />
        </div>
      </div>
      <p className="mt-1.5" style={{ fontFamily: GROTESK, fontSize: "0.85rem", color: k.ref }}>{c.refLabel}</p>
      <p className="mt-2" style={{ fontFamily: GROTESK, fontSize: "0.95rem", opacity: 0.8 }}>{c.description}</p>
    </div>
  );
}

export function QualityTile({ q, p, bg }: { q: PdpQuality; p: PagePalette; bg: string }) {
  const pct = Math.min(100, (q.value / q.max) * 100);
  return (
    <div className="rounded-xl p-4 md:p-5 flex flex-col" style={{ background: bg, color: p.ink }}>
      <p style={{ fontFamily: GROTESK, fontSize: "0.95rem", opacity: 0.75 }}>{q.label}</p>
      <p className="mt-1" style={{ fontFamily: DISPLAY, fontSize: "clamp(1.9rem, 2.4vw, 2.5rem)", lineHeight: 1.05 }}>
        {q.display}
        {q.unit && <span style={{ fontFamily: GROTESK, fontSize: "0.85rem", opacity: 0.7, marginLeft: 6 }}>{q.unit}</span>}
      </p>
      <div className="mt-3 relative" aria-hidden="true" style={{ height: 8, borderRadius: 4, background: `${p.ink}1f` }}>
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 4, background: p.ink }} />
      </div>
      <p className="mt-1.5" style={{ fontFamily: GROTESK, fontSize: "0.85rem", color: p.compInk }}>EU limit for extra virgin {q.maxDisplay}</p>
      <p className="mt-2" style={{ fontFamily: GROTESK, fontSize: "0.95rem", opacity: 0.8 }}>{q.description}</p>
    </div>
  );
}

/** The method line, stated once for every polyphenol figure. */
export function MethodLine({ lab, p, dark = false }: { lab: PdpLab; p: PagePalette; dark?: boolean }) {
  const a = lab.analysis;
  return (
    <p style={{ fontFamily: GROTESK, fontSize: "0.9rem", color: dark ? p.cream : p.ink, opacity: 0.75 }}>
      Polyphenols on {a.method} · {a.lab} · {a.reportDate}
    </p>
  );
}

/** Hero tiles: the four polyphenol figures. */
export function LabPanel({ lab, p, dark = false, tileBg }: { lab: PdpLab; p: PagePalette; dark?: boolean; tileBg?: string }) {
  return (
    <div className="space-y-3">
      <MethodLine lab={lab} p={p} dark={dark} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {lab.analysis.compounds.map((c) => <CompoundTile key={c.key} c={c} p={p} bg={tileBg ?? (dark ? `${p.cream}10` : p.tint)} dark={dark && !tileBg} />)}
      </div>
    </div>
  );
}
