import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsEn: LegalDoc = {
  lang: "en",
  metaTitle: "Terms of Service | ATTIMO Specialty Extra Virgin Olive Oil",
  metaDescription: "ATTIMO terms of service: orders, pricing, shipping, returns, payment and governing law.",
  title: "Terms of Service",
  updated: "Last updated: December 2026",
  sections: [
    { h2: "About ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO is an online olive oil shop operated by Ablaze Growth Studio CV, a company registered in Belgium at Gelijkheidstraat 5, 2018 Antwerp (VAT: BE0732.647.334). By placing an order or using our website, you agree to these terms." },
    ]},
    { h2: "Products and pricing", blocks: [
      { kind: "p", text: "All prices on our website are listed in euros (EUR) and include VAT. We take care to ensure product descriptions and prices are accurate, but we reserve the right to correct errors. If a pricing error affects your order, we will contact you before processing it. Product images are representative; natural variations in colour and packaging may occur." },
    ]},
    { h2: "Orders and confirmation", blocks: [
      { kind: "p", text: "When you place an order, you will receive an email confirmation with your order details. This confirmation constitutes a binding agreement between you and ATTIMO. We reserve the right to refuse or cancel orders in case of suspected fraud, stock issues, or pricing errors. If we cancel your order, you will be fully refunded." },
    ]},
    { h2: "Shipping", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("We currently ship to the {total} countries listed below, all {euCount} EU member states included. Estimated delivery times are:", "en") },
      { kind: "ul", items: termsDeliveryItems("en") },
      { kind: "p", text: "Delivery times are estimates and may vary depending on your location and carrier availability. Shipping costs, if applicable, are shown at checkout before you complete your purchase. Risk of loss passes to you upon delivery." },
    ]},
    { h2: "Returns and refunds", blocks: [
      { kind: "p", text: "Olive oil is a food product, so the standard EU 14-day right of withdrawal does not apply to it." },
      { kind: "p", text: "**We do not accept returns on olive oil.** Every bottle is kept in dark, temperature-controlled storage until it ships; once it has left that storage, it cannot be returned to stock." },
      { kind: "p", text: "If your order arrives damaged or defective:" },
      { kind: "ul", items: ["Contact us within 14 days of receiving your order", "Send photo evidence of the damage to [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "We will arrange a replacement or issue a full refund at our discretion"] },
    ]},
    { h2: "Payment", blocks: [
      { kind: "p", text: "Payment is processed securely through our third-party payment provider at the time of checkout. We accept the payment methods displayed on our website. All transactions are encrypted and we never store your payment card details." },
    ]},
    { h2: "Limitation of liability", blocks: [
      { kind: "p", text: "To the fullest extent permitted by Belgian and EU law, ATTIMO (Ablaze Growth Studio CV) shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or products. Our total liability is limited to the amount you paid for your order. Nothing in these terms limits your statutory consumer rights under Belgian or EU law." },
    ]},
    { h2: "Intellectual property", blocks: [
      { kind: "p", text: "All content on this website, including text, images, logos, and design, is the property of Ablaze Growth Studio CV and is protected by copyright and intellectual property laws. You may not reproduce, distribute, or use any content without our prior written consent." },
    ]},
    { h2: "Governing law", blocks: [
      { kind: "p", text: "These terms are governed by and construed in accordance with the laws of Belgium. Any disputes arising from these terms or your use of our website shall be subject to the exclusive jurisdiction of the courts of Antwerp, Belgium, without prejudice to your rights as a consumer to bring proceedings in the courts of your place of residence." },
    ]},
    { h2: "Changes to these terms", blocks: [
      { kind: "p", text: "We may update these terms from time to time. Changes will be posted on this page with an updated revision date. Continued use of our website after changes are posted constitutes acceptance of the revised terms." },
    ]},
    { h2: "Contact", blocks: [
      { kind: "p", text: "For any questions about these terms, please contact us:" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Antwerp, Belgium", "VAT: BE0732.647.334", "Email: [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
