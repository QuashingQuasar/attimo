// The product page's lab figures in the Polyphenol Index's visual language:
// a dark panel, lime figures, and each figure drawn against its reference
// (the supermarket average, or the EU level). The method is stated once, in
// the panel's foot, so no figure carries it.
import type { PdpLab, PdpCompound } from "@/lib/certificates/pdpLab";

export const IX = {
  ink: "#0E1C15",
  ink2: "#152D20",
  lime: "#CDDB2D",
  cream: "#FFFAEA",
  muted: "#9BAA95",
  olive: "#1B4229",
} as const;

const GROTESK = "Space Grotesk, sans-serif";
const DISPLAY = "UDC Working Man Sans, sans-serif";

// Every bar shares one log scale, 10 to 2,000 mg/kg, as the Index scores
// polyphenols: each doubling moves a bar the same distance, so a 20 mg/kg
// average and a 1,094 mg/kg total both read.
export const LOG_MIN = 10, LOG_MAX = 2000;
export const logPos = (v: number) => Math.max(0, Math.min(100, (Math.log(v / LOG_MIN) / Math.log(LOG_MAX / LOG_MIN)) * 100));

/** One figure as a bar, with a tick at its reference. */
export function CompoundBar({ c, compact = false }: { c: PdpCompound; compact?: boolean }) {
  const fill = logPos(c.value);
  const tick = logPos(c.ref);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span style={{ fontFamily: GROTESK, color: IX.cream, fontSize: compact ? "0.95rem" : "1.05rem" }}>{c.label}</span>
        <span className="whitespace-nowrap" style={{ fontFamily: DISPLAY, color: IX.lime, fontSize: compact ? "1.6rem" : "2rem", lineHeight: 1 }}>
          {c.display}
          <span style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.8rem", marginLeft: 6 }}>{c.unit}</span>
        </span>
      </div>
      <div className="relative mt-2" style={{ height: 8, borderRadius: 4, background: "rgba(255,250,234,.10)" }}>
        <div style={{ width: `${fill}%`, height: "100%", borderRadius: 4, background: IX.lime }} />
        <div aria-hidden="true" className="absolute" style={{ left: `${tick}%`, top: -4, bottom: -4, width: 2, background: IX.cream }} />
      </div>
      <div className="relative mt-1.5" style={{ height: "1.1rem" }}>
        <span
          className="absolute whitespace-nowrap"
          style={{ left: `${tick}%`, transform: tick > 55 ? "translateX(-100%)" : "translateX(-1px)", fontFamily: GROTESK, color: IX.muted, fontSize: "0.78rem" }}
        >
          {c.refLabel}
        </span>
      </div>
    </div>
  );
}

export function LabPanel({ lab }: { lab: PdpLab }) {
  const a = lab.analysis;
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: IX.ink, color: IX.cream }}>
      <div className="px-5 pt-5 pb-1 md:px-6 md:pt-6 flex items-baseline justify-between gap-4">
        <p style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.85rem" }}>Lab report, {lab.harvest} harvest</p>
        <a href={a.reportUrl} className="underline underline-offset-4 whitespace-nowrap" style={{ fontFamily: GROTESK, color: IX.cream, fontSize: "0.85rem", textDecorationColor: "rgba(255,250,234,.35)" }}>
          Full report
        </a>
      </div>
      <div className="px-5 md:px-6 pt-3 pb-5 space-y-4">
        {a.compounds.map((c) => <CompoundBar key={c.key} c={c} compact />)}
      </div>
      <div className="px-5 md:px-6 py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2" style={{ background: IX.ink2, borderTop: "1px solid rgba(255,250,234,.08)" }}>
        <span style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.8rem" }}>
          {a.method} · {a.lab} · {a.reportDate}
        </span>
        {lab.index && (
          <a href={lab.index.href} className="inline-flex items-baseline gap-2 rounded-full px-3 py-1" style={{ background: IX.lime, color: IX.ink, fontFamily: GROTESK, fontSize: "0.8rem" }}>
            <span>Polyphenol Index</span>
            <span style={{ fontFamily: DISPLAY, fontSize: "1rem" }}>{lab.index.score}</span>
            <span>· rank {lab.index.rank} of {lab.index.of}</span>
          </a>
        )}
      </div>
    </div>
  );
}
