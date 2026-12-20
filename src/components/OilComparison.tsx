import { Check, X } from "lucide-react";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDict, type Dict } from "@/lib/i18n/dictionaries";

const getComparisonData = (polyphenolValue: string, oc: Dict["oilComparison"]) => [
  { feature: oc.features.fresh, attimo: { type: "check" }, them: { type: "text", value: oc.themFreshNo } },
  { feature: oc.features.earlyHarvest, attimo: { type: "check" }, them: { type: "cross" } },
  { feature: oc.features.singleSource, attimo: { type: "check" }, them: { type: "text", value: oc.themBlended } },
  { feature: oc.features.traceable, attimo: { type: "check" }, them: { type: "cross" } },
  { feature: oc.features.labTested, attimo: { type: "check" }, them: { type: "cross" } },
  { feature: oc.features.polyphenols, attimo: { type: "text", value: polyphenolValue }, them: { type: "text", value: "~150 mg/kg" } },
];

interface OilComparisonProps {
  tone?: { column: string; text: string; mark: string; markIcon: string };
  columnHeading?: string;
  polyphenolDisplay?: string;
  /** Text and rule colour of the table (default brand green): the label's ink on an oil's page. */
  ink?: string;
  /** A line under the table, e.g. the method behind the polyphenol figure. */
  note?: string;
  locale?: Locale;
}

export const OilComparison = ({ columnHeading = "ATTIMO", polyphenolDisplay, locale = DEFAULT_LOCALE, tone, ink = 'var(--ink)', note }: OilComparisonProps) => {
  // The range claim: comma thousands separator in English, point elsewhere.
  polyphenolDisplay ??= locale.lang === "en" ? "400-1,000+ mg/kg" : "400-1.000+ mg/kg";
  // The oil's own column: by default light green; a product page in its own
  // palette passes the label's ink (column) and accent (heading and marks).
  const col = tone?.column ?? '#B3E58C', colText = tone?.text ?? '#1B4229', mark = tone?.mark ?? '#1A431D', markIcon = tone?.markIcon ?? '#B3E58C';
  const t = getDict(locale);
  const comparisonData = getComparisonData(polyphenolDisplay, t.oilComparison);

  return <section className="pt-[35px] md:pt-[51px] lg:pt-[62px] pb-14 md:pb-20 lg:pb-24 snap-start" style={{ backgroundColor: 'var(--page)' }}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-bold mb-4" style={{ fontFamily: 'UDC Working Man Sans, sans-serif', color: ink, fontSize: 'clamp(2.5rem, 4vw, 4.5rem)' }}>
              ATTIMO <span style={{ fontFamily: 'Beverly Drive, cursive' }}>{t.oilComparison.vs}</span> {t.oilComparison.others}
            </h2>
          </div>
          <div>
            <table className="w-full border-collapse">
              <thead>
                <tr style={{ borderBottom: `2px dashed ${ink}` }}>
                  <th className="py-3 px-2 md:py-6 md:px-8 text-left"></th>
                  <th className="py-3 px-2 md:py-6 md:px-8 text-center font-bold font-working-man" style={{ color: tone ? mark : colText, backgroundColor: col, fontSize: 'clamp(1rem, 1.8vw, 2rem)' }}>{columnHeading}</th>
                  <th className="py-3 px-2 md:py-6 md:px-8 text-center font-bold" style={{ color: ink, fontSize: 'clamp(0.875rem, 1.8vw, 2rem)' }}>{t.oilComparison.supermarketColumn}</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => <tr key={index} style={{ borderBottom: index < comparisonData.length - 1 ? `1px dashed ${ink}` : 'none' }}>
                    <td className="py-3 px-2 md:py-6 md:px-8 font-working-man" style={{ color: ink, fontSize: 'clamp(0.75rem, 1.3vw, 1.5rem)' }}>{row.feature}</td>
                    <td className="py-3 px-2 md:py-6 md:px-8 text-center" style={{ backgroundColor: col }}>
                      {row.attimo.type === "check" ? <div className="flex justify-center"><div className="w-6 h-6 md:w-10 md:h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: mark }}><Check className="w-4 h-4 md:w-6 md:h-6" style={{ color: markIcon }} strokeWidth={3} /></div></div> : <span className="font-medium" style={{ color: colText, fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.75rem, 1.2vw, 1.375rem)' }}>{row.attimo.value}</span>}
                    </td>
                    <td className="py-3 px-2 md:py-6 md:px-8 text-center">
                      {row.them.type === "cross" ? <div className="flex justify-center"><div className="w-6 h-6 md:w-10 md:h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E53935' }}><X className="w-4 h-4 md:w-6 md:h-6 text-white" strokeWidth={3} /></div></div> : <span className="font-medium text-xs md:text-base" style={{ color: ink, fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.625rem, 1.2vw, 1.375rem)' }}>{row.them.value}</span>}
                    </td>
                  </tr>)}
              </tbody>
            </table>
            {note && <p className="mt-6" style={{ color: ink, opacity: 0.75, fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.8rem, 0.95vw, 0.95rem)' }}>{note}</p>}
          </div>
        </div>
      </div>
    </section>;
};
