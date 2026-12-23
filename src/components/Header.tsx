import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";
import { Link } from "@/lib/router-stub";
import navbarLogo from "@/assets/navbar-logo-latest.svg?url";
import emblemLogo from "@/assets/attimo-nav-logo.svg?url";
import coratinaImage from "@/assets/bottle-coratina.webp?url";
import picualImage from "@/assets/bottle-picual.webp?url";
import peranzanaCutout from "@/assets/bottle-2627-peranzana.webp?url";
import { OIL_COLOURS } from "@/lib/oilColours";
import { CartDrawer } from "./CartDrawer";
import { CurrencySelector } from "./CurrencySelector";
import { DEFAULT_LOCALE, localizeHref, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import { TRIO_CONFIG } from "@/lib/trioBundle";
import { DUO_CONFIG } from "@/lib/duoBundle";

// Proper names + origins stay verbatim across locales; the flavour descriptor
// is pulled from the shared dictionary so it translates once. `image` and
// `handle` (used for the dictionary key) are locale-independent.
// Peranzana has no photo yet: its cut-out stands on the oil's field colour, as
// on the More Varieties cards.
const shopProducts = [
  { name: "Coratina d'Italia", handle: "coratina" as const, image: coratinaImage, field: undefined },
  { name: "Peranzana d'Italia", handle: "peranzana" as const, image: peranzanaCutout, field: OIL_COLOURS.peranzana.field },
  { name: "Picual de España", handle: "picual" as const, image: picualImage, field: undefined },
];

// Bundles shown under the three singles in the Shop dropdown. Images are the
// PDP hero shots in public/.
const shopBundles = [
  { name: "Terzetto", handle: "trio", image: "/trio-collection.webp", sub: "3 × 500 ml" },
  { name: "Duetto", handle: "duo", image: "/duo-collection.webp", sub: "2 × 500 ml" },
];

interface HeaderProps {
  /**
   * Legacy hook for the waitlist CTA — currently a no-op everywhere it's
   * passed. Optional so the component can be mounted from an Astro island
   * (functions don't cross the client-island boundary).
   */
  onWaitlistClick?: () => void;
  forceScrolled?: boolean;
  forceTransparent?: boolean;
  darkNav?: boolean;
  locale?: Locale;
  /**
   * Landing-page mode: anchors that structure THIS page replace the site
   * links (Shop, Blog, Quiz, Merch). Logo, cart and region switcher stay.
   */
  pageNav?: { label: string; href: string }[];
  /**
   * How a landing page lays the bar out: "centered" puts the emblem in the
   * middle with the anchors either side; "leading" keeps the wordmark at the
   * left with every anchor right-aligned, like the site bar.
   */
  pageNavLayout?: "centered" | "leading";
  /** Site bar with the emblem centred: site links left, cart and region at the right. */
  siteNavLayout?: "default" | "centered";
  /** Pages built on theme tokens (src/lib/theme.ts): show the light/dark switch. */
  themeToggle?: boolean;
}
export const Header = ({
  onWaitlistClick: _onWaitlistClick,
  forceScrolled = false,
  forceTransparent: _forceTransparent = false,
  darkNav = false,
  themeToggle = true,
  locale = DEFAULT_LOCALE,
  pageNav,
  pageNavLayout = "leading",
  siteNavLayout = "default",
}: HeaderProps) => {
  // Header is no longer sticky. Background is transparent by default so the
  // hero shows through; solid only when (a) the consuming page passes
  // forceScrolled (non-hero pages like blog/contact where transparent text
  // on cream would be unreadable) or (b) the Shop dropdown is open.
  // The switch's state for assistive tech; the look follows <html data-theme> in CSS.
  const [isDark, setIsDark] = useState(false);
  useEffect(() => { setIsDark(document.documentElement.getAttribute("data-theme") === "dark"); }, []);
  const [shopOpen, setShopOpen] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = getDict(locale);

  // Localized bundle display names, sourced from each bundle's framing so the
  // dropdown matches the PDP titles across locales.
  const bundleName: Record<string, string> = {
    trio: (TRIO_CONFIG.framing[locale.lang] ?? TRIO_CONFIG.framing.en).title,
    duo: (DUO_CONFIG.framing[locale.lang] ?? DUO_CONFIG.framing.en).title,
  };

  const solidBackground = forceScrolled || shopOpen;

  const handleMouseEnter = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setShopOpen(true);
    requestAnimationFrame(() => setDropdownVisible(true));
  };

  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setDropdownVisible(false);
      setShopOpen(false);
    }, 150);
  };

  const ink = darkNav && !solidBackground ? 'text-olive-dark' : 'text-white';
  // On a themed page the dark nav follows the page's text token.
  const inkHex = darkNav && !solidBackground ? (themeToggle ? 'hsl(var(--olive-dark))' : '#1B4229') : '#FFFFFF';
  const linkCls = `${ink} hover:opacity-80 transition-opacity text-base md:text-lg font-medium whitespace-nowrap`;
  const linkStyle = { fontFamily: 'Space Grotesk, sans-serif' } as const;
  const centred = pageNav ? pageNavLayout === "centered" : siteNavLayout === "centered";

  // The pieces every layout is built from.
  const wordmark = (
    <Link to={localizeHref("/", locale)} aria-label="ATTIMO">
      {themeToggle && darkNav && !solidBackground ? (
        // Themed page: the wordmark drawn in the page's text colour (the oil's
        // ink in light, cream in dark) through the logo as a mask.
        <span role="img" aria-label="ATTIMO" className="block h-7 md:h-9 lg:h-11" style={{ aspectRatio: "825 / 162", backgroundColor: "hsl(var(--olive-dark))", WebkitMask: `url(${navbarLogo}) center / contain no-repeat`, mask: `url(${navbarLogo}) center / contain no-repeat` }} />
      ) : (
      <img src={navbarLogo} alt="ATTIMO" width={825} height={162} className="h-7 md:h-9 lg:h-11 w-auto max-w-none" style={darkNav && !solidBackground ? { filter: 'brightness(0) saturate(100%) invert(18%) sepia(30%) saturate(1200%) hue-rotate(100deg) brightness(0.7)' } : undefined} />
      )}
    </Link>
  );
  const emblem = (
    <Link to={localizeHref("/", locale)} aria-label="ATTIMO">
      <img src={emblemLogo} alt="ATTIMO" className="hidden md:block h-24 lg:h-28 xl:h-36 2xl:h-40 w-auto max-w-none -mb-4" />
      <img src={navbarLogo} alt="ATTIMO" width={825} height={162} className="md:hidden h-7 w-auto max-w-none" />
    </Link>
  );
  const siteLinks = (
    <>
      <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <Link to={`${localizeHref("/", locale)}#next-harvest`} className={linkCls} style={linkStyle}>{t.nav.shop}</Link>
      </div>
      <Link to={localizeHref("/blog", locale)} className={linkCls} style={linkStyle}>{t.nav.blog}</Link>
      <Link to={localizeHref("/quiz", locale)} className={linkCls} style={linkStyle}>{t.nav.quiz}</Link>
      <Link to="/merch" className={linkCls} style={linkStyle}>{t.nav.merch}</Link>
    </>
  );
  const pageLinks = (items: { label: string; href: string }[]) =>
    items.map((item) => (
      <a key={item.href} href={item.href} className={linkCls} style={linkStyle}>{item.label}</a>
    ));
  const utilities = (
    <div className="flex items-center gap-3 md:gap-5">
      {themeToggle && (
        // Light/dark switch, as on gillesdc.com: a track with a knob that
        // shows the current theme (sun in light, moon in dark) and slides
        // right in dark, where the track takes the page's print colour.
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          className="theme-switch"
          aria-label="Dark mode"
          style={{ color: inkHex }}
          onClick={() => {
            const root = document.documentElement;
            const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", next);
            setIsDark(next === "dark");
            try { localStorage.setItem("attimo-theme", next); } catch { /* private mode: the switch still applies to this page */ }
          }}
        >
          <span className="theme-switch-knob" aria-hidden="true">
            <svg className="ic-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
            <svg className="ic-moon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
          </span>
        </button>
      )}
      <CartDrawer darkIcon={darkNav && !solidBackground} locale={locale} />
      <CurrencySelector locale={locale} placement="down" triggerColor={inkHex} />
      <button
        type="button"
        className="md:hidden flex items-center justify-center hover:opacity-80 transition-opacity"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((o) => !o)}
        style={{ color: inkHex }}
      >
        {mobileOpen ? (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" /></svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="3" y1="6.5" x2="21" y2="6.5" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="17.5" x2="21" y2="17.5" /></svg>
        )}
      </button>
    </div>
  );

  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 ${centred ? "pt-8 pb-6 md:pt-10 lg:pt-14" : "py-6"} ${solidBackground ? 'shadow-lg' : 'bg-transparent'}`}
      style={{
        backgroundColor: solidBackground ? '#1B4229' : 'transparent',
        transition: 'box-shadow 0.3s ease, background-color 0.3s ease',
      }}
    >
      <div className={centred ? "w-full px-6 md:px-10 lg:px-16" : "container mx-auto px-6"}>
        {centred && pageNav ? (
          /* Landing page, emblem centred, anchors either side. */
          <div className="grid items-center grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr]">
            <nav className="hidden md:flex items-center justify-end gap-5 lg:gap-8 xl:gap-12 pr-8 lg:pr-12 xl:pr-16">
              {pageLinks(pageNav.slice(0, Math.ceil(pageNav.length / 2)))}
            </nav>
            <div className="flex items-center justify-self-start md:justify-self-center">{emblem}</div>
            <div className="flex items-center gap-4 pl-8 lg:pl-12 xl:pl-16">
              <nav className="hidden md:flex items-center justify-start gap-5 lg:gap-8 xl:gap-12">
                {pageLinks(pageNav.slice(Math.ceil(pageNav.length / 2)))}
              </nav>
              <div className="ml-auto">{utilities}</div>
            </div>
          </div>
        ) : centred ? (
          /* Site bar, emblem centred: the site links left, the cart right. */
          <div className="grid items-center grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr]">
            <nav className="hidden md:flex items-center justify-start gap-5 lg:gap-8 xl:gap-10">{siteLinks}</nav>
            <div className="flex items-center justify-self-start md:justify-self-center">{emblem}</div>
            <div className="flex items-center justify-end">{utilities}</div>
          </div>
        ) : (
          /* Wordmark left, links and utilities right. */
          <div className="flex items-center justify-between">
            <div className="flex items-center">{wordmark}</div>
            <div className="flex items-center gap-3 md:gap-6 ml-auto">
              <nav className="hidden md:flex items-center gap-3 md:gap-6">
                {pageNav ? pageLinks(pageNav) : siteLinks}
              </nav>
              {utilities}
            </div>
          </div>
        )}
      </div>

      {shopOpen && (
        <div
          className="absolute left-0 right-0 top-full z-50 shadow-2xl overflow-y-auto overflow-x-hidden"
          style={{
            backgroundColor: '#1B4229',
            opacity: dropdownVisible ? 1 : 0,
            maxHeight: dropdownVisible ? '90vh' : '0px',
            transition: 'opacity 0.25s ease, max-height 0.3s ease',
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="mx-auto px-6 md:px-10 py-4 md:py-6" style={{ maxWidth: '820px' }}>
            <div className="flex flex-col md:grid md:grid-cols-3 gap-3 md:gap-6">
              {shopProducts.map((product) => (
                <Link key={product.handle} to={localizeHref(`/product/${product.handle}`, locale)} onClick={() => setShopOpen(false)} className="flex md:flex-col items-center gap-4 md:gap-5 group">
                  <div className="w-28 h-28 md:w-full md:aspect-[6/7] md:h-auto rounded-xl md:rounded-2xl overflow-hidden flex-shrink-0" style={{ backgroundColor: product.field ?? 'rgba(255,250,234,0.06)' }}>
                    <img src={product.image} alt={product.name} className={`w-full h-full transition-transform duration-500 ${product.field ? "object-contain py-[7%] group-hover:scale-[1.03]" : "object-cover object-center scale-[1.05] group-hover:scale-[1.08]"}`} />
                  </div>
                  <div className="flex flex-col md:items-center gap-0.5 md:gap-1">
                    <span style={{ fontFamily: 'Beverly Drive, serif', color: '#FFFAEA', fontSize: 'clamp(0.9rem, 1.15vw, 1.1rem)', letterSpacing: '0.03em' }}>
                      {product.name}
                    </span>
                    <span className="uppercase" style={{ fontFamily: 'UDC Working Man Sans, sans-serif', color: '#B3E58C', fontSize: 'clamp(0.72rem, 0.85vw, 0.95rem)', letterSpacing: '0.1em' }}>
                      {t.products.flavour[product.handle]}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Bundles — vertical cards matching the single-unit cards above */}
            <div className="mt-7 md:mt-8">
              <p className="uppercase mb-4 text-center md:text-left" style={{ fontFamily: 'UDC Working Man Sans, sans-serif', color: 'rgba(255,250,234,0.65)', fontSize: '1.1rem', letterSpacing: '0.14em' }}>
                {t.bundle.sectionHeading}
              </p>
              {/* 2 cards at single-card width (w-2/3, grid-cols-2), left-aligned
                  under the first two singles. Same card markup as the singles. */}
              <div className="flex flex-col md:grid md:grid-cols-2 gap-3 md:gap-6 md:w-2/3">
                {shopBundles.map((b) => (
                  <Link key={b.handle} to={localizeHref(`/product/${b.handle}`, locale)} onClick={() => setShopOpen(false)} className="flex md:flex-col items-center gap-4 md:gap-5 group">
                    <div className="w-28 h-28 md:w-full md:aspect-[6/7] md:h-auto rounded-xl md:rounded-2xl overflow-hidden flex-shrink-0" style={{ backgroundColor: 'rgba(255,250,234,0.06)' }}>
                      <img src={b.image} alt={bundleName[b.handle]} className="w-full h-full object-cover object-center transition-transform duration-500 scale-[1.05] group-hover:scale-[1.08]" />
                    </div>
                    <div className="flex flex-col md:items-center gap-0.5 md:gap-1">
                      <span style={{ fontFamily: 'Beverly Drive, serif', color: '#FFFAEA', fontSize: 'clamp(0.9rem, 1.15vw, 1.1rem)', letterSpacing: '0.03em' }}>
                        {bundleName[b.handle]}
                      </span>
                      <span className="uppercase" style={{ fontFamily: 'UDC Working Man Sans, sans-serif', color: '#B3E58C', fontSize: 'clamp(0.72rem, 0.85vw, 0.95rem)', letterSpacing: '0.1em' }}>
                        {b.sub}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu — the three oils (like the desktop Shop dropdown) plus the
          page links, opened by the hamburger. */}
      {mobileOpen && (
        <div
          className="md:hidden absolute left-0 right-0 top-full z-50 shadow-2xl"
          style={{ backgroundColor: '#1B4229' }}
        >
          <nav className="flex flex-col px-6 py-4">
            {pageNav && pageNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-white text-lg font-medium"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {item.label}
              </a>
            ))}
            {!pageNav && shopProducts.map((product) => (
              <Link
                key={product.handle}
                to={localizeHref(`/product/${product.handle}`, locale)}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 py-3"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-11 h-11 rounded-md flex-shrink-0 ${product.field ? "object-contain py-[3px]" : "object-cover"}`}
                  style={{ backgroundColor: product.field ?? 'rgba(255,250,234,0.06)' }}
                />
                <span className="flex flex-col">
                  <span style={{ fontFamily: 'Beverly Drive, serif', color: '#FFFAEA', fontSize: '1.3rem', letterSpacing: '0.02em' }}>
                    {product.name}
                  </span>
                  <span className="uppercase" style={{ fontFamily: 'UDC Working Man Sans, sans-serif', color: '#B3E58C', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                    {t.products.flavour[product.handle]}
                  </span>
                </span>
              </Link>
            ))}
            {!pageNav && [
              { label: t.nav.blog, to: localizeHref("/blog", locale) },
              { label: t.nav.quiz, to: localizeHref("/quiz", locale) },
              { label: t.nav.merch, to: "/merch" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-white text-lg font-medium"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
