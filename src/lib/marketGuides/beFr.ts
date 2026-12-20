import type { MarketGuideContent, ShipEvidence } from "./types";

// Shipping evidence per Index entry id, Belgium (French page). Rechecked on each seller's own
// shipping or product page on 2026-12-20; "not stated" means the page did not
// say, and a fact that could not be confirmed is left out. Ids are the
// latest-harvest entries of src/content/polyphenol-index/*.yaml (the page loads
// getIndexEntries({ latest: true })).
export const BE_FR_SHIPPING: Record<string, ShipEvidence> = {
  "the-governor-limited-2627": { ships: "yes", basis: "EU-wide statement", route: "retailer", seller: "The Olivest", days: "3 à 6 jours ouvrables", cost: "not stated", free_from: "349 €", quote: "Free shipping for orders in Europe more than €349 EUR (vat included) delivered via DHL Economy shipping method.", source_url: "https://theolivest.com/policies/shipping-policy", checked: "2026-12-20", notes: "La boutique du producteur ne livre qu'au Royaume-Uni ; la boutique grecque The Olivest livre en Europe, DHL Express en 3 à 6 jours ouvrables, frais calculés au paiement" },
  "olvlimits-green-machine-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "2 à 6 jours ouvrables", cost: "not stated", free_from: "50 €", quote: "European Union (EU): 2 to 6 business days", source_url: "https://www.sourceknown.com/en-be/policies/shipping-policy", checked: "2026-12-20", notes: "OlvLimits s'appelle désormais SOURCE KNOWN ; expédie depuis les Pays-Bas, la Belgique n'est pas nommée, UE en 2 à 6 jours ouvrables" },
  "pj-kabos-phenolic-shot-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratuit", quote: "Free EU shipping on all orders!", source_url: "https://www.pjkabos.gr/policies/shipping-policy", checked: "2026-12-20", notes: "Livraison gratuite dans l'UE ; délai non indiqué" },
  "fratelli-carbone-deciso-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "15 €", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Expédie depuis le moulin en Basilicate ; 15 € vers l'UE, délai vers l'UE non indiqué" },
  "fratelli-carbone-equilibrato-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "15 €", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Même boutique et mêmes conditions que le Deciso" },
  "blueprint-snake-oil": { ships: "yes", basis: "lists country", route: "retailer", seller: "BONO", days: "le lendemain", cost: "4,95 €", free_from: "35 €", quote: "Voor België geldt: bestel voor 23:30 uur, en ontvang je producten de volgende dag.", source_url: "https://support.bono.nl/nl/articles/8979368-wat-is-jullie-levertijd", checked: "2026-12-20", notes: "Via BONO, partenaire européen officiel de Blueprint ; commandé avant 23 h 30, livré le lendemain" },
  "rapunzel-polyphenolia": { ships: "yes", basis: "lists country", route: "retailer", seller: "Piccantino", days: "3 jours ouvrables", cost: "6,90 €", free_from: "54,90 €", quote: "Belgium: Free standard delivery from € 54,90", source_url: "https://www.piccantino.com/rapunzel/organic-extra-virgin-polyphenolia-olive-oil", checked: "2026-12-20", notes: "La boutique de Rapunzel ne livre qu'en Allemagne et en Autriche ; via la boutique autrichienne Piccantino, flacon de 250 ml à 12,52 €" },
  "oro-del-desierto-picual": { ships: "yes", basis: "lists country", route: "retailer", seller: "Oliva Oliva", days: "not stated", cost: "11,50 € HTVA", quote: "Belgium, France, Luxembourg, Monaco, Netherlands", source_url: "https://olivaoliva.com/en/content/9-shipping-costs", checked: "2026-12-20", notes: "Via l'épicerie fine espagnole Oliva Oliva ; la Belgique figure dans sa zone d'expédition S, délai non indiqué" },
  "pamako-monovarietal": { ships: "yes", basis: "EU-wide statement", route: "webshop", seller: "Pamako UK", days: "not stated", cost: "£19.99", quote: "EU delivery is £19.99.", source_url: "https://www.pamako.co.uk/", checked: "2026-12-20", notes: "Le site grec n'a pas de boutique ; la boutique britannique de Pamako livre dans l'UE pour 19,99 £" },
  "morocco-gold": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratuit", quote: "Standard delivery within the USA, Canada, Australia, Europe & UK – Free", source_url: "https://morocco-gold.com/shop/morocco-gold-extra-virgin-olive-oil/", checked: "2026-12-20", notes: "Livraison standard gratuite vers l'Europe ; délai non indiqué par pays" },
  "olive-oil-club-picholine": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", free_from: "100 €", quote: "We ship all over Europe - Free delivery above €100", source_url: "https://oliveoilclub.myshopify.com/", checked: "2026-12-20", notes: "Expédie dans toute l'Europe, livraison offerte dès 100 € ; frais en dessous et délai non indiqués" },
  "deliba-ottobratico": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", quote: "Orders to supported destinations in Europe and the United Kingdom are fulfilled from Italy", source_url: "https://delibaoliveoil.com/policies/shipping-policy", checked: "2026-12-20", notes: "Livre en Europe depuis l'Italie ; pays, frais et délai visibles seulement au paiement" },
  "olio-intini-coratina": { ships: "not stated", basis: "none", route: "request", days: "not stated", cost: "not stated", quote: "Per spedizioni all'estero o richieste particolari compilate il form contatti e cercheremo di soddisfare le vostre esigenze.", source_url: "https://oliointini.it/prodotto/coratina/", checked: "2026-12-20", notes: "Étranger sur demande via le formulaire de contact" },
  "marina-palusci-novus-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Op dit moment verzenden wij uitsluitend binnen Nederland.", source_url: "https://olijfoliemarkt.nl/policies/shipping-policy", checked: "2026-12-20", notes: "Le bandeau d'Olijfoliemarkt cite la Belgique, sa politique d'expédition seulement les Pays-Bas ; livraison en Belgique non confirmée" },
  "laconiko-zoi-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "", source_url: "https://laconiko.com/", checked: "2026-12-20", notes: "Boutique aux États-Unis sans politique d'expédition sur le site ; livraison en Belgique non confirmée" },
  "olivea-ultra-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Olive oil ships within the US only.", source_url: "https://www.myolivea.com/pages/llms-full-txt", checked: "2026-12-20", notes: "Huile d'olive livrée uniquement aux États-Unis" },
  "kyoord-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Kyoord is currently shipping to addresses in the United States and Canada.", source_url: "https://kyoord.com/policies/shipping-policy", checked: "2026-12-20", notes: "États-Unis et Canada uniquement" },
  "oleum-crete-koroneiki": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Free delivery on all UAE orders.", source_url: "https://oleumcrete.ae/policies/shipping-policy", checked: "2026-12-20", notes: "Émirats arabes unis uniquement" },
  "sakellaropoulos-fyllikon": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Telephone Orders 6932309909", source_url: "https://www.bioarmonia.gr/products", checked: "2026-12-20", notes: "Commande par téléphone en Grèce uniquement" },
};

