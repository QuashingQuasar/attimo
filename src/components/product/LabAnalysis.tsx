// The lab section of the product page in the Index's visual language: the
// polyphenols drawn against the supermarket average, the quality figures
// against the EU limits for extra virgin, then who tested it and how.
import type { PdpLab, PdpQuality } from "@/lib/certificates/pdpLab";
import { CompoundBar, IX, logPos } from "./LabPanel";

const GROTESK = "Space Grotesk, sans-serif";
const DISPLAY = "UDC Working Man Sans, sans-serif";

function QualityMeter({ q }: { q: PdpQuality }) {
  const pct = Math.min(100, (q.value / q.max) * 100);
  return (
    <div className="py-4" style={{ borderTop: "1px solid rgba(255,250,234,.08)" }}>
      <div className="flex items-baseline justify-between gap-3">
        <span style={{ fontFamily: GROTESK, color: IX.cream, fontSize: "1.05rem" }}>{q.label}</span>
        <span className="whitespace-nowrap" style={{ fontFamily: DISPLAY, color: IX.cream, fontSize: "1.6rem", lineHeight: 1 }}>
          {q.display}
          {q.unit && <span style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.8rem", marginLeft: 6 }}>{q.unit}</span>}
        </span>
      </div>
      <div className="relative mt-2" style={{ height: 6, borderRadius: 3, background: "rgba(255,250,234,.10)" }}>
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 3, background: IX.muted }} />
      </div>
      <div className="flex justify-between gap-3 mt-1.5" style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.78rem" }}>
        <span>{q.description}</span>
        <span className="whitespace-nowrap">EU limit {q.maxDisplay}</span>
      </div>
    </div>
  );
}

export function LabAnalysis({ lab, heading, subheading }: { lab: PdpLab; heading: string; subheading: string }) {
  const a = lab.analysis;
  return (
    <section className="py-16 md:py-24" style={{ background: IX.ink, color: IX.cream }}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <p style={{ fontFamily: GROTESK, color: IX.lime, fontSize: "0.95rem" }}>Lab report, {lab.harvest} harvest</p>
          <h2 className="mt-3 font-bold tracking-tight" style={{ fontFamily: DISPLAY, color: IX.cream, fontSize: "clamp(1.75rem, 3vw, 3rem)", lineHeight: 1.05 }}>{heading}</h2>
          <p className="mt-4 max-w-3xl" style={{ fontFamily: GROTESK, color: "rgba(255,250,234,.75)", fontSize: "clamp(1rem, 1.2vw, 1.2rem)" }}>{subheading}</p>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h3 style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.95rem" }}>Polyphenols, in mg/kg, on {a.method}</h3>
              <div className="mt-5 space-y-6">
                {a.compounds.map((c) => (
                  <div key={c.key}>
                    <CompoundBar c={c} />
                    <p className="mt-1" style={{ fontFamily: GROTESK, color: "rgba(255,250,234,.7)", fontSize: "0.9rem" }}>{c.description}</p>
                  </div>
                ))}
              </div>
              <div className="relative mt-4" style={{ height: "1.2rem", borderTop: "1px solid rgba(255,250,234,.15)" }}>
                {[10, 100, 1000].map((v) => (
                  <span key={v} className="absolute pt-1" style={{ left: `${logPos(v)}%`, transform: v === 10 ? "none" : "translateX(-50%)", fontFamily: GROTESK, color: IX.muted, fontSize: "0.75rem" }}>{v.toLocaleString("en-US")}</span>
                ))}
              </div>
              <p className="mt-1" style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.75rem" }}>mg/kg on a log scale: each step is ten times the last</p>
            </div>
            <div>
              <h3 style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.95rem" }}>Quality, against the EU limits for extra virgin</h3>
              <div className="mt-5">
                {a.quality.map((q) => <QualityMeter key={q.key} q={q} />)}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 flex flex-wrap items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(255,250,234,.12)" }}>
            <p style={{ fontFamily: GROTESK, color: IX.muted, fontSize: "0.9rem" }}>
              Tested by {a.lab} · report dated {a.reportDate}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={a.reportUrl} className="rounded-full px-5 py-2.5" style={{ background: IX.lime, color: IX.ink, fontFamily: GROTESK, fontSize: "0.95rem" }}>View lab results</a>
              <a href={a.pdf} className="rounded-full px-5 py-2.5" style={{ border: "1px solid rgba(255,250,234,.3)", color: IX.cream, fontFamily: GROTESK, fontSize: "0.95rem" }}>Original PDF</a>
              {lab.index && (
                <a href={lab.index.href} className="rounded-full px-5 py-2.5" style={{ border: "1px solid rgba(255,250,234,.3)", color: IX.cream, fontFamily: GROTESK, fontSize: "0.95rem" }}>
                  Polyphenol Index {lab.index.score}/100
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
