import type { ShopifyProduct } from "@/lib/shopify";
import { DEFAULT_LOCALE, currentPrice, type Locale } from "@/lib/i18n/config";
import type { BundleConfig } from "@/lib/bundleTypes";
import { TRIO_CONTENTS } from "@/lib/trioBundle";

// The Duo (Coratina + Peranzana) is a SEPARATE Shopify product, same pattern as
// the trio / 3L box (hardcoded ids; DRAFT until published to Storefront).
//
// BEFORE PUBLISHING: set fixed price-list overrides on the duo product for
// Denmark (330 DKK) and Sweden (500 SEK) so checkout matches the hardcoded
// per-locale prices in i18n/config.ts, or Shopify FX will drift them apart.
// Native Shopify bundle (components: Coratina + Peranzana). Inventory derives
// from the scarcest component; buying it decrements each single.
export const DUO_PRODUCT_ID = "gid://shopify/Product/15859718127999";
export const DUO_VARIANT_ID = "gid://shopify/ProductVariant/58273031389567";
export const DUO_HANDLE = "attimo-early-harvest-25-italian-duo";

// Real styled duo shot (Coratina + Peranzana).
export const DUO_IMAGE = "/duo-collection.webp";

// Reuse the single source of oil data; the duo is Coratina + Peranzana.
export const DUO_CONTENTS = TRIO_CONTENTS.filter(
  (c) => c.handle === "coratina" || c.handle === "peranzana",
);

export function duoSinglesTotal(locale: Locale = DEFAULT_LOCALE): number {
  return currentPrice(locale, "coratina") + currentPrice(locale, "peranzana");
}

export function buildDuoProduct(
  locale: Locale = DEFAULT_LOCALE,
  title = "ATTIMO 26/27 Early Harvest Duetto",
  imageUrl: string = DUO_IMAGE,
): ShopifyProduct {
  const price = {
    amount: String(locale.prices.duo ?? 42),
    currencyCode: locale.currency.code,
  };
  return {
    node: {
      id: DUO_PRODUCT_ID,
      title,
      description: "",
      handle: DUO_HANDLE,
      productType: "Bundle",
      tags: ["duo", "bundle"],
      priceRange: { minVariantPrice: price },
      images: { edges: [{ node: { url: imageUrl, altText: title } }] },
      variants: {
        edges: [
          {
            node: {
              id: DUO_VARIANT_ID,
              title: "Duetto",
              price,
              availableForSale: true,
              selectedOptions: [],
              image: null,
            },
          },
        ],
      },
      options: [{ name: "Title", values: ["Duetto"] }],
    },
  };
}

