import { Star } from "lucide-react";
import { AutoplayVideo } from "@/components/AutoplayVideo";
import { Card, CardContent } from "@/components/ui/card";
import patternBg from "@/assets/testimonial-pattern.svg?url";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import type { ProductReview } from "@/lib/junip";
import { localizeReview, translatedFromEnglish } from "@/lib/reviewTranslations";

// Names, cities and dates are real and stay verbatim across locales; the
// review title + body are translated (matched by index to the dictionary).
const testimonialMeta = [
  { name: "Sandra V.", location: "Ghent, Belgium", date: "02 Sep 2025", rating: 5 },
  { name: "Mario R.", location: "Freiburg, Germany", date: "28 Sep 2025", rating: 5 },
  { name: "Sofia M.", location: "Antwerp, Belgium", date: "07 May 2025", rating: 5 },
  { name: "Elias N.", location: "Amsterdam, Netherlands", date: "06 June 2025", rating: 5 },
  { name: "David K.", location: "Antwerp, Belgium", date: "04 May 2025", rating: 5 },
  { name: "Madis K.", location: "Tallinn, Estonia", date: "15 Aug 2025", rating: 5 },
  { name: "Nicoleta A. P.", location: "Bucharest, Romania", date: "28 Nov 2025", rating: 5 },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"];
// "2026-11-27" -> "27 Nov 2026" in English (as before); other languages use
// their own month names ("27 nov. 2026", "27. Nov. 2026").
const formatReviewDate = (iso: string, lang: string) => {
  const [y, m, d] = iso.split("-");
  if (lang === "en") return `${d} ${MONTHS[Number(m) - 1]} ${y}`;
  return new Intl.DateTimeFormat(lang, { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));
};

interface TestimonialItem {
  name: string;
  location?: string;
  date: string;
  title: string | null;
  text: string;
  /** "Translated from …", when the text is a translation. */
  note?: string;
}

const TestimonialCard = ({ item, cardBg }: { item: TestimonialItem; cardBg?: string }) => (
  <Card className="flex-shrink-0 bg-white border-olive-light/20 shadow-sm w-[85vw] sm:w-[340px] lg:w-[442px]" style={cardBg ? { backgroundColor: cardBg } : undefined}>
    <CardContent className="p-7">
      {item.title && <h3 className="font-semibold text-olive-dark mb-3" style={{ fontFamily: "'UDC Working Man Sans', sans-serif", fontSize: "clamp(1.006rem, 1.15vw, 1.294rem)" }}>{item.title}</h3>}
      <p className={`text-sm md:text-base text-olive-dark/80 leading-relaxed ${item.note ? "mb-2" : "mb-4"}`} style={{ fontFamily: "Space Grotesk, sans-serif" }}>{item.text}</p>
      {item.note && <p className="text-xs italic text-olive-medium mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{item.note}</p>}
      <div className="flex justify-between items-start text-olive-medium" style={{ fontSize: "clamp(0.863rem, 0.978vw, 1.15rem)" }}>
        <div className="flex flex-col">
          <span>{item.name}</span>
          {item.location && <span>({item.location})</span>}
        </div>
        <span>{item.date}</span>
      </div>
    </CardContent>
  </Card>
);

// bg / cardBg: an oil's page passes its label colours (defaults: brand green band, white cards).
// reviews: a product page passes its own Junip reviews (the ones in its JSON-LD);
// without them the band shows the store reviews above, which carry no markup.
export const Testimonials = ({ headingColor = "rgb(205, 219, 45)", locale = DEFAULT_LOCALE, bg = "#1A431D", cardBg, reviews }: { headingColor?: string; locale?: Locale; bg?: string; cardBg?: string; reviews?: ProductReview[] }) => {
  const t = getDict(locale).testimonials;
  const testimonials: TestimonialItem[] = reviews && reviews.length > 0
    ? reviews.map((r) => {
        const l = localizeReview(r, locale.lang);
        return { name: r.author, date: formatReviewDate(r.date, locale.hreflang), title: l.title, text: l.body, note: l.note };
      })
    : testimonialMeta.map((m, i) => ({ ...m, title: t.reviews[i].title, text: t.reviews[i].text, note: translatedFromEnglish(locale.lang) }));
  // Too few cards to fill the scrolling row: show them side by side instead.
  const scroll = testimonials.length >= 4;
  const duplicatedTestimonials = [...testimonials, ...testimonials];
  // The reel moved at 40s a loop for the original 7 cards; scale the loop with
  // the card count so more reviews keep the same reading speed.
  const reelDuration = { animationDuration: `${Math.round((40 * testimonials.length) / 7)}s` };

  return (
    <section className="py-14 md:py-20 lg:py-24 snap-start min-h-[50vh] flex items-center relative overflow-hidden" style={{ backgroundColor: bg }}>
      <AutoplayVideo src="/videos/hero-video-3.mp4" className="absolute inset-0 w-full h-full object-cover [&::-webkit-media-controls]:hidden [&::-webkit-media-controls-enclosure]:hidden" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="mx-auto relative z-10 w-full">
        <h2 className="text-center mb-8 font-beverly px-6" style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)", letterSpacing: "0.02em", maxWidth: "90vw", marginLeft: "auto", marginRight: "auto", color: headingColor }}>
          {t.heading}
        </h2>
        {scroll ? (
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-32 z-20 pointer-events-none" style={{ background: "linear-gradient(to right, rgba(0, 0, 0, 0.6), transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-32 z-20 pointer-events-none" style={{ background: "linear-gradient(to left, rgba(0, 0, 0, 0.6), transparent)" }} />
            <div className="flex">
              <div className="flex gap-7 animate-testimonial-scroll" style={reelDuration}>
                {duplicatedTestimonials.map((item, index) => (
                  <TestimonialCard key={`${item.name}-${index}`} item={item} cardBg={cardBg} />
                ))}
              </div>
              <div className="flex gap-7 animate-testimonial-scroll" style={reelDuration} aria-hidden="true">
                {duplicatedTestimonials.map((item, index) => (
                  <TestimonialCard key={`duplicate-${item.name}-${index}`} item={item} cardBg={cardBg} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-7 px-6">
            {testimonials.map((item, index) => (
              <TestimonialCard key={`${item.name}-${index}`} item={item} cardBg={cardBg} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
