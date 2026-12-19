import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useState, useEffect } from "react";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Truck, Package, ShieldCheck, Clock } from "lucide-react";
import { DEFAULT_LOCALE, formatPrice, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import { TIERS, countryRows, shippingFaq, shippingTokens, dayRange, daysFor, freeFromLabel } from "@/lib/shippingZones";

const UDC = "UDC Working Man Sans, sans-serif";
const SG = "Space Grotesk, sans-serif";


interface ShippingPageProps {
  locale?: Locale;
}

const ShippingPage = ({ locale = DEFAULT_LOCALE }: ShippingPageProps = {}) => {
  const t = getDict(locale).shippingPage;
  const countryLabels = t.countries as Record<string, string>;
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  useEffect(() => { document.title = t.title; return () => { document.title = `ATTIMO ${getDict(locale).product.titleSuffix}`; }; }, [t.title, locale]);

  // A tier's window spans its countries' own windows (the Netherlands is faster than its tier).
  const tiers = TIERS.map((tier) => {
    const days = tier.countries.map((c) => daysFor(c, tier));
    return {
      ...tier,
      name: t.tierNames[tier.key],
      shippingCost: formatPrice(tier.costEur, DEFAULT_LOCALE),
      delivery: dayRange([Math.min(...days.map((d) => d[0])), Math.max(...days.map((d) => d[1]))], locale),
      freeFrom: freeFromLabel(tier.freeFromN, locale),
    };
  });

  const isLocalized = locale.slug !== "";
  const rows = isLocalized ? [] : countryRows(locale);
  const faq = shippingFaq(locale);
  const tokens = shippingTokens(locale);
  const localStandard = tokens["{standard}"];
  const localFreeFrom = tokens["{free}"];
  const localDelivery = tokens["{delivery}"];

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: "var(--page)" }}>
      <Header onWaitlistClick={() => setIsWaitlistOpen(true)} forceScrolled locale={locale} />

      <main className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1
              className="mb-4"
              style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(2.1rem,4.2vw,3.7rem)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "var(--ink)" }}
            >
              {t.heading}
            </h1>
            <p
              className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: "Space Grotesk, sans-serif", color: "var(--ink)", opacity: 0.7 }}
            >
              {t.intro}
            </p>
          </div>

          {/* Quick facts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
            {[
              { icon: Clock, label: t.factShipsTomorrow },
              { icon: Truck, label: t.factFreeMulti },
              { icon: Package, label: t.factPacked },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl px-5 py-4"
                style={{ backgroundColor: "#1B4229" }}
              >
                <Icon size={22} strokeWidth={1.5} style={{ color: "#B3E58C" }} />
                <span
                  className="text-sm font-medium"
                  style={{ fontFamily: "Space Grotesk, sans-serif", color: "#FFFAEA" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Shipping tiers */}
          <section className="mb-16">
            <h2
              className="mb-8"
              style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(1.9rem,3vw,3rem)", lineHeight: 1.05, letterSpacing: "-0.025em", color: "var(--ink)" }}
            >
              {t.ratesHeading}
            </h2>

            {isLocalized ? (
              <div className="rounded-2xl border-2 overflow-hidden" style={{ borderColor: "var(--line-strong)", backgroundColor: "#1B4229" }}>
                <div className="p-5 md:p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full"
                        style={{ fontFamily: "Space Grotesk, sans-serif", backgroundColor: "#B3E58C", color: "#1B4229" }}
                      >
                        {locale.countryName}
                      </span>
                      <span
                        className="text-sm"
                        style={{ fontFamily: "Space Grotesk, sans-serif", color: "#FFFAEA", opacity: 0.7 }}
                      >
                        {t.estLabel} {localDelivery}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className="text-sm"
                        style={{ fontFamily: "Space Grotesk, sans-serif", color: "rgba(255,250,234,0.7)" }}
                      >
                        {t.standardLabel} {localStandard}
                      </span>
                      <span
                        className="text-sm font-bold px-3 py-1 rounded-full"
                        style={{ fontFamily: "Space Grotesk, sans-serif", backgroundColor: "#CDDB2D", color: "#1B4229" }}
                      >
                        {t.freeFromLabel} {localFreeFrom}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
            <div className="space-y-4">
              {tiers.map((tier) => (
                <div
                  key={tier.name}
                  className="rounded-2xl border-2 overflow-hidden"
                  style={{
                    borderColor: tier.highlight ? "#1B4229" : "rgba(27,66,41,0.15)",
                    backgroundColor: tier.highlight ? "#1B4229" : "color-mix(in srgb, var(--ink) 4%, transparent)",
                  }}
                >
                  <div className="p-5 md:p-6">
                    {/* Top row */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full"
                          style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            backgroundColor: tier.highlight ? "#B3E58C" : "color-mix(in srgb, var(--ink) 10%, transparent)",
                            color: tier.highlight ? "#1B4229" : "var(--ink)",
                          }}
                        >
                          {tier.name}
                        </span>
                        <span
                          className="text-sm"
                          style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            color: tier.highlight ? "#FFFAEA" : "var(--ink)",
                            opacity: 0.7,
                          }}
                        >
                          {t.estLabel} {tier.delivery}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className="text-sm"
                          style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            color: tier.highlight ? "rgba(255,250,234,0.6)" : "color-mix(in srgb, var(--ink) 50%, transparent)",
                          }}
                        >
                          {t.standardLabel} {tier.shippingCost}
                        </span>
                        {tier.freeFromN > 0 && (
                          <span
                            className="text-sm font-bold px-3 py-1 rounded-full"
                            style={{
                              fontFamily: "Space Grotesk, sans-serif",
                              backgroundColor: "#CDDB2D",
                              color: "#1B4229",
                            }}
                          >
                            {t.freeFromLabel} {tier.freeFrom}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Countries */}
                    <div className="flex flex-wrap gap-2">
                      {tier.countries.map((country) => (
                        <span
                          key={country}
                          className="text-sm px-3 py-1 rounded-full"
                          style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            backgroundColor: tier.highlight
                              ? "rgba(179,229,140,0.15)"
                              : "rgba(27,66,41,0.06)",
                            color: tier.highlight ? "#B3E58C" : "var(--ink)",
                          }}
                        >
                          {countryLabels[country] ?? country}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            )}

            <p
              className="mt-4 text-sm italic"
              style={{ fontFamily: "Space Grotesk, sans-serif", color: "var(--ink)", opacity: 0.5 }}
            >
              {t.autoCalcNote}
            </p>
          </section>

          {/* Every country, A to Z (English page only; localized pages describe one market) */}
          {!isLocalized && (
            <section className="mb-16">
              <h2
                className="mb-2"
                style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(1.9rem,3vw,3rem)", lineHeight: 1.05, letterSpacing: "-0.025em", color: "var(--ink)" }}
              >
                {t.countriesHeading}
              </h2>
              <p className="mb-6" style={{ fontFamily: SG, color: "color-mix(in srgb, var(--ink) 70%, transparent)" }}>{t.countriesSub}</p>
              <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--surface)", border: "1px solid color-mix(in srgb, var(--ink) 18%, transparent)" }}>
                <table className="w-full border-collapse" style={{ fontFamily: SG, fontSize: "0.95rem" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#1B4229", color: "#FFFAEA" }}>
                      {[t.colCountry, t.colRate, t.colFree, t.colDelivery].map((h) => (
                        <th key={h} className="text-left p-3 md:p-4" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "0.85rem" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.key} style={{ borderTop: "1px solid color-mix(in srgb, var(--ink) 12%, transparent)", color: "var(--ink)" }}>
                        <td className="p-3 md:p-4 font-semibold">{r.label}</td>
                        <td className="p-3 md:p-4">{r.rate}</td>
                        <td className="p-3 md:p-4">{r.freeFrom}</td>
                        <td className="p-3 md:p-4">{r.delivery}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* FAQ */}
          <section className="mb-16">
            <h2
              className="mb-6"
              style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(1.9rem,3vw,3rem)", lineHeight: 1.05, letterSpacing: "-0.025em", color: "var(--ink)" }}
            >
              {t.faqHeading}
            </h2>
            <div className="space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--line-strong)", backgroundColor: "var(--surface)" }}>
                  <summary className="cursor-pointer px-6 py-5" style={{ fontFamily: SG, fontWeight: 500, fontSize: "1.05rem", color: "var(--ink)" }}>{f.q}</summary>
                  <p className="px-6 pb-6" style={{ fontFamily: SG, lineHeight: 1.7, color: "color-mix(in srgb, var(--ink) 85%, transparent)" }}>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Processing & delivery */}
          <section className="mb-16">
            <h2
              className="mb-4"
              style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(1.9rem,3vw,3rem)", lineHeight: 1.05, letterSpacing: "-0.025em", color: "var(--ink)" }}
            >
              {t.processingHeading}
            </h2>
            <div
              className="space-y-4 leading-relaxed"
              style={{ fontFamily: "Space Grotesk, sans-serif", color: "var(--ink)", opacity: 0.8 }}
            >
              <p>
                {t.processingP1}
              </p>
              <p>
                {t.processingP2}
              </p>
            </div>
          </section>

          {/* Returns & damages */}
          <section className="mb-16">
            <h2
              className="mb-4"
              style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(1.9rem,3vw,3rem)", lineHeight: 1.05, letterSpacing: "-0.025em", color: "var(--ink)" }}
            >
              {t.returnsHeading}
            </h2>
            <div
              className="space-y-4 leading-relaxed"
              style={{ fontFamily: "Space Grotesk, sans-serif", color: "var(--ink)", opacity: 0.8 }}
            >
              <p>
                {t.returnsP1}
              </p>
              <p>
                {t.returnsP2}
              </p>
              <div
                className="rounded-xl p-5 flex items-start gap-3"
                style={{ backgroundColor: "color-mix(in srgb, var(--ink) 6%, transparent)" }}
              >
                <ShieldCheck size={22} strokeWidth={1.5} style={{ color: "var(--ink)", flexShrink: 0, marginTop: 2 }} />
                <p className="text-sm" style={{ opacity: 1 }}>
                  <strong>{t.damagedStrong}</strong>{t.damagedPre}{" "}
                  <a
                    href="mailto:hello@attimo-oil.com"
                    className="underline font-medium"
                    style={{ color: "var(--ink)" }}
                  >
                    hello@attimo-oil.com
                  </a>
                  {t.damagedPost}
                </p>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section
            className="rounded-2xl p-6 md:p-8 text-center"
            style={{ backgroundColor: "#1B4229" }}
          >
            <h3
              className="mb-2"
              style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.4rem", letterSpacing: "-0.01em", color: "#FFFAEA" }}
            >
              {t.contactHeading}
            </h3>
            <p
              className="text-sm mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif", color: "#B3E58C" }}
            >
              {t.contactSub}
            </p>
            <a
              href="mailto:hello@attimo-oil.com"
              className="inline-block text-sm font-bold px-6 py-3 rounded-xl transition-opacity hover:opacity-90"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                backgroundColor: "#CDDB2D",
                color: "#1B4229",
              }}
            >
              hello@attimo-oil.com
            </a>
          </section>
        </div>
      </main>

      <Footer locale={locale} />
      <WaitlistForm isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </div>
  );
};

export default ShippingPage;
