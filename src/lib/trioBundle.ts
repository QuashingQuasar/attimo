import type { ShopifyProduct } from "@/lib/shopify";
import { DEFAULT_LOCALE, currentPrice, type Locale } from "@/lib/i18n/config";
import type { BundleConfig } from "@/lib/bundleTypes";

// The Trio ("The Full Collection") is a SEPARATE Shopify product bundling one
// bottle of each single variety (Coratina / Picual / Peranzana). It is
// currently a DRAFT and NOT published to the Storefront sales channel, so
// `fetchProducts` does not return it. We hardcode its identifiers here so the
// bundle PDP can render and add the correct variant to the cart — exactly the
// pattern used for the 3L box (see coratina3L.ts). The moment the product is
// published to the Storefront channel, checkout for this line starts working
// with no further code change (cartCreate resolves the variant GID).
//
// Fixed price-list overrides on the trio product (every market with its own
// price list, see COUNTRY_PRICING and the DKK/SEK/PLN/CZK locales) keep the checkout price equal to the per-locale prices in
// i18n/config.ts. Without them, Shopify FX converts €63 and the cart/checkout
// prices drift apart (same gotcha as the SE/DK singles).
// Native Shopify bundle (components: Coratina + Picual + Peranzana). Inventory
// is derived from the scarcest component, and buying it decrements each single.
export const TRIO_PRODUCT_ID = "gid://shopify/Product/15859719274879";
export const TRIO_VARIANT_ID = "gid://shopify/ProductVariant/58273035092351";
export const TRIO_HANDLE = "attimo-early-harvest-25-full-collection";

// Placeholder trio visual — composed from the three bottle cut-outs (the same
// asset the /lab sandbox used). Swap for the real styled trio photograph when
// it's ready: drop it at public/trio-collection.png (keep the name) and it
// flows into the hero + cart line automatically.
export const TRIO_IMAGE = "/trio-collection.webp";

// What's in the box, in the order the bottles read left-to-right in the hero.
// Colours are the per-oil accent dots used across the comparison + in-the-box
// list. Flavour strings mirror the single PDPs / _BundleSection.
// Each oil's real colour PROFILE from its product page (ProductOriginStory tile
// background + accent pair) — not just buttonColor. All three are distinct:
//   Coratina  → dark green tile,  light-green accent
//   Peranzana → plum tile,        peach accent
//   Picual    → light-green tile, dark-green accent
// `accentText` = legible text colour on a chip filled with `accent`.
// `desc` = each oil's flavour description, verbatim from its product page
// (productContent flavour feature) — the brand's own tasting-note language.
export const TRIO_CONTENTS = [
  // Polyphenol totals from the 26/27 certificates (coratina-2627-hplc-2026-11,
  // picual-2627-hplc-2026-12, peranzana-2627-hplc-2026-12).
  { handle: "coratina", name: "Coratina d'Italia", origin: "Puglia, Italy", flavour: "Bold & Punchy", polyphenols: "1094 mg/kg", volume: "500 ml",
    desc: "Fresh herbs, artichoke and black pepper. Ultra high in polyphenols: intense kick and dry finish.",
    bg: "#10221B", accent: "#B3E58C", accentText: "#10221B" },
  { handle: "picual", name: "Picual de España", origin: "Jaén, Spain", flavour: "Green & Grassy", polyphenols: "389 mg/kg", volume: "500 ml",
    desc: "Fresh tomato leaf and cut grass aromas with a clean, assertive finish.",
    bg: "#B3E58C", accent: "#1B4229", accentText: "#FFFAEA" },
  // Peranzana takes Nocellara's place from the 26/27 harvest: plum label, peach print.
  { handle: "peranzana", name: "Peranzana d'Italia", origin: "Puglia, Italy", flavour: "Gentle & Fruity", polyphenols: "598 mg/kg", volume: "500 ml",
    desc: "Notes of white fruit, crisp lettuce and toasted almond, with a soft, peppery finish.",
    bg: "#5C2C3C", accent: "#EDC28F", accentText: "#5C2C3C" },
] as const;

// Sum of the three single-bottle prices in the given locale — used for the
// strikethrough "was" and the saving. Reads the same locale.prices the rest of
// the site uses (sale prices included, so the saving holds during a sale).
export function trioSinglesTotal(locale: Locale = DEFAULT_LOCALE): number {
  return currentPrice(locale, "coratina") + currentPrice(locale, "peranzana") + currentPrice(locale, "picual");
}

