import { Beaker } from "lucide-react";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import type { HomeLabOil } from "@/lib/certificates/homeNumbers";
import { PRODUCT_LOOKS, darkTones, pagePalette } from "@/lib/oilColours";
import { mixHex, alpha } from "@/lib/theme";
import { CompoundCell, Figure } from "@/components/product/LabSheet";

// The product page's lab sheet, once per oil, on the homepage: the band in the
// label's print colour, ruled cells, bars against the average. Built from the
// same cells as LabSheet; the figures arrive from the certificates collection.
interface HomeLabNumbersProps {
  oils: HomeLabOil[];
  locale?: Locale;
}

const SG = "Space Grotesk, sans-serif";
const UDC = "UDC Working Man Sans, sans-serif";

// Each oil's sheet colours, light and dark, as its product page sets them
// (oilThemeCss in theme.ts).
const SHEET_VARS = Object.entries(PRODUCT_LOOKS).map(([k, look]) => {
  const d = darkTones(look);
  return `.hl-${k}{--hl-surface:${mixHex("#FFFAEA", look.field, 0.4)};--hl-text:${look.ink};--hl-accent:${look.accent};--hl-on:${look.ink};--hl-bar:${look.ink}}` +
    `:root[data-theme="dark"] .theme-scope .hl-${k}{--hl-surface:${d.surface};--hl-text:${d.text};--hl-on:${d.bg};--hl-bar:${look.accent}}`;
}).join("");
const INK = "var(--hl-text)";
const RULE = { borderTop: `1px solid ${alpha(INK, "1f")}` };
const whole = (v: number) => Math.round(v).toLocaleString("en-US");

export const HomeLabNumbers = ({ oils, locale = DEFAULT_LOCALE }: HomeLabNumbersProps) => {
  if (!oils.length) return null;
  const t = getDict(locale).product;
  return (
    <section className="snap-start pt-14 md:pt-20 lg:pt-24 pb-[35px] md:pb-[51px] lg:pb-[62px]" style={{ backgroundColor: "var(--page)" }}>
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start justify-between gap-6 md:gap-8 mb-10 md:mb-12">
            <div className="max-w-3xl">
              <h2 className="font-working-man font-bold text-olive-dark mb-4 tracking-tight" style={{ fontSize: "clamp(2.1rem, 3.5vw, 3.6rem)", lineHeight: 1.02 }}>
                every oil, lab-tested
              </h2>
              <p className="text-olive-medium leading-relaxed" style={{ fontFamily: SG, fontSize: "clamp(1rem, 1.2vw, 1.25rem)" }}>
                Health claims without receipts are just marketing. Each harvest of each oil is independently tested after pressing, and every report is published in full.
              </p>
            </div>
            {/* The flask drawn in the text colour, so it reads in light and dark. */}
            <span role="img" aria-label="Lab flask" className="flex-shrink-0 inline-block w-[100px] h-[100px] md:w-[230px] md:h-[230px]" style={{ backgroundColor: "var(--ink)", WebkitMask: "url(/icons/flask.svg) center / contain no-repeat", mask: "url(/icons/flask.svg) center / contain no-repeat" }} />
          </div>

          {/* Below lg the three oils sit in a swipeable row. */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9 lg:gap-5 swipe-row-lg">
            <style dangerouslySetInnerHTML={{ __html: SHEET_VARS }} />
            {oils.map((o) => {
              const pair = o.oleocanthal !== null && o.oleacein !== null ? [Math.round(o.oleocanthal), Math.round(o.oleacein)] : null;
              const p = { ...pagePalette(PRODUCT_LOOKS[o.key]), ink: INK };
              const cell = { p, size: "md" as const, refBar: alpha(INK, "40"), bar: "var(--hl-bar)" };
              return (
                <div key={o.key} className={`flex flex-col lab-col hl-${o.key}`}>
                  <div className="lab-sheet flex-1 flex flex-col rounded-2xl overflow-hidden" style={{ background: "color-mix(in srgb, var(--hl-accent) 9%, var(--hl-surface))", color: INK }}>
                    <p className="px-5 md:px-6 py-3 flex items-baseline gap-2.5 flex-wrap" style={{ background: "var(--hl-accent)", color: "var(--hl-on)" }}>
                      <span className="uppercase" style={{ fontFamily: UDC, fontSize: "1.45rem", lineHeight: 1.1, letterSpacing: "0.01em" }}>{o.name}</span>
                      <span style={{ fontFamily: "Beverly Drive, cursive", fontStyle: "italic", fontSize: "1.15rem", lineHeight: 1.1 }}>{o.script}</span>
                    </p>
                    <CompoundCell {...cell} c={{ key: "total", label: "Bioactive polyphenols", value: o.total ?? 0, display: o.total === null ? "—" : whole(o.total), unit: o.totalUnit, ref: 150, refLabel: "avg. ~150 mg/kg", refShort: "", description: o.methodLine, pending: o.total === null }} />
                    <div style={RULE}>
                      <CompoundCell {...cell} c={{ key: "pair", label: "Oleocanthal + oleacein", value: pair ? pair[0] + pair[1] : 0, display: pair ? `${whole(pair[0])} + ${whole(pair[1])}` : "—", unit: "mg/kg", ref: 65, refLabel: pair ? "avg. ~65 mg/kg" : "not measured on this method", refShort: "", pending: !pair, description:
                        pair
                          ? o.key === "coratina"
                            ? "The two compounds behind the peppery kick and most of the evidence."
                            : "Gentler oil, same two compounds, on the same method."
                          : "Folin-Ciocalteu returns one total and names no compounds." }} />
                    </div>
                    <div className="p-5 md:p-6" style={RULE}>
                      <p style={{ fontFamily: SG, fontSize: "0.95rem", color: alpha(INK, "cc") }}>Harvest</p>
                      <div className="mt-2"><Figure value={o.harvest} unit={o.organic ? "organic" : ""} p={p} size="md" /></div>
                      <p className="mt-3" style={{ fontFamily: SG, fontSize: "0.95rem", color: alpha(INK, "d9"), lineHeight: 1.45 }}>Early October, cold-pressed within hours.</p>
                    </div>
                  </div>
                  <a
                    href={o.certificateHref}
                    className="inline-flex items-center gap-2 mt-4 self-start text-olive-dark underline underline-offset-4 decoration-olive-dark/40 transition-opacity hover:opacity-70"
                    style={{ fontFamily: SG, fontSize: "clamp(0.95rem, 1.1vw, 1.15rem)" }}
                  >
                    <Beaker size={18} />
                    {t.viewLabResults}
                  </a>
                </div>
              );
            })}
          </div>

          <p className="text-olive-medium mt-9" style={{ fontFamily: SG, fontSize: "clamp(1rem, 1.1vw, 1.1rem)" }}>
            Totals from different test methods cannot be compared with each other; oleocanthal and oleacein can.{" "}
            <a href="/polyphenol-methods" className="text-olive-dark underline underline-offset-4 decoration-olive-dark/40">How polyphenols are measured</a>
          </p>
        </div>
      </div>
    </section>
  );
};