export const beFr: MarketGuideContent = {
  lang: "fr",
  slug: "/fr/huile-olive-riche-polyphenols-acheter-belgique",
  market: "Belgique",
  country: "Belgium",
  daysUnit: "jours ouvrables",
  siblings: [{ href: "/nl/polyfenolrijke-olijfolie-kopen-belgie", label: "In het Nederlands →" }, { href: "/fr/huile-olive-riche-polyphenols-acheter-france", label: "Vous achetez en France ? Voir le guide français →" }],
  hreflangs: [{ hreflang: "nl-BE", href: "https://attimo-oil.com/nl/polyfenolrijke-olijfolie-kopen-belgie" }, { hreflang: "fr-BE", href: "https://attimo-oil.com/fr/huile-olive-riche-polyphenols-acheter-belgique" }],
  updated: "20 décembre 2026",
  meta: {
    title: "Acheter de l'huile d'olive riche en polyphénols en Belgique | ATTIMO",
    description: "Guide d'achat de l'huile d'olive riche en polyphénols en Belgique. Quelles huiles vous pouvez y acheter, quel est leur taux de polyphénols et comment il a été mesuré, et ce que coûte la livraison en Belgique. Mis à jour le {updated}.",
  },
  nav: { glance: "Huiles", criteria: "Critères", table: "Comparatif", oils: "Par huile", number: "Le chiffre", faq: "FAQ" },
  hero: {
    eyebrow: "Guide d'achat · Belgique",
    h1: "Acheter de l'huile d'olive riche en polyphénols en Belgique",
    lead: "Toutes les huiles d'olive riches en polyphénols que vous pouvez commander en Belgique, comparées sur les polyphénols, le prix et la livraison.",
    cta: "Voir les huiles",
    ctaSecondary: "Ce qu'il faut vérifier",
    updatedLabel: "Mis à jour le",
    checkedLine: "Informations tirées du site de chaque producteur",
  },
  glance: {
    eyebrow: "",
    h2: "{n} huiles au taux de polyphénols publié",
    introPre: "Les plus riches en oléocanthal et oléacéine en premier, comme dans l'",
    introLink: "Index des polyphénols",
    introPost: ". Ce sont les deux polyphénols les mieux étudiés. Les laboratoires les mesurent de la même façon, quelle que soit leur méthode. Les huiles qui ne publient qu'un total figurent en fin de liste.",
    labels: { value: "€ pour 100 mg d'oléocanthal + oléacéine", attimoName: "ATTIMO Coratina", attimoSub: "Marque belge · aussi Peranzana et Picual", price: "Prix", priceNote: "prix du producteur, {verified}", method: "Mesuré par", methodLink: "qu'est-ce que cela veut dire ?", compounds: "Oléocanthal + oléacéine", total: "Polyphénols totaux", buy: "Acheter", cost: "Frais de port", days: "Livraison", source: "Source", notStated: "non indiqué", attimoAlso: "Aussi {peranzana} et {picual}" },
  },
  criteria: {
    eyebrow: "Ce qu'il faut vérifier",
    h2: "Une bonne huile riche en polyphénols affiche sa date de récolte, son rapport de laboratoire, sa méthode de mesure et ses conditions de livraison",
    intro: "",
    items: [
      { key: "report", title: "Un rapport de laboratoire que vous pouvez ouvrir", text: "Les polyphénols sont les composés qui rendent l'huile d'olive amère et poivrée. La plupart de ses effets sur la santé étudiés par la recherche viennent d'eux. Un chiffre sur une étiquette est une affirmation. Un rapport qui porte le nom du laboratoire vous permet de la vérifier.", weight: 30, icon: "/icons/flask.svg" },
      { key: "delivery", title: "Livraison dans votre pays", text: "Beaucoup de marques d'huile riche en polyphénols ne vendent qu'aux États-Unis. Le site du vendeur doit nommer votre pays, ou indiquer qu'il livre dans toute l'UE, avec les frais et le délai de livraison.", weight: 30, icon: "/icons/branch-2.svg" },
      { key: "method", title: "La méthode de mesure à côté du chiffre", text: "Les laboratoires mesurent les polyphénols de différentes façons. La même huile peut afficher 20 à 48 % de plus avec une méthode qu'avec une autre, si bien qu'un chiffre sans sa méthode ne peut pas être comparé.", weight: 20, icon: "/icons/olive.svg" },
      { key: "origin", title: "Une date de récolte et une variété nommée", text: "Les polyphénols baissent dès le jour du pressage : la date de récolte vous dit donc combien il en reste. L'huile de supermarché en indique rarement une, parce qu'elle mélange des huiles de plusieurs récoltes.", weight: 20, icon: "/icons/basket-2.svg" },
    ],
  },
  table: {
    eyebrow: "Comparatif",
    h2: "Comparez les huiles sur les polyphénols, le prix et la livraison",
    intro: "Cliquez sur une colonne pour trier le tableau. Cliquez sur une huile pour ouvrir sa fiche.",
    footnotes: [
      "Polyphénols en mg/kg, d'après le rapport de laboratoire de chaque producteur.",
      "Les prix sont ceux du producteur, relevés en {verified}. Les prix en dollars et en livres sont convertis en euros au taux de la Banque centrale européenne.",
      "Frais de livraison tels qu'indiqués sur le site du vendeur le {checked}.",
    ],
    cols: { oil: "Huile", compounds: "Oléocanthal + oléacéine", total: "Polyphénols totaux", method: "Méthode de mesure", price: "Prix pour 500 ml", value: "Prix pour 100 mg d'oléocanthal + oléacéine", buy: "Comment acheter en Belgique", days: "Livraison", score: "Score" },
    buy: { webshop: "Boutique en ligne, livre en Belgique", webshopEu: "Boutique en ligne, livre dans toute l'UE", webshopWorld: "Boutique en ligne, livre à l'international", retailer: "Via un magasin", distributor: "Via un distributeur", request: "Sur demande" },
    footnote: "mg/kg. Informations de livraison lues sur le site de chaque vendeur le {checked} ; la phrase se trouve derrière le lien source. Les taux de polyphénols viennent de l'Index des polyphénols, où chaque chiffre renvoie à son rapport. Les prix sont ceux du producteur, relevés en {verified}.",
    links: {
      index: { title: "L'Index des polyphénols", text: "Chaque huile d'olive au monde qui publie un taux de polyphénols, sur une seule page, classée selon les deux composés principaux." },
      methods: { title: "Pourquoi les méthodes diffèrent", text: "HPLC, NMR et Folin-Ciocalteu donnent des chiffres différents pour la même huile. Ce que chaque méthode mesure, et ce que vous pouvez comparer." },
    },
  },
  oils: {
    eyebrow: "Par huile",
    h2: "Ce que chaque huile montre et ne montre pas",
    intro: "Les mêmes quatre critères, détaillés huile par huile. Les plus et les moins viennent directement de ce que le producteur publie.",
    labels: { score: "Score", pros: "Plus", cons: "Moins", forWho: "Pour qui", standsOut: "Pourquoi elle se distingue", buy: "Acheter", price: "Prix", source: "Source", priceOnSite: "non indiqué" },
    pros: { report: "Rapport de laboratoire en ligne", hplc: "Oléocanthal et oléacéine rapportés séparément", method: "Méthode indiquée", origin: "Variété et récolte indiquées", shipsNl: "Livre en Belgique, {days}", shipsEu: "Livre dans toute l'UE" },
    cons: { nmr: "Total mesuré par NMR : compte une longue liste de composés phénoliques à leur poids entier, molécules dérivées lourdes comprises, et ressort 20 à 48 % plus haut que la HPLC pour la même huile. Comparez sur oléocanthal + oléacéine.", shipping: "Livraison {cost}", shippingFree: "Livraison {cost}, gratuite à partir de {free}", noReport: "Aucun rapport à ouvrir", noMethod: "Méthode non indiquée", totalOnly: "Seulement un total, sans composés séparés", noDays: "Délai de livraison en Belgique non indiqué", nlNotNamed: "La Belgique n'est pas nommée séparément", noOrigin: "Variété ou récolte non indiquée" },
    perOil: {
      "attimo-coratina-2627": { forWho: "Pour qui prend l'huile d'olive en shot quotidien, ou veut une huile puissante, amère et poivrée pour finir un plat.", standsOut: "Certifiée bio. Le rapport, la méthode, la variété et la date de récolte sont tous en ligne." },
      "the-governor-limited-2627": { standsOut: "Lianolia d'Agios Mattheos à Corfou, pressée dans le moulin de The Governor. Le certificat 2026/27 indique le mois de récolte, la date de production et le moulin." },
      "olvlimits-green-machine-2627": { forWho: "Pour qui veut la bouteille vite : marque néerlandaise, livraison dans l'UE en 2 à 6 jours ouvrables.", standsOut: "OlvLimits s'appelle SOURCE KNOWN depuis 2026. Une marque néerlandaise qui embouteille de la Coratina des Pouilles récoltée tôt. Le certificat 2026/27 indique un total de 1.733 par NMR, dont les deux composés principaux font environ un sixième." },
      "pj-kabos-phenolic-shot-2627": { standsOut: "Le chiffre 2026/27, 818 mg/kg par HPLC, figure dans le texte du produit, sans document ni composés. Pour 2025/26, la même huile affichait 1.473 par NMR et 995 par HPLC." },
      "fratelli-carbone-deciso-2627": { standsOut: "Une Coratina de l'intérieur de la Basilicate, pressée le 16 octobre 2026 et vendue en cartons de six bouteilles de 75 cl." },
      "fratelli-carbone-equilibrato-2627": { standsOut: "Un assemblage de Peranzana, de Favolosa et d'une troisième variété que le producteur écrit Coriana, chacune pressée séparément puis assemblée. Le rapport d'analyse n'indique pas d'année de récolte et date du 6 novembre 2026." },
    },
  },
  number: {
    eyebrow: "Le chiffre",
    h2: "Comment lire un taux de polyphénols",
    intro: "Un taux de polyphénols correspond aux milligrammes de polyphénols contenus dans un kilo d'huile. Deux choses déterminent ce qu'il signifie : quels composés ont été comptés, et comment.",
    steps: [
      { title: "Le total additionne des dizaines de composés", text: "Deux d'entre eux, l'oléocanthal et l'oléacéine, sont les mieux étudiés. L'oléocanthal provoque le picotement poivré au fond de la gorge." },
      { title: "La méthode de mesure change le total", text: "La NMR compte une liste de composés plus longue que la HPLC, et affiche donc un chiffre plus élevé pour la même huile. Les deux chiffres sont justes." },
      { title: "L'oléocanthal et l'oléacéine se comparent d'une méthode à l'autre", text: "Les laboratoires mesurent ces deux composés de la même façon, à environ 10 % près. Ils sont donc la base la plus juste pour comparer des huiles analysées avec des méthodes différentes." },
    ],
    cta: "Comment fonctionne chaque méthode de mesure",
    visual: { title: "Des méthodes différentes donnent des taux de polyphénols différents", caption: "Les deux totaux et le chiffre oléocanthal + oléacéine viennent des deux certificats publiés par le producteur pour la même huile.", compounds: "Oléocanthal + oléacéine, NMR" },
  },
  avoid: {
    eyebrow: "Ce qu'il faut laisser en rayon",
    h2: "Quatre signes pour reposer une bouteille",
    items: [
      { title: "Pas de date de récolte", text: "Une date de péremption seule ne vous dit pas quel âge a l'huile." },
      { title: "\"Riche en polyphénols\" sans chiffre", text: "Sans milligrammes par kilo, l'affirmation ne peut être ni vérifiée ni comparée." },
      { title: "Un chiffre sans méthode ni rapport", text: "Vous ne pouvez ni le comparer à d'autres huiles ni le vérifier." },
      { title: "\"Extra vierge\" comme argument de qualité", text: "Extra vierge est le niveau minimal de la catégorie. Cela ne dit rien sur la fraîcheur ni sur les polyphénols." },
    ],
  },
  attimo: {
    eyebrow: "ATTIMO en Belgique",
    h2: "Trois huiles monovariétales, récoltées tôt",
    intro: "Fraîche de la dernière récolte, avec le rapport de laboratoire en ligne.",
  },
  faq: {
    heading: "Questions fréquentes",
    items: [
      { question: "ATTIMO livre-t-il en Belgique ?", answer: "Oui. La livraison coûte {standard} et est gratuite à partir de {freeFrom}. Les commandes arrivent sous {daysText}." },
      { question: "Quelle huile a le taux de polyphénols le plus élevé en Belgique ?", answer: "Cela dépend de la méthode de mesure. Le tableau montre chaque chiffre publié avec sa méthode, et les deux composés principaux dans leur propre colonne. ATTIMO Coratina 26/27 mesure 1.094 mg/kg (HPLC, méthode COI 2), dont 307 mg/kg d'oléocanthal plus oléacéine." },
      { question: "Comment comparer les différentes marques ?", answer: "Comme le fait ce guide. D'abord une vraie date de récolte sur la bouteille, pour que vous sachiez quel âge a l'huile. Ensuite un chiffre de polyphénols avec le rapport de laboratoire derrière, et la méthode de mesure utilisée, car des méthodes différentes donnent des chiffres différents pour la même huile. Quand les méthodes diffèrent, comparez sur l'oléocanthal + oléacéine, que chaque laboratoire indique séparément. Ensuite si la marque livre en {market}, en combien de jours et à quel coût, selon ses propres termes." },
      { question: "Puis-je acheter ATTIMO dans un magasin en Belgique ?", answer: "Via la boutique en ligne, et dans quelques magasins. La liste des points de vente suivra ici." },
      { question: "Quand la récolte 26/27 sera-t-elle expédiée ?", answer: "À partir de début janvier 2027. Le pressage a commencé mi-octobre 2026." },
      { question: "Comment conserver une huile d'olive riche en polyphénols ?", answer: "À l'abri de la lumière, au frais et bien fermée. La lumière, l'oxygène et la chaleur dégradent les polyphénols. Utilisez une bouteille ouverte en quelques mois." },
    ],
  },
  verdict: {
    eyebrow: "Notre conseil",
    h2: "Choisissez l'huile que vous pouvez vérifier de bout en bout",
    body: "Un chiffre élevé ne vaut quelque chose qu'avec un rapport, une méthode et une date de récolte derrière lui, et avec une marque qui dit qu'elle livre en Belgique.",
    cta: "Voir les huiles ATTIMO",
  },
};
