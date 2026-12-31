import attimoLogo from '@/assets/attimo-footer-logo.svg?url';
import { DEFAULT_LOCALE, localizeHref, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import { METHODS_SLUGS } from "@/lib/polyphenolMethodsContent";
import { indexHrefFor } from "@/lib/polyphenolIndexContent";
import { hubHrefFor, type VarietyLang } from "@/lib/varieties/data";
import { guideFooterLinksFor } from "@/lib/marketGuides/footerLinks";

interface FooterProps {
  locale?: Locale;
}

const InstagramIcon = () => (
  <a href="https://www.instagram.com/attimo.oil" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity inline-flex" aria-label="Instagram">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B3E58C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  </a>
);

export const Footer = ({ locale = DEFAULT_LOCALE }: FooterProps = {}) => {
  const t = getDict(locale);
  const shippingHref = localizeHref("/shipping", locale);
  const ambassadorsHref = localizeHref("/ambassadors", locale);

  const headingStyle: React.CSSProperties = {
    fontFamily: "UDC Working Man Sans, sans-serif",
    color: "#FFFAEA",
    letterSpacing: "0.12em",
    fontSize: "0.8rem",
    textTransform: "uppercase",
  };
  const linkClass = "hover:underline transition-colors";
  const linkStyle: React.CSSProperties = { fontFamily: "Space Grotesk, sans-serif", color: "#B3E58C", fontSize: "0.875rem" };

  // Grouped link columns. The polyphenol hub exists at translated slugs per
  // language (EN + DE live); the early-harvest hub is still English-only. Show
  // each market the hub links that exist in its language. Add FR here when the
  // French hub ships.
  const hubLinks =
    locale.lang === "de"
      ? [
          { label: "Polyphenolreiches Olivenöl", href: "/de/polyphenolreiches-olivenoel" },
          { label: "Frühe Ernte Olivenöl", href: "/de/fruehe-ernte-olivenoel" },
        ]
      : locale.lang === "fr"
        ? [
            { label: "Huile d'Olive Riche en Polyphénols", href: "/fr/huile-olive-riche-polyphenols" },
            { label: "Huile d'Olive Récolte Précoce", href: "/fr/huile-olive-recolte-precoce" },
          ]
        : locale.lang === "sv"
        ? [
            { label: "Polyfenolrik Olivolja", href: "/se/polyfenolrik-olivolja" },
            { label: "Tidig Skörd Olivolja", href: "/se/tidig-skord-olivolja" },
          ]
        : locale.lang === "da"
        ? [
            { label: "Polyfenolrig Olivenolie", href: "/dk/polyfenolrig-olivenolie" },
            { label: "Tidlig Høst Olivenolie", href: "/dk/tidlig-hoest-olivenolie" },
          ]
        : locale.lang === "nl"
        ? [
            { label: "Polyfenolrijke Olijfolie", href: "/nl/polyfenolrijke-olijfolie" },
            { label: "Vroege Oogst Olijfolie", href: "/nl/vroege-oogst-olijfolie" },
          ]
        : locale.lang === "pl"
        ? [
            { label: "Oliwa Bogata w Polifenole", href: "/pl/oliwa-bogata-w-polifenole" },
            { label: "Oliwa z Wczesnego Zbioru", href: "/pl/oliwa-z-wczesnego-zbioru" },
          ]
        : locale.lang === "cs"
        ? [
            { label: "Olivový olej s vysokým obsahem polyfenolů", href: "/cz/olivovy-olej-s-vysokym-obsahem-polyfenolu" },
            { label: "Olivový olej z rané sklizně", href: "/cz/olivovy-olej-z-rane-sklizne" },
          ]
        : locale.lang === "it"
        ? [
            { label: "Olio ricco di polifenoli", href: "/it/olio-extravergine-ricco-di-polifenoli" },
            { label: "Olio di raccolta anticipata", href: "/it/olio-raccolta-anticipata" },
          ]
        : locale.lang === "en"
          ? [
              { label: "High-Polyphenol Olive Oil", href: "/high-polyphenol-olive-oil" },
              { label: "Early Harvest Olive Oil", href: "/early-harvest-olive-oil" },
            ]
          : [];
  const shopLinks = [
    { label: "Coratina", href: localizeHref("/product/coratina", locale) },
    { label: "Peranzana", href: localizeHref("/product/peranzana", locale) },
    { label: "Picual", href: localizeHref("/product/picual", locale) },
    ...hubLinks,
    { label: t.nav.merch, href: "/merch" },
  ];
  // Translated slug per market, so it is looked up directly rather than
  // through localizeHref (which only rewrites the locale prefix).
  const methodsHref =
    METHODS_SLUGS[locale.lang as keyof typeof METHODS_SLUGS] ?? METHODS_SLUGS.en;
  const learnLinks = [
    { label: t.footer.blog, href: localizeHref("/blog", locale) },
    { label: t.footer.polyphenolMethods, href: methodsHref },
    { label: t.footer.polyphenolIndex, href: indexHrefFor(locale.lang) },
    { label: t.footer.oliveVarieties, href: hubHrefFor(locale.lang as VarietyLang) },
    // The buying guides of the countries this language serves.
    ...guideFooterLinksFor(locale.lang),
    { label: t.nav.quiz, href: localizeHref("/quiz", locale) },
    { label: t.footer.ambassadors, href: ambassadorsHref },
  ];
  const companyLinks = [
    { label: t.footer.shipping, href: shippingHref },
    { label: t.footer.contact, href: localizeHref("/contact", locale) },
    { label: t.footer.manageOrders, href: "https://shop.attimo-oil.com/account" },
    { label: t.footer.privacy, href: localizeHref("/privacy", locale) },
    { label: t.footer.terms, href: localizeHref("/terms", locale) },
  ];

  const Column = ({ heading, links }: { heading: string; links: { label: string; href: string }[] }) => (
    <div>
      <h3 className="mb-4" style={headingStyle}>{heading}</h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className={linkClass} style={linkStyle}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="py-14 md:py-20 lg:py-24 px-6" style={{ backgroundColor: '#1B4229' }}>
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
            <img src={attimoLogo} alt="ATTIMO" width={2460} height={597} loading="lazy" decoding="async" className="h-14 w-auto self-start" />
            <InstagramIcon />
          </div>

          <Column heading={t.footer.shop} links={shopLinks} />
          <Column heading={t.footer.learn} links={learnLinks} />
          <Column heading={t.footer.company} links={companyLinks} />
        </div>

        <div className="border-t pt-6" style={{ borderColor: '#B3E58C' }}>
          <p className="text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#B3E58C' }}>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