/**
 * Build a minimal ShopifyProduct for the trio so it flows through the existing
 * cart line-item shape (CartDrawer reads title / image / handle / productType
 * off `item.product.node`). The cart price is carried on the CartItem itself
 * (locale.prices.trio); because this handle is not a known oil slug, CartDrawer
 * falls back to that stored line price — so the trio renders its correct
 * per-locale price without any CartDrawer changes. Mirrors buildCoratina3LProduct.
 */
export function buildTrioProduct(
  locale: Locale = DEFAULT_LOCALE,
  title = "ATTIMO 26/27 Early Harvest Terzetto",
  imageUrl: string = TRIO_IMAGE,
): ShopifyProduct {
  const price = {
    amount: String(locale.prices.trio ?? 60),
    currencyCode: locale.currency.code,
  };
  return {
    node: {
      id: TRIO_PRODUCT_ID,
      title,
      description: "",
      handle: TRIO_HANDLE,
      // Not a known oil slug → CartDrawer renders the stored line price and the
      // bundle counts as one unit, so volume-discount tiers never trigger.
      productType: "Bundle",
      tags: ["trio", "bundle", "The Full Collection"],
      priceRange: { minVariantPrice: price },
      images: { edges: [{ node: { url: imageUrl, altText: title } }] },
      variants: {
        edges: [
          {
            node: {
              id: TRIO_VARIANT_ID,
              title: "Terzetto",
              price,
              availableForSale: true,
              selectedOptions: [],
              image: null,
            },
          },
        ],
      },
      options: [{ name: "Title", values: ["Terzetto"] }],
    },
  };
}

