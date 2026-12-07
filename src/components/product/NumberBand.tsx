// The lab figures as the page's loudest moment: a band in the label's print
// colour with the total polyphenols set as large as the bottle name. Every
// figure has two bars on one linear scale: the oil, then its reference (the
// supermarket average, or the EU level). The method is stated once.
import type { PdpLab, PdpCompound } from "@/lib/certificates/pdpLab";
import type { PagePalette } from "@/lib/oilColours";

const GROTESK = "Space Grotesk, sans-serif";
const DISPLAY = "UDC Working Man Sans, sans-serif";

function Bars({ c, p }: { c: PdpCompound; p: PagePalette }) {
  const scale = Math.max(c.value, c.ref);
  return (
    <div aria-hidden="true" className="space-y-1.5">
      <div style={{ width: `${(c.value / scale) * 100}%`, height: 10, borderRadius: 5, background: p.ink }} />
      <div style={{ width: `${(c.ref / scale) * 100}%`, minWidth: 5, height: 10, borderRadius: 5, background: `${p.ink}40` }} />
    </div>
  );
}

export function NumberBand({ lab, p }: { lab: PdpLab; p: PagePalette }) {
  const a = lab.analysis;
  const [lead, ...rest] = a.compounds;
  return (
    <section id="lab-figures" className="py-14 md:py-20 scroll-mt-20" style={{ background: p.accent, color: p.ink }}>
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <p style={{ fontFamily: GROTESK, fontSize: "clamp(0.95rem, 1.1vw, 1.1rem)" }}>
            Lab report, {lab.harvest} harvest · polyphenols on {a.method} · {a.lab}, {a.reportDate}
          </p>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-x-12 gap-y-6 items-end">
            <p style={{ fontFamily: DISPLAY, fontSize: "clamp(6rem, 17vw, 16rem)", lineHeight: 0.82, letterSpacing: "-0.02em" }}>{lead.display}</p>
            <div className="pb-2 lg:pb-5 max-w-xl">
              <p style={{ fontFamily: DISPLAY, fontSize: "clamp(1.5rem, 2.4vw, 2.4rem)", lineHeight: 1.05 }}>mg/kg {lead.label.toLowerCase()}</p>
              <div className="mt-4"><Bars c={lead} p={p} /></div>
              <p className="mt-2" style={{ fontFamily: GROTESK, fontSize: "0.95rem" }}>{lead.refLabel}</p>
            </div>
          </div>

          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pt-8" style={{ borderTop: `1px solid ${p.ink}33` }}>
            {rest.map((c) => (
              <div key={c.key}>
                <p style={{ fontFamily: GROTESK, fontSize: "1.05rem" }}>{c.label}</p>
                <p className="mt-1" style={{ fontFamily: DISPLAY, fontSize: "clamp(3rem, 5vw, 4.5rem)", lineHeight: 0.95 }}>
                  {c.display}<span style={{ fontFamily: GROTESK, fontSize: "1rem", marginLeft: 8 }}>{c.unit}</span>
                </p>
                <div className="mt-3"><Bars c={c} p={p} /></div>
                <p className="mt-2" style={{ fontFamily: GROTESK, fontSize: "0.9rem" }}>{c.refLabel}</p>
                <p className="mt-2" style={{ fontFamily: GROTESK, fontSize: "0.95rem", opacity: 0.8 }}>{c.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            {lab.index && (
              <a href={lab.index.href} className="inline-flex items-baseline gap-2 rounded-full px-5 py-2.5" style={{ background: p.ink, color: p.accent, fontFamily: GROTESK, fontSize: "0.95rem" }}>
                Polyphenol Index <span style={{ fontFamily: DISPLAY, fontSize: "1.2rem" }}>{lab.index.score}</span>/100 · rank {lab.index.rank} of {lab.index.of} in the {lab.index.harvest} harvest
              </a>
            )}
            <a href={a.reportUrl} className="rounded-full px-5 py-2.5" style={{ border: `1.5px solid ${p.ink}`, color: p.ink, fontFamily: GROTESK, fontSize: "0.95rem" }}>View lab results</a>
          </div>
        </div>
      </div>
    </section>
  );
}
