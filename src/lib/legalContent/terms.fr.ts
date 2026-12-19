import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsFr: LegalDoc = {
  lang: "fr",
  metaTitle: "Conditions générales de vente | ATTIMO Huile d'olive vierge extra",
  metaDescription: "Conditions générales de vente ATTIMO : commandes, prix, livraison, retours, paiement et droit applicable.",
  title: "Conditions générales de vente",
  updated: "Dernière mise à jour : décembre 2026",
  sections: [
    { h2: "À propos d'ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO est une boutique en ligne d'huile d'olive exploitée par Ablaze Growth Studio CV, société immatriculée en Belgique, Gelijkheidstraat 5, 2018 Anvers (TVA : BE0732.647.334). En passant une commande ou en utilisant notre site web, vous acceptez les présentes conditions." },
    ]},
    { h2: "Produits et prix", blocks: [
      { kind: "p", text: "Tous les prix affichés sur notre site web sont indiqués en euros (EUR) et comprennent la TVA. Nous veillons à l'exactitude des descriptions de produits et des prix, mais nous nous réservons le droit de corriger les erreurs. Si une erreur de prix affecte votre commande, nous vous contacterons avant de la traiter. Les images des produits sont fournies à titre indicatif ; des variations naturelles de couleur et d'emballage peuvent survenir." },
    ]},
    { h2: "Commandes et confirmation", blocks: [
      { kind: "p", text: "Lorsque vous passez une commande, vous recevez un e-mail de confirmation reprenant les détails de votre commande. Cette confirmation constitue un accord contraignant entre vous et ATTIMO. Nous nous réservons le droit de refuser ou d'annuler une commande en cas de suspicion de fraude, de problème de stock ou d'erreur de prix. Si nous annulons votre commande, vous serez intégralement remboursé." },
    ]},
    { h2: "Livraison", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("Nous livrons actuellement dans les {total} pays ci-dessous, dont les {euCount} États membres de l'UE. Les délais de livraison estimés sont :", "fr") },
      { kind: "ul", items: termsDeliveryItems("fr") },
      { kind: "p", text: "Les délais de livraison sont donnés à titre indicatif et peuvent varier selon votre localisation et la disponibilité des transporteurs. Les frais de livraison, le cas échéant, sont affichés au moment du paiement, avant la finalisation de votre achat. Le risque de perte vous est transféré à la livraison." },
    ]},
    { h2: "Retours et remboursements", blocks: [
      { kind: "p", text: "L'huile d'olive est un produit alimentaire ; le droit de rétractation standard de 14 jours de l'UE ne s'y applique donc pas." },
      { kind: "p", text: "**Nous n'acceptons pas les retours d'huile d'olive.** Chaque bouteille est conservée à l'abri de la lumière, dans un entrepôt à température contrôlée, jusqu'à son expédition ; une fois sortie de cet entrepôt, elle ne peut plus être remise en stock." },
      { kind: "p", text: "Si votre commande arrive endommagée ou défectueuse :" },
      { kind: "ul", items: ["Contactez-nous dans les 14 jours suivant la réception de votre commande", "Envoyez des photos des dommages à [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "Nous organiserons un remplacement ou procéderons à un remboursement intégral, à notre discrétion"] },
    ]},
    { h2: "Paiement", blocks: [
      { kind: "p", text: "Le paiement est traité de manière sécurisée par notre prestataire de paiement tiers au moment de la commande. Nous acceptons les moyens de paiement affichés sur notre site web. Toutes les transactions sont chiffrées et nous ne conservons jamais les données de votre carte de paiement." },
    ]},
    { h2: "Limitation de responsabilité", blocks: [
      { kind: "p", text: "Dans toute la mesure permise par le droit belge et le droit de l'UE, ATTIMO (Ablaze Growth Studio CV) ne saurait être tenue responsable des dommages indirects, accessoires ou consécutifs résultant de l'utilisation de notre site web ou de nos produits. Notre responsabilité totale est limitée au montant que vous avez payé pour votre commande. Aucune disposition des présentes conditions ne limite vos droits légaux en tant que consommateur en vertu du droit belge ou du droit de l'UE." },
    ]},
    { h2: "Propriété intellectuelle", blocks: [
      { kind: "p", text: "L'ensemble du contenu de ce site web, y compris les textes, les images, les logos et le design, est la propriété d'Ablaze Growth Studio CV et est protégé par le droit d'auteur et les lois relatives à la propriété intellectuelle. Vous ne pouvez pas reproduire, distribuer ou utiliser ce contenu sans notre accord écrit préalable." },
    ]},
    { h2: "Droit applicable", blocks: [
      { kind: "p", text: "Les présentes conditions sont régies et interprétées conformément au droit belge. Tout litige découlant des présentes conditions ou de votre utilisation de notre site web relève de la compétence exclusive des tribunaux d'Anvers, Belgique, sans préjudice de votre droit, en tant que consommateur, d'intenter une action devant les tribunaux de votre lieu de résidence." },
    ]},
    { h2: "Modifications des présentes conditions", blocks: [
      { kind: "p", text: "Nous pouvons mettre à jour les présentes conditions de temps à autre. Les modifications seront publiées sur cette page, avec une date de révision actualisée. La poursuite de l'utilisation de notre site web après la publication des modifications vaut acceptation des conditions révisées." },
    ]},
    { h2: "Contact", blocks: [
      { kind: "p", text: "Pour toute question concernant les présentes conditions, veuillez nous contacter :" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Anvers, Belgique", "TVA : BE0732.647.334", "E-mail : [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