// Config consumed by the shared BundleProductPage.
export const TRIO_CONFIG: BundleConfig = {
  contents: TRIO_CONTENTS,
  image: TRIO_IMAGE,
  variantId: TRIO_VARIANT_ID,
  variantTitle: "Terzetto",
  buildProduct: buildTrioProduct,
  singlesTotal: trioSinglesTotal,
  priceKey: "trio",
  badge: "3 × 500 ml",
  ogName: "Terzetto",
  contentId: "trio",
  handle: TRIO_HANDLE,
  ymalHandle: "trio",
  polyphenolDisplay: "389–1094 mg/kg",
  // No manual soldOut flag: the trio goes sold-out automatically once its live
  // Shopify availability is false (Picual, a component, is out of stock). Set
  // soldOut: true only to force it off sale while real stock still exists.
  framing: {
    en: {
      title: "26/27 Early Harvest Terzetto",
      cardTitleLines: ["26/27 Early Harvest", "Terzetto"],
      subtitle: "Three groves, one harvest",
      description:
        "The full selection of our 26/27 harvest season. Three single varieties packed with flavour and personality: bold, grassy and gentle.",
      originHeadline:
        "Three single varieties from one early harvest, pressed cold, lab-tested and never blended. The same standard in every bottle.",
      singleVarietyText:
        "Three cultivars, three bottles, never a blend. Each oil is 100% one variety, pressed on its own.",
      whatsInside:
        "Three 500ml bottles: one each of Coratina d'Italia, Picual de España and Peranzana d'Italia. A litre and a half of oil in all, every drop from the same early harvest.",
      bestUses:
        "Coratina for finishing and the morning spoon, Picual for everyday cooking, Peranzana for the table. Between the three you're covered from the pan to the plate.",
      toastName: "Added the Terzetto to your cart",
      imageAlt: "The three ATTIMO single-variety olive oils: Coratina, Picual and Peranzana",
    },
    // Danish — for Gilles's review. Tagline (subtitle) especially: shape freely.
    da: {
      title: "26/27 Tidlig høst Terzetto",
      cardTitleLines: ["26/27 Tidlig høst", "Terzetto"],
      subtitle: "Tre lunde, én høst",
      description:
        "Hele udvalget fra vores 26/27-høst. Tre enkeltsorter fyldt med smag og personlighed: kraftig, grøn og mild.",
      originHeadline:
        "Tre enkeltsorter fra én tidlig høst, koldpresset, labtestet og aldrig blandet. Samme standard i hver flaske.",
      singleVarietyText:
        "Tre sorter, tre flasker, aldrig en blanding. Hver olie er 100 % én sort, presset for sig.",
      whatsInside:
        "Tre 500 ml-flasker: én af hver – Coratina d'Italia, Picual de España og Peranzana d'Italia. Halvanden liter olie i alt, hver dråbe fra samme tidlige høst.",
      bestUses:
        "Coratina til det sidste pift og morgenskeen, Picual til hverdagens madlavning, Peranzana til bordet. Med de tre er du dækket fra pande til tallerken.",
      toastName: "Terzetto er lagt i kurven",
      imageAlt: "De tre ATTIMO enkeltsorts-olivenolier: Coratina, Picual og Peranzana",
    },
    de: {
      title: "26/27 Frühe Ernte Terzetto",
      cardTitleLines: ["26/27 Frühe Ernte", "Terzetto"],
      subtitle: "Drei Haine, eine Ernte",
      description:
        "Die komplette Auswahl unserer 26/27er-Ernte. Drei sortenreine Öle voller Geschmack und Charakter: kräftig, grasig und mild.",
      originHeadline:
        "Drei sortenreine Öle aus einer frühen Ernte, kaltgepresst, laborgeprüft und niemals verschnitten. Der gleiche Standard in jeder Flasche.",
      singleVarietyText:
        "Drei Sorten, drei Flaschen, niemals ein Verschnitt. Jedes Öl ist 100 % eine Sorte, für sich gepresst.",
      whatsInside:
        "Drei 500-ml-Flaschen: je eine Coratina d'Italia, Picual de España und Peranzana d'Italia. Anderthalb Liter Öl insgesamt, jeder Tropfen aus derselben frühen Ernte.",
      bestUses:
        "Coratina zum Verfeinern und für den Morgenlöffel, Picual zum alltäglichen Kochen, Peranzana für den Tisch. Mit den dreien sind Sie von der Pfanne bis zum Teller abgedeckt.",
      toastName: "Terzetto in den Warenkorb gelegt",
      imageAlt: "Die drei sortenreinen ATTIMO-Olivenöle: Coratina, Picual und Peranzana",
    },
    fr: {
      title: "26/27 Récolte précoce Terzetto",
      cardTitleLines: ["26/27 Récolte précoce", "Terzetto"],
      subtitle: "Trois vergers, une récolte",
      description:
        "Toute la sélection de notre récolte 26/27. Trois mono-variétés pleines de goût et de caractère : puissante, herbacée et douce.",
      originHeadline:
        "Trois mono-variétés d'une même récolte précoce, pressées à froid, testées en laboratoire et jamais assemblées. La même exigence dans chaque bouteille.",
      singleVarietyText:
        "Trois variétés, trois bouteilles, jamais d'assemblage. Chaque huile est 100 % mono-variété, pressée à part.",
      whatsInside:
        "Trois bouteilles de 500 ml : une de chaque — Coratina d'Italia, Picual de España et Peranzana d'Italia. Un litre et demi d'huile en tout, chaque goutte de la même récolte précoce.",
      bestUses:
        "La Coratina pour la finition et la cuillère du matin, la Picual pour la cuisine de tous les jours, la Peranzana pour la table. À elles trois, vous êtes couvert de la poêle à l'assiette.",
      toastName: "Terzetto ajouté au panier",
      imageAlt: "Les trois huiles d'olive mono-variétés ATTIMO : Coratina, Picual et Peranzana",
    },
    nl: {
      title: "26/27 Vroege oogst Terzetto",
      cardTitleLines: ["26/27 Vroege oogst", "Terzetto"],
      subtitle: "Drie gaarden, één oogst",
      description:
        "De volledige selectie uit onze 26/27-oogst. Drie enkelvoudige variëteiten vol smaak en karakter: krachtig, grazig en zacht.",
      originHeadline:
        "Drie enkele variëteiten uit één vroege oogst, koudgeperst, labgetest en nooit gemengd. Dezelfde standaard in elke fles.",
      singleVarietyText:
        "Drie variëteiten, drie flessen, nooit een melange. Elke olie is 100% één variëteit, apart geperst.",
      whatsInside:
        "Drie flessen van 500 ml: één van elk — Coratina d'Italia, Picual de España en Peranzana d'Italia. Anderhalve liter olie in totaal, elke druppel uit dezelfde vroege oogst.",
      bestUses:
        "Coratina om af te maken en voor de ochtendlepel, Picual voor het dagelijkse koken, Peranzana voor de tafel. Met z'n drieën ben je gedekt van pan tot bord.",
      toastName: "Terzetto toegevoegd aan je winkelmandje",
      imageAlt: "De drie enkelvoudige ATTIMO-olijfoliën: Coratina, Picual en Peranzana",
    },
    sv: {
      title: "26/27 Tidig skörd Terzetto",
      cardTitleLines: ["26/27 Tidig skörd", "Terzetto"],
      subtitle: "Tre lundar, en skörd",
      description:
        "Hela urvalet från vår 26/27-skörd. Tre ensorter fyllda med smak och personlighet: kraftig, grön och mild.",
      originHeadline:
        "Tre ensorter från en tidig skörd, kallpressade, labbtestade och aldrig blandade. Samma standard i varje flaska.",
      singleVarietyText:
        "Tre sorter, tre flaskor, aldrig en blandning. Varje olja är 100 % en sort, pressad för sig.",
      whatsInside:
        "Tre flaskor på 500 ml: en av varje — Coratina d'Italia, Picual de España och Peranzana d'Italia. Halvannan liter olja totalt, varje droppe från samma tidiga skörd.",
      bestUses:
        "Coratina för finish och morgonskeden, Picual för vardagsmaten, Peranzana för bordet. Med de tre är du täckt från panna till tallrik.",
      toastName: "Terzetto tillagd i varukorgen",
      imageAlt: "De tre ensorts ATTIMO-olivoljorna: Coratina, Picual och Peranzana",
    },
    pl: {
      title: "26/27 Wczesny zbiór Terzetto",
      cardTitleLines: ["26/27 Wczesny zbiór", "Terzetto"],
      subtitle: "Trzy gaje, jeden zbiór",
      description:
        "Pełna gama z naszego zbioru 26/27. Trzy jednoodmianowe oliwy pełne smaku i charakteru: intensywna, trawiasta i łagodna.",
      originHeadline:
        "Trzy jednoodmianowe oliwy z jednego wczesnego zbioru, tłoczone na zimno, badane w laboratorium i nigdy niemieszane. Ten sam standard w każdej butelce.",
      singleVarietyText:
        "Trzy odmiany, trzy butelki, żadnych mieszanek. Każda oliwa to w 100% jedna odmiana, tłoczona osobno.",
      whatsInside:
        "Trzy butelki po 500 ml, po jednej z każdej odmiany: Coratina d'Italia, Picual de España i Peranzana d'Italia. Razem półtora litra oliwy, każda kropla z tego samego wczesnego zbioru.",
      bestUses:
        "Coratina na wykończenie i na poranną łyżkę, Picual do codziennego gotowania, Peranzana na stół. Te trzy wystarczą ci od patelni po talerz.",
      toastName: "Terzetto dodane do koszyka",
      imageAlt: "Trzy jednoodmianowe oliwy z oliwek ATTIMO: Coratina, Picual i Peranzana",
    },
    cs: {
      title: "26/27 Raná sklizeň Terzetto",
      cardTitleLines: ["26/27 Raná sklizeň", "Terzetto"],
      subtitle: "Tři háje, jedna sklizeň",
      description:
        "Celý výběr z naší sklizně 26/27. Tři jednoodrůdové oleje plné chuti a charakteru: výrazný, travnatý a jemný.",
      originHeadline:
        "Tři jednoodrůdové oleje z jedné rané sklizně, lisované za studena, laboratorně testované a nikdy nemíchané. Stejný standard v každé lahvi.",
      singleVarietyText:
        "Tři odrůdy, tři lahve, žádné směsi. Každý olej je stoprocentně jednoodrůdový a lisuje se zvlášť.",
      whatsInside:
        "Tři lahve po 500 ml, od každé odrůdy jedna: Coratina d'Italia, Picual de España a Peranzana d'Italia. Celkem jeden a půl litru oleje, každá kapka z téže rané sklizně.",
      bestUses:
        "Coratina na dochucení a na ranní lžičku, Picual na každodenní vaření, Peranzana na stůl. S těmito třemi máš pokryto všechno od pánve po talíř.",
      toastName: "Terzetto je v košíku",
      imageAlt: "Tři jednoodrůdové olivové oleje ATTIMO: Coratina, Picual a Peranzana",
    },
    it: {
      title: "Terzetto raccolta anticipata 26/27",
      cardTitleLines: ["Raccolta anticipata 26/27", "Terzetto"],
      subtitle: "Tre oliveti, una raccolta",
      description:
        "La selezione completa della nostra raccolta 26/27. Tre monocultivar ricchi di sapore e personalità: deciso, erbaceo e delicato.",
      originHeadline:
        "Tre monocultivar della stessa raccolta anticipata, estratti a freddo, analizzati in laboratorio e mai miscelati. Lo stesso standard in ogni bottiglia.",
      singleVarietyText:
        "Tre cultivar, tre bottiglie, nessun blend. Ogni olio è 100% di una sola varietà, estratto separatamente.",
      whatsInside:
        "Tre bottiglie da 500 ml, una per varietà: Coratina d'Italia, Picual de España e Peranzana d'Italia. In tutto un litro e mezzo di olio, fino all'ultima goccia dalla stessa raccolta anticipata.",
      bestUses:
        "Coratina a crudo e per il cucchiaio del mattino, Picual per la cucina di ogni giorno, Peranzana per la tavola. Con tutti e tre hai l'olio giusto dalla padella al piatto.",
      toastName: "Terzetto aggiunto al carrello",
      imageAlt: "I tre oli extravergini monocultivar ATTIMO: Coratina, Picual e Peranzana",
    },
  },
};
