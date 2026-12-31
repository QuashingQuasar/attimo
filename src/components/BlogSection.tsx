import { ArrowRight, Loader2 } from "lucide-react";
import { alpha } from "@/lib/theme";
import { useQuery } from "@tanstack/react-query";
import { urlFor } from "@/lib/sanityImage";
import { Link } from "@/lib/router-stub";
import { useState } from "react";
import { getSupabase } from "@/integrations/supabase/lazy";
import { toast } from "sonner";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";

interface SanityPost {
  _id: string;
  title: string;
  slug: {current: string;};
  publishedAt: string;
  excerpt: string;
  coverImage: any;
}

interface BlogSectionProps {
  /** Text colour, section background and newsletter button (defaults: brand green, lime, chartreuse); an oil's page passes its label's colours. */
  ink?: string;
  bg?: string;
  /** Full-strength text (no faded tones): for a coloured ground where faded text loses contrast. */
  solidText?: boolean;
  button?: { bg: string; text: string };
  initialPosts?: SanityPost[];
  locale?: Locale;
  /** Override the section heading (default: dictionary "The Olive Press"). */
  heading?: string;
  /** Override the heading font-size (for long custom headings that would
   *  otherwise wrap the big cursive default to two lines). */
  headingFontSize?: string;
  /** Phones: the posts sit in a swipeable row instead of a stack (homepage). */
  mobileCarousel?: boolean;
}

export const BlogSection = ({ initialPosts, locale = DEFAULT_LOCALE, heading, headingFontSize, mobileCarousel = false, ink = "var(--ink)", bg = "var(--lime)", button, solidText = false }: BlogSectionProps = {}) => {
  const t = getDict(locale).blog;
  // Locale-prefixed blog base (e.g. "/de/blog"); default market stays "/blog".
  const blogBase = locale.slug ? `/${locale.slug}/blog` : "/blog";
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["blog-posts-homepage", locale.lang],
    // Only runs when the page passed no initialPosts; the Sanity client is
    // fetched then, so it stays out of the page's bundle.
    queryFn: async () =>
    (await import("@/lib/sanity")).sanityClient.fetch<SanityPost[]>(
      `*[_type == "post" && coalesce(language, "en") == $lang] | order(publishedAt desc)[0..2] {
          _id, title, slug, publishedAt, excerpt, coverImage
        }`,
      { lang: locale.lang }
    ),
    initialData: initialPosts,
    enabled: !initialPosts,
  });

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const dateLocale =
      locale.lang === "fr" ? "fr-FR"
      : locale.lang === "de" ? "de-DE"
      : locale.lang === "sv" ? "sv-SE"
      : locale.lang === "da" ? "da-DK"
      : locale.lang === "pl" ? "pl-PL"
      : locale.lang === "cs" ? "cs-CZ"
      : locale.lang === "it" ? "it-IT"
      : "en-US";
    return d.toLocaleDateString(dateLocale, { month: "short", year: "numeric" });
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error(t.invalidEmail);
      return;
    }
    setIsSubmitting(true);
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.from("newsletter_subscribers").insert({
        email: trimmed,
      });
      if (error) throw error;
      toast.success(t.subscribed);
      setEmail("");

      // Fire-and-forget: also add to Brevo contact list
      supabase.functions.invoke("add-brevo-contact", {
        body: { email: trimmed },
      }).catch((brevoErr) => {
        console.error("Brevo sync failed (non-blocking):", brevoErr);
      });
    } catch {
      toast.error(t.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-14 md:py-20 lg:py-24 px-6 md:px-12 lg:px-20" style={{ backgroundColor: bg }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 md:mb-14 gap-4 md:gap-6">
          <div>
            <h2
              className="tracking-tight leading-[0.95]"
              style={{
                fontFamily: "Beverly Drive, cursive",
                fontSize: headingFontSize ?? "clamp(2.7rem, 5.4vw, 6.3rem)",
                color: ink
              }}>
              {heading ?? t.heading}
            </h2>
          </div>
          <Link
            to={blogBase}
            className="font-working-man text-sm tracking-wide flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-70 whitespace-nowrap"
            style={{ color: (solidText ? ink : alpha(ink, "CC")) }}>
            {t.seeMore} <span className="text-base">→</span>
          </Link>
        </div>

        {isLoading &&
        <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: ink }} />
          </div>
        }

        {!isLoading && articles.length === 0 &&
        <div className="text-center py-16">
            <p className="font-working-man text-lg" style={{ color: (solidText ? ink : alpha(ink, "99")) }}>{t.noArticles}</p>
          </div>
        }

        {!isLoading && articles.length > 0 &&
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8${mobileCarousel ? " swipe-row-md" : ""}`}>
            {articles.map((article) =>
          <Link
            key={article._id}
            to={`${blogBase}/${article.slug.current}`}
            className="group cursor-pointer block">

                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-5" style={{ backgroundColor: ink }}>
                  {article.coverImage ?
              <img
                src={urlFor(article.coverImage).width(800).height(600).auto("format").url()}
                alt={article.title}
                width={800} height={600} loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" /> :
              <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: alpha(ink, "20") }}>
                      <span className="font-working-man text-sm" style={{ color: alpha(ink, "66") }}>{t.noImage}</span>
                    </div>
              }
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm font-working-man tracking-wide" style={{ color: (solidText ? ink : alpha(ink, "99")) }}>
                    <span>{formatDate(article.publishedAt)}</span>
                  </div>
                  <h3 className="font-working-man text-lg md:text-xl leading-snug transition-colors duration-300" style={{ color: ink }}>
                    {article.title}
                  </h3>
                  {article.excerpt &&
              <p className="font-space-grotesk text-base leading-relaxed line-clamp-2" style={{ color: (solidText ? ink : alpha(ink, "CC")) }}>
                      {article.excerpt}
                    </p>
              }
                  <span className="inline-flex items-center gap-1 text-sm font-working-man group-hover:gap-2 transition-all duration-300" style={{ color: ink }}>
                    {t.readMore} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
          )}
          </div>
        }

        {/* Newsletter signup */}
        <div className="mt-16 pt-12 pb-0 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6" style={{ borderTop: `1px solid ${alpha(ink, "30")}` }}>
          <p
            className="text-xl md:text-2xl leading-snug max-w-2xl font-semibold font-working-man"
            style={{ color: (solidText ? ink : alpha(ink, "CC")) }}>{t.newsletterPrompt}
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex gap-3 w-full lg:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="px-4 py-2.5 rounded-lg text-sm font-space-grotesk flex-1 md:w-64 outline-none transition-shadow duration-200 focus:ring-2"
              style={{
                backgroundColor: "var(--surface)",
                color: ink,
                border: `1px solid ${alpha(ink, "25")}`
              }} />
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-lg text-sm font-working-man tracking-wide uppercase transition-opacity duration-200 hover:opacity-90 disabled:opacity-50 whitespace-nowrap"
              style={{ backgroundColor: button?.bg ?? "#CDDB2D", color: button?.text ?? "#1B4229" }}>
              {isSubmitting ? "..." : t.subscribe}
            </button>
          </form>
        </div>
      </div>
    </section>);

};