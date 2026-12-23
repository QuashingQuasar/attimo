import { Link } from "@/lib/router-stub";
import coratinaBottle from "@/assets/bottle-2627-coratina.webp?url";
import picualBottle from "@/assets/bottle-2627-picual.webp?url";
import peranzanaBottle from "@/assets/bottle-2627-peranzana.webp?url";
import boxCutout from "@/assets/box-coratina-3l-cutout.webp?url";
import { DEFAULT_LOCALE, localizeHref, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import { TRIO_CONFIG } from "@/lib/trioBundle";
import { DUO_CONFIG } from "@/lib/duoBundle";

// Links to the products that are not a single bottle: Terzetto, Duetto and the
// Coratina 3L. Shown under the homepage panels and under the oil cards on the
// product pages. They are plain links in the served HTML on purpose: the Shop
// menu only renders on hover, so without this row no page links to them.
//
// Like the Shop menu entries, a card carries name and size only. Price and
// stock stay on the product page. The pictures are the 26/27 cut-outs, since
// the styled set photos still show last season's Nocellara.

// Each cut-out with its own pixel size, so the row keeps its shape while loading.
const BOTTLES: Record<string, { src: string; w: number; h: number }> = {
  coratina: { src: coratinaBottle, w: 314, h: 900 },
  picual: { src: picualBottle, w: 325, h: 900 },
  peranzana: { src: peranzanaBottle, w: 325, h: 900 },
};
const BOX = { src: boxCutout, w: 536, h: 640 };

type SetHandle = "trio" | "duo" | "coratina-3l";

interface SetLinksProps {
  locale?: Locale;
  /** The product page we are on; its own card is left out. */
  current?: string;
  /** Text colour (default the page's ink). */
  ink?: string;
}

export const SetLinks = ({ locale = DEFAULT_LOCALE, current, ink = "var(--ink)" }: SetLinksProps) => {
  const t = getDict(locale).product;
  const bundle = (handle: SetHandle, cfg: typeof TRIO_CONFIG) => {
    const framing = cfg.framing[locale.lang] ?? cfg.framing.en;
    return {
      handle,
      name: cfg.ogName,
      detail: cfg.contents.map((o) => o.name.split(" ")[0]).join(", "),
      size: cfg.badge,
      images: cfg.contents.map((o) => BOTTLES[o.handle]),
      alt: framing.imageAlt,
    };
  };
  const cards = [
    bundle("trio", TRIO_CONFIG),
    bundle("duo", DUO_CONFIG),
    {
      handle: "coratina-3l" as SetHandle,
      name: "Coratina",
      detail: t.formatBoxName,
      size: t.formatBoxVolume,
      images: [BOX],
      alt: `ATTIMO Coratina ${t.formatBoxName} ${t.formatBoxVolume}`,
    },
  ].filter((c) => c.handle !== current);

  return (
    <ul className={`grid grid-cols-1 gap-4 lg:gap-6 mx-auto list-none p-0 m-0 ${cards.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`} style={{ maxWidth: cards.length === 2 ? 850 : 1280 }}>
      {cards.map((c) => (
        <li key={c.handle}>
          <Link
            to={localizeHref(`/product/${c.handle}`, locale)}
            className="group flex md:flex-col lg:flex-row items-center gap-5 md:gap-4 lg:gap-6 h-full rounded-2xl px-5 py-5 lg:px-7 lg:py-6"
            style={{ backgroundColor: "var(--tile)", color: ink }}
          >
            <span className="flex items-end justify-center gap-1 shrink-0 w-[130px] h-[112px] lg:w-[152px] lg:h-[132px] transition-transform duration-700 group-hover:scale-[1.04]">
              {c.images.map((img, i) => (
                <img key={img.src} src={img.src} width={img.w} height={img.h} alt={i === 0 ? c.alt : ""} loading="lazy" decoding="async" className="h-full w-auto min-w-0 object-contain" />
              ))}
            </span>
            <span className="flex flex-col gap-1.5 min-w-0 md:items-center md:text-center lg:items-start lg:text-left">
              <span style={{ fontFamily: "Beverly Drive, serif", fontSize: "clamp(1.6rem, 1.9vw, 2rem)", lineHeight: 1.1, letterSpacing: "0.03em" }}>{c.name}</span>
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "1rem", lineHeight: 1.4, opacity: 0.78 }}>{c.detail}</span>
              <span style={{ fontFamily: "UDC Working Man Sans, sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.08em" }}>{c.size}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};