export const DUO_CONFIG: BundleConfig = {
  contents: DUO_CONTENTS,
  image: DUO_IMAGE,
  variantId: DUO_VARIANT_ID,
  variantTitle: "Duetto",
  buildProduct: buildDuoProduct,
  singlesTotal: duoSinglesTotal,
  priceKey: "duo",
  badge: "2 × 500 ml",
  ogName: "Duetto",
  contentId: "duo",
  handle: DUO_HANDLE,
  ymalHandle: "duo",
  polyphenolDisplay: "598–1094 mg/kg",
  framing: {
    en: {
      title: "26/27 Early Harvest Duetto",
      cardTitleLines: ["26/27 Early Harvest", "Duetto"],
      subtitle: "Two groves, one harvest",
      description:
        "The Italian pair from our 26/27 harvest season. Two single varieties with opposite characters: bold and gentle.",
      originHeadline:
        "Two single varieties from one early harvest, pressed cold, lab-tested and never blended. The same standard in every bottle.",
      singleVarietyText:
        "Two cultivars, two bottles, never a blend. Each oil is 100% one variety, pressed on its own.",
      whatsInside:
        "Two 500ml bottles: Coratina d'Italia and Peranzana d'Italia. A litre of oil in all, both from the same early harvest.",
      bestUses:
        "Coratina for finishing and the morning spoon, Peranzana for the everyday table. Two oils covering both ends of the range.",
      toastName: "Added the Duetto to your cart",
      imageAlt: "ATTIMO Coratina and Peranzana single-variety olive oils",
    },
    // Danish — for Gilles's review. Tagline (subtitle) especially: shape freely.
    da: {
      title: "26/27 Tidlig høst Duetto",
      cardTitleLines: ["26/27 Tidlig høst", "Duetto"],
      subtitle: "To lunde, én høst",
      description:
        "Det italienske par fra vores 26/27-høst. To enkeltsorter med modsatte karakterer: kraftig og mild.",
      originHeadline:
        "To enkeltsorter fra én tidlig høst, koldpresset, labtestet og aldrig blandet. Samme standard i hver flaske.",
      singleVarietyText:
        "To sorter, to flasker, aldrig en blanding. Hver olie er 100 % én sort, presset for sig.",
      whatsInside:
        "To 500 ml-flasker: Coratina d'Italia og Peranzana d'Italia. En liter olie i alt, begge fra samme tidlige høst.",
      bestUses:
        "Coratina til det sidste pift og morgenskeen, Peranzana til det daglige bord. To olier, der dækker begge ender af skalaen.",
      toastName: "Duetto er lagt i kurven",
      imageAlt: "ATTIMO Coratina og Peranzana enkeltsorts-olivenolier",
    },
    de: {
      title: "26/27 Frühe Ernte Duetto",
      cardTitleLines: ["26/27 Frühe Ernte", "Duetto"],
      subtitle: "Zwei Haine, eine Ernte",
      description:
        "Das italienische Paar unserer 26/27er-Ernte. Zwei sortenreine Öle mit gegensätzlichem Charakter: kräftig und mild.",
      originHeadline:
        "Zwei sortenreine Öle aus einer frühen Ernte, kaltgepresst, laborgeprüft und niemals verschnitten. Der gleiche Standard in jeder Flasche.",
      singleVarietyText:
        "Zwei Sorten, zwei Flaschen, niemals ein Verschnitt. Jedes Öl ist 100 % eine Sorte, für sich gepresst.",
      whatsInside:
        "Zwei 500-ml-Flaschen: Coratina d'Italia und Peranzana d'Italia. Ein Liter Öl insgesamt, beide aus derselben frühen Ernte.",
      bestUses:
        "Coratina zum Verfeinern und für den Morgenlöffel, Peranzana für den täglichen Tisch. Zwei Öle, die beide Enden der Bandbreite abdecken.",
      toastName: "Duetto in den Warenkorb gelegt",
      imageAlt: "Sortenreine ATTIMO-Olivenöle Coratina und Peranzana",
    },
    fr: {
      title: "26/27 Récolte précoce Duetto",
      cardTitleLines: ["26/27 Récolte précoce", "Duetto"],
      subtitle: "Deux vergers, une récolte",
      description:
        "Le duo italien de notre récolte 26/27. Deux mono-variétés aux caractères opposés : puissante et douce.",
      originHeadline:
        "Deux mono-variétés d'une même récolte précoce, pressées à froid, testées en laboratoire et jamais assemblées. La même exigence dans chaque bouteille.",
      singleVarietyText:
        "Deux variétés, deux bouteilles, jamais d'assemblage. Chaque huile est 100 % mono-variété, pressée à part.",
      whatsInside:
        "Deux bouteilles de 500 ml : Coratina d'Italia et Peranzana d'Italia. Un litre d'huile en tout, toutes deux de la même récolte précoce.",
      bestUses:
        "La Coratina pour la finition et la cuillère du matin, la Peranzana pour la table de tous les jours. Deux huiles qui couvrent les deux extrêmes de la gamme.",
      toastName: "Duetto ajouté au panier",
      imageAlt: "Huiles d'olive mono-variétés ATTIMO Coratina et Peranzana",
    },
    nl: {
      title: "26/27 Vroege oogst Duetto",
      cardTitleLines: ["26/27 Vroege oogst", "Duetto"],
      subtitle: "Twee gaarden, één oogst",
      description:
        "Het Italiaanse paar uit onze 26/27-oogst. Twee enkelvoudige variëteiten met tegengestelde karakters: krachtig en zacht.",
      originHeadline:
        "Twee enkele variëteiten uit één vroege oogst, koudgeperst, labgetest en nooit gemengd. Dezelfde standaard in elke fles.",
      singleVarietyText:
        "Twee variëteiten, twee flessen, nooit een melange. Elke olie is 100% één variëteit, apart geperst.",
      whatsInside:
        "Twee flessen van 500 ml: Coratina d'Italia en Peranzana d'Italia. Eén liter olie in totaal, beide uit dezelfde vroege oogst.",
      bestUses:
        "Coratina om af te maken en voor de ochtendlepel, Peranzana voor de dagelijkse tafel. Twee oliën die beide uiteinden van het spectrum dekken.",
      toastName: "Duetto toegevoegd aan je winkelmandje",
      imageAlt: "Enkelvoudige ATTIMO-olijfoliën Coratina en Peranzana",
    },
    sv: {
      title: "26/27 Tidig skörd Duetto",
      cardTitleLines: ["26/27 Tidig skörd", "Duetto"],
      subtitle: "Två lundar, en skörd",
      description:
        "Det italienska paret från vår 26/27-skörd. Två ensorter med motsatta karaktärer: kraftig och mild.",
      originHeadline:
        "Två ensorter från en tidig skörd, kallpressade, labbtestade och aldrig blandade. Samma standard i varje flaska.",
      singleVarietyText:
        "Två sorter, två flaskor, aldrig en blandning. Varje olja är 100 % en sort, pressad för sig.",
      whatsInside:
        "Två flaskor på 500 ml: Coratina d'Italia och Peranzana d'Italia. En liter olja totalt, båda från samma tidiga skörd.",
      bestUses:
        "Coratina för finish och morgonskeden, Peranzana för det dagliga bordet. Två oljor som täcker båda ändarna av skalan.",
      toastName: "Duetto tillagd i varukorgen",
      imageAlt: "Ensorts ATTIMO-olivoljor Coratina och Peranzana",
    },
    pl: {
      title: "26/27 Wczesny zbiór Duetto",
      cardTitleLines: ["26/27 Wczesny zbiór", "Duetto"],
      subtitle: "Dwa gaje, jeden zbiór",
      description:
        "Włoska para z naszego zbioru 26/27. Dwie jednoodmianowe oliwy o przeciwnych charakterach: intensywna i łagodna.",
      originHeadline:
        "Dwie jednoodmianowe oliwy z jednego wczesnego zbioru, tłoczone na zimno, badane w laboratorium i nigdy niemieszane. Ten sam standard w każdej butelce.",
      singleVarietyText:
        "Dwie odmiany, dwie butelki, żadnych mieszanek. Każda oliwa to w 100% jedna odmiana, tłoczona osobno.",
      whatsInside:
        "Dwie butelki po 500 ml: Coratina d'Italia i Peranzana d'Italia. Razem litr oliwy, obie z tego samego wczesnego zbioru.",
      bestUses:
        "Coratina na wykończenie i na poranną łyżkę, Peranzana na codzienny stół. Dwie oliwy z dwóch krańców skali smaku.",
      toastName: "Duetto dodane do koszyka",
      imageAlt: "Jednoodmianowe oliwy z oliwek ATTIMO Coratina i Peranzana",
    },
    cs: {
      title: "26/27 Raná sklizeň Duetto",
      cardTitleLines: ["26/27 Raná sklizeň", "Duetto"],
      subtitle: "Dva háje, jedna sklizeň",
      description:
        "Italská dvojice z naší sklizně 26/27. Dva jednoodrůdové oleje s opačným charakterem: výrazný a jemný.",
      originHeadline:
        "Dva jednoodrůdové oleje z jedné rané sklizně, lisované za studena, laboratorně testované a nikdy nemíchané. Stejný standard v každé lahvi.",
      singleVarietyText:
        "Dvě odrůdy, dvě lahve, žádné směsi. Každý olej je stoprocentně jednoodrůdový a lisuje se zvlášť.",
      whatsInside:
        "Dvě lahve po 500 ml: Coratina d'Italia a Peranzana d'Italia. Celkem litr oleje, oba z téže rané sklizně.",
      bestUses:
        "Coratina na dochucení a na ranní lžičku, Peranzana na každodenní stůl. Dva oleje z obou konců chuťové škály.",
      toastName: "Duetto je v košíku",
      imageAlt: "Jednoodrůdové olivové oleje ATTIMO Coratina a Peranzana",
    },
    it: {
      title: "Duetto raccolta anticipata 26/27",
      cardTitleLines: ["Raccolta anticipata 26/27", "Duetto"],
      subtitle: "Due oliveti, una raccolta",
      description:
        "La coppia italiana della nostra raccolta 26/27. Due monocultivar dal carattere opposto: uno deciso, l'altro delicato.",
      originHeadline:
        "Due monocultivar della stessa raccolta anticipata, estratti a freddo, analizzati in laboratorio e mai miscelati. Lo stesso standard in ogni bottiglia.",
      singleVarietyText:
        "Due cultivar, due bottiglie, nessun blend. Ogni olio è 100% di una sola varietà, estratto separatamente.",
      whatsInside:
        "Due bottiglie da 500 ml: Coratina d'Italia e Peranzana d'Italia. In tutto un litro di olio, dalla stessa raccolta anticipata.",
      bestUses:
        "Coratina a crudo e per il cucchiaio del mattino, Peranzana per la tavola di ogni giorno. Due oli che coprono i due estremi della gamma.",
      toastName: "Duetto aggiunto al carrello",
      imageAlt: "Oli extravergini monocultivar ATTIMO Coratina e Peranzana",
    },
  },
};
