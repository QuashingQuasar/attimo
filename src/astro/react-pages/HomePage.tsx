import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { OilProductWidgets } from "@/components/OilProductWidgets";
import { NextHarvest } from "@/components/NextHarvest";
import { IndustryProblem } from "@/components/IndustryProblem";
import { KleiaWay } from "@/components/KleiaWay";
import { HomeLabNumbers } from "@/components/HomeLabNumbers";
import type { HomeLabOil } from "@/lib/certificates/homeNumbers";
import type { ProductReview } from "@/lib/junip";
import { PolyphenolComparison } from "@/components/PolyphenolComparison";
import { OilComparison } from "@/components/OilComparison";
import { Testimonials } from "@/components/Testimonials";
import { BlogSection } from "@/components/BlogSection";
import { FAQ } from "@/components/FAQ";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Footer } from "@/components/Footer";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { DEFAULT_LOCALE, formatPrice, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: false } } });

interface InitialPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  excerpt: string;
  coverImage: any;
}

interface InnerProps {
  initialPosts?: InitialPost[];
  labNumbers?: HomeLabOil[];
  /** Figures for the last-harvest product badges, when they differ from the lab block's. */
  badgeNumbers?: HomeLabOil[];
  locale?: Locale;
  /** Every published Junip review, for the reviews band (shown only, no markup). */
  reviews?: ProductReview[];
}

function HomePageInner({ initialPosts, labNumbers, badgeNumbers, locale = DEFAULT_LOCALE, reviews }: InnerProps) {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const t = getDict(locale);
  // Between seasons: the lineup is framed as last year's harvest with the
  // Nocellara sell-down price spelled out, and the next harvest gets its own
  // section above it.
  const lastHarvestSubtitle = t.oilCollection.lastHarvestSubtitle
    .replace("{sale}", formatPrice(locale.prices.nocellaraSale ?? locale.prices.nocellara, locale))
    .replace("{price}", formatPrice(locale.prices.nocellara, locale));
  // Polyphenol badge under each card's flavour line, from the certificates
  // collection (via labNumbers) so the homepage carries no number of its own.
  const badgeSource = badgeNumbers ?? labNumbers;
  const polyBadges = badgeSource?.length
    ? Object.fromEntries(badgeSource.filter((o) => o.total !== null).map((o) => [o.key, String(o.total)]))
    : undefined;

  return (
    <div className="relative min-h-screen theme-scope" data-build="20260611" style={{ backgroundColor: "var(--page)" }}>
      <Header onWaitlistClick={() => setIsWaitlistOpen(true)} themeToggle locale={locale} />
      <Hero onWaitlistClick={() => setIsWaitlistOpen(true)} locale={locale} />
      <NextHarvest locale={locale} />
      <OilProductWidgets
        locale={locale}
        polyphenols={polyBadges}
        eyebrow={t.oilCollection.lastHarvestEyebrow}
        heading={t.oilCollection.lastHarvestHeading}
        headingFontFamily="UDC Working Man Sans, sans-serif"
        subtitle={lastHarvestSubtitle}
        wideSubtitle
        soldOutButton="soldOut"
        mobileCarousel
      />
      <IndustryProblem locale={locale} />
      <KleiaWay locale={locale} />
      <OilComparison locale={locale} />
      <Testimonials locale={locale} reviews={reviews} />
      <PolyphenolComparison
        locale={locale}
        wide
        relatedLink={{ href: "/high-polyphenol-olive-oil", label: "See the full high-polyphenol range, ranked" }}
      />
      {labNumbers && labNumbers.length > 0 && <HomeLabNumbers oils={labNumbers} locale={locale} />}
      <FAQ locale={locale} />
      <BlogSection initialPosts={initialPosts} locale={locale} mobileCarousel />
      <Footer locale={locale} />
      <WaitlistForm isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      <Sonner />
    </div>
  );
}

export default function HomePage({ initialPosts, labNumbers, badgeNumbers, locale, reviews }: { initialPosts?: InitialPost[]; labNumbers?: HomeLabOil[]; badgeNumbers?: HomeLabOil[]; locale?: Locale; reviews?: ProductReview[] }) {
  return (
    <QueryClientProvider client={queryClient}>
      <HomePageInner initialPosts={initialPosts} labNumbers={labNumbers} badgeNumbers={badgeNumbers} locale={locale} reviews={reviews} />
    </QueryClientProvider>
  );
}
