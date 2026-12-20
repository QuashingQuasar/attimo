import { AutoplayVideo } from "@/components/AutoplayVideo";
import { ValuePropMarquee } from "@/components/ValuePropMarquee";
import { OliveLeaf } from './OliveLeaf';
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import { HarvestSignup } from "@/components/HarvestSignup";
// Keep hyphenated words ("high-polyphenol", "lab-tested") on one line.
const keepHyphensWhole = (text: string) =>
  text.split(" ").map((w, i, all) => (
    <span key={i}>
      {w.includes("-") ? <span className="whitespace-nowrap">{w}</span> : w}
      {i < all.length - 1 ? " " : ""}
    </span>
  ));

interface HeroProps {
  onWaitlistClick: () => void;
  locale?: Locale;
}
export const Hero = ({
  onWaitlistClick,
  locale = DEFAULT_LOCALE
}: HeroProps) => {
  const t = getDict(locale);
  return <section className="relative flex items-center justify-center overflow-hidden snap-start hero-full">
      <AutoplayVideo
      priority
      src="/videos/olives-in-container-landscape.mp4"
      mobileSrc="/videos/olives-in-container-landscape-mobile.mp4"
      poster="/images/olives-in-container-landscape-poster.jpg"
      className="absolute inset-0 w-full h-full object-cover [&::-webkit-media-controls]:hidden [&::-webkit-media-controls-enclosure]:hidden" />
    
      
      {/* Even darkening so the centred header and subheader read over the video. */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(10,20,14,.55) 0%, rgba(10,20,14,.38) 55%, rgba(10,20,14,.5) 100%)" }}></div>
      
      <div className="relative z-10 container mx-auto px-6 flex items-center justify-center" style={{ height: 'calc(100vh - var(--announce-bar-h, 0px) - 100px)' }}>
        <div className="w-full max-w-5xl mx-auto text-center">
          {/* Hero (lab look 6b): no logo; the video is the product in action.
              Header = what, subheader = how, then the waitlist form. */}
          <h1 className="mx-auto mb-6 animate-fade-in" style={{ fontFamily: "'UDC Working Man Sans', sans-serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 5rem)", lineHeight: 1.0, letterSpacing: "-.02em", color: "#FFFAEA", maxWidth: "13em", textWrap: "balance", textShadow: "0 2px 22px rgba(0,0,0,.35)" } as React.CSSProperties}>
            {keepHyphensWhole(t.hero.harvest.line)}
          </h1>
          <p className="mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.15s', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 400, fontSize: "clamp(1.08rem, 1.35vw, 1.35rem)", lineHeight: 1.5, color: "#FFFAEA", maxWidth: "34em", textWrap: "balance", textShadow: "0 1px 14px rgba(0,0,0,.45)" } as React.CSSProperties}>
            {keepHyphensWhole(t.hero.harvest.sub)}
          </p>

          <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <HarvestSignup locale={locale} line={null} maxWidth={740} />
          </div>


          



        
        </div>
      </div>
      
      <ValuePropMarquee locale={locale} />
    </section>;
};