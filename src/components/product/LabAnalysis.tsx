// The lab section of the product page, on the oil's contrast colour (the
// complement of its field): the polyphenol tiles, then the quality tiles
// against the EU limits for extra virgin, then the report links.
import type { PdpLab } from "@/lib/certificates/pdpLab";
import type { PagePalette } from "@/lib/oilColours";
import { CompoundTile, QualityTile, MethodLine } from "./LabPanel";
import { LabSheet } from "./LabSheet";

const GROTESK = "Space Grotesk, sans-serif";
const DISPLAY = "UDC Working Man Sans, sans-serif";

export function LabAnalysis({ lab, p, heading, subheading, bg, tileBg, showCompounds = true }: { lab: PdpLab; p: PagePalette; heading: string; subheading: string; bg?: string; tileBg?: string; showCompounds?: boolean }) {
  const surface = bg ?? p.comp, tile = tileBg ?? p.cream;
  const a = lab.analysis;
  return (
    <section className="py-16 md:py-24" style={{ background: surface, color: p.ink }}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header as on the live page: heading, line, report links, flask. */}
          <div className="flex items-start justify-between gap-8">
            <div className="max-w-3xl">
              <h2 className="font-bold tracking-tight" style={{ fontFamily: DISPLAY, color: p.ink, fontSize: "clamp(1.75rem, 3vw, 3rem)", lineHeight: 1.05 }}>{heading}</h2>
              <p className="mt-4" style={{ fontFamily: GROTESK, color: p.ink, opacity: 0.8, fontSize: "clamp(1rem, 1.2vw, 1.2rem)" }}>{subheading}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href={a.reportUrl} className="rounded-full px-5 py-2.5" style={{ background: p.ink, color: p.accent, fontFamily: GROTESK, fontSize: "0.95rem" }}>View lab results</a>
                <a href={a.pdf} className="rounded-full px-5 py-2.5" style={{ border: `1px solid ${p.ink}55`, color: p.ink, fontFamily: GROTESK, fontSize: "0.95rem" }}>Original PDF</a>
                {lab.index && (
                  <a href={lab.index.href} className="rounded-full px-5 py-2.5" style={{ border: `1px solid ${p.ink}55`, color: p.ink, fontFamily: GROTESK, fontSize: "0.95rem" }}>
                    Polyphenol Index {lab.index.score}/100 · rank {lab.index.rank} of {lab.index.of}
                  </a>
                )}
              </div>
            </div>
            <img src="/icons/flask.svg" alt="" className="hidden md:block flex-shrink-0" style={{ width: 200, height: 200 }} />
          </div>

          {showCompounds && (<>
          <h3 className="mt-12" style={{ fontFamily: DISPLAY, color: p.compInk, fontSize: "1.4rem" }}>Polyphenols</h3>
          <div className="mt-2"><MethodLine lab={lab} p={p} /></div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {a.compounds.map((c) => <CompoundTile key={c.key} c={c} p={p} bg={tile} />)}
          </div>
          </>)}

          <h3 className="mt-12" style={{ fontFamily: DISPLAY, color: showCompounds ? p.compInk : p.ink, fontSize: "1.4rem" }}>Freshness and quality</h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {a.quality.map((q) => <QualityTile key={q.key} q={q} p={p} bg={tile} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Label design: the lab section on the label's ink, with the report as one
 * sheet (polyphenols, then freshness and quality). Header as on the live page:
 * heading, line, report links, flask.
 */
export function LabSection({ lab, p, heading, subheading }: { lab: PdpLab; p: PagePalette; heading: string; subheading: string }) {
  const a = lab.analysis;
  const pill = { fontFamily: GROTESK, fontSize: "0.95rem" } as const;
  return (
    <section className="py-16 md:py-24" style={{ background: p.ink, color: p.cream }}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start justify-between gap-8">
            <div className="max-w-3xl">
              <h2 className="font-bold tracking-tight" style={{ fontFamily: DISPLAY, color: p.accent, fontSize: "clamp(1.75rem, 3vw, 3rem)", lineHeight: 1.05 }}>{heading}</h2>
              <p className="mt-4" style={{ fontFamily: GROTESK, color: `${p.cream}cc`, fontSize: "clamp(1rem, 1.2vw, 1.2rem)" }}>{subheading}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href={a.reportUrl} className="rounded-full px-5 py-2.5" style={{ ...pill, background: p.accent, color: p.ink }}>View lab results</a>
                <a href={a.pdf} className="rounded-full px-5 py-2.5" style={{ ...pill, border: `1px solid ${p.cream}4d`, color: p.cream }}>Original PDF</a>
                {lab.index && (
                  <a href={lab.index.href} className="rounded-full px-5 py-2.5" style={{ ...pill, border: `1px solid ${p.cream}4d`, color: p.cream }}>
                    Polyphenol Index {lab.index.score}/100 · rank {lab.index.rank} of {lab.index.of}
                  </a>
                )}
              </div>
            </div>
            <img src="/icons/flask.svg" alt="" className="hidden md:block flex-shrink-0" style={{ width: 190, height: 190, filter: "brightness(0) invert(97%) sepia(12%) saturate(300%) hue-rotate(5deg)" }} />
          </div>
          <div className="mt-10"><LabSheet lab={lab} p={p} quality size="lg" /></div>
        </div>
      </div>
    </section>
  );
}
