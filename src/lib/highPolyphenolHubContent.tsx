// Localised copy for the high-polyphenol category hub, so one page component
// renders EN / DE / FR. Shared components (OilProductWidgets, IndustryProblem,
// FAQ, Footer, …) already localise via getDict(locale); this module carries the
// hub's *bespoke* copy (hero, custom sections, section-override props, meta).
//
// Translations flagged for a native review pass (see REVIEW notes). Link-heavy
// footnotes keep only language-neutral external sources on DE/FR (the internal
// blog posts aren't translated yet).
import type { ReactNode, CSSProperties } from "react";
import { HIGH_POLYPHENOL_FAQS } from "./highPolyphenolContent";

const refLink: CSSProperties = { color: "inherit", textDecorationLine: "underline", textUnderlineOffset: "3px" };
const ACCENT = "#CDDB2D";

export interface HubContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; subPre: string; subAccent: string; subPost: string; cta: string };
  range: { heading: string; subtitle: string; quizPrompt: string };
  scale: {
    heading: string;
    intro: string;
    cards: { content: string; content2: string }[];
    citation: ReactNode;
  };
  problem: {
    heading: string;
    intro: string;
    args: { title: string; text: string }[];
    footnote: ReactNode;
  };
  compounds: {
    eyebrow: string;
    heading: string;
    leadIn: ReactNode;
    items: { name: string; icon: string; does: string; proof: string; sub: string }[];
  };
  science: {
    eyebrow: string;
    heading: string;
    intro: string;
    evidence: { claim: string; body: string; source: string; href: string }[];
    guideLink?: ReactNode;
    disclaimer: string;
  };
  labReceipts: { heading: string; intro: string };
  /** The Polyphenol Index section. {rank}, {ranked}, {total}, {verified} are filled at render. */
  index: { eyebrow: string; heading: string; intro: string; position: string; colBrand: string; colCompounds: string; colTotal: string; cta: string; note: string };
  kleia: { heading: string; intro: string };
  /** In-page anchors for the landing-page header, in page order. */
  nav: { shop: string; compounds: string; science: string; lab: string; index: string; how: string };
  faq: { heading: string; items: { question: string; answer: string }[] };
  blogHeading: string;
}

const ICON = { mortar: "/icons/mortar.svg", olive: "/icons/olive.svg", flask: "/icons/flask.svg" };
const EUR_LEX = "https://eur-lex.europa.eu/LexUriServ/LexUriServ.do?uri=OJ:L:2012:136:0001:0040:en:PDF";
const UC_DAVIS = "https://www.ucdavis.edu/news/most-imported-olive-oils-don%E2%80%99t-match-%E2%80%98extra-virgin%E2%80%99-claims-study-finds";

// ───────────────────────────── ENGLISH ─────────────────────────────
const en: HubContent = {
  meta: {
    title: "High-Polyphenol Olive Oil | Lab-Tested 400–1,000+ mg/kg",
    description:
      "Shop high-polyphenol olive oil, lab-tested at 400–1,000+ mg/kg — three single-variety, polyphenol-rich extra virgin oils ranked by polyphenols. From €23.",
  },
  hero: {
    eyebrow: "Category · Extra Virgin Olive Oil",
    h1: "High-Polyphenol Olive Oil",
    subPre: "Single-variety, early-harvest extra virgin oil, ranked by what matters most: a ",
    subAccent: "polyphenol-rich",
    subPost: " profile you can taste and verify yourself with transparent lab results.",
    cta: "Shop the range →",
  },
  range: {
    heading: "Shop Fresh Harvest",
    subtitle:
      "All three are genuinely high-polyphenol — the difference is flavour and intensity. Pick by taste, or take the quiz to find your match.",
    quizPrompt: "Not sure which one to pick?",
  },
  scale: {
    heading: "How many polyphenols should olive oil have?",
    intro:
      "There's no legal minimum — but there are milestones. Below is where a typical supermarket bottle lands, where the EU draws its health-claim line, where the well-known Blueprint oil sits, and where ATTIMO's range falls.",
    cards: [
      { content: "Polyphenols are the antioxidants behind olive oil's health reputation.", content2: "They're also what makes a fresh oil taste bitter and peppery — flavour and benefit come from the same place." },
      { content: "Levels peak in early-harvest olives and start falling the moment the oil is bottled.", content2: "Heat, light, age and blending all pull the number down — which is why most bottles never reach a high-polyphenol level." },
      { content: "Above 250 mg/kg, the EU lets a producer make a documented health claim.", content2: "ATTIMO's oils run 400–1,000+ mg/kg, so every bottle clears that bar with room to spare." },
    ],
    citation: (
      <>
        The EU health-claim threshold of 250 mg/kg derives from the requirement of 5 mg hydroxytyrosol and derivatives per 20 g of oil under{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>Commission Regulation (EU) No&nbsp;432/2012</a>. The 400 mg/kg mark is the{" "}
        <a href="/blog/bryan-johnson-olive-oil" style={refLink}>Blueprint benchmark popularised by Bryan Johnson</a>. More in our{" "}
        <a href="/blog/polyphenols-olive-oil" style={refLink}>polyphenols explainer</a>.
      </>
    ),
  },
  problem: {
    heading: "Why high-polyphenol extra virgin olive oil is hard to find",
    intro: "The words “extra virgin” say nothing about polyphenols — and often aren't even accurate. Here's the gap, and the three reasons supermarket oil lands so low.",
    args: [
      { title: "Blended for shelf life, not polyphenols", text: "Industrial oil is blended across countries and harvests for a cheap, neutral, consistent taste. Blending and scale dilute the fresh-pressed polyphenols that make oil bitter, peppery and healthy." },
      { title: "Picked late, pressed slow", text: "Polyphenols peak in young, green olives. Mass producers harvest late for higher yield and press hours or days later — by which point much of the polyphenol content is already gone." },
      { title: "Old before you open it", text: "Polyphenols fade with time, light and heat. A bottle that has spent a year in transit and on a shelf has far less than the day it was pressed, even if it once qualified as high-polyphenol." },
    ],
    footnote: (
      <p>
        On the figures: the ~80% failure rate reflects widely-cited independent testing of supermarket “extra virgin” oils; the most rigorous public study, the{" "}
        <a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, found 69% of sampled imported oils failed international extra-virgin standards. “Low in polyphenols” is measured against the EU health-claim threshold of 250 mg/kg (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>Reg.&nbsp;(EU)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "What's Inside",
    heading: "The compounds that matter",
    leadIn: (
      <>
        "Polyphenols" is an umbrella term. Three compounds do most of the heavy lifting — and an average supermarket oil barely registers any of them. New to lab reports?{" "}
        <a href="/blog/how-to-read-olive-oil-lab-analysis" style={{ ...refLink, color: "#ECA948" }}>Here's how to read one</a>.
      </>
    ),
    items: [
      { name: "Oleocanthal", icon: ICON.mortar, does: "A natural anti-inflammatory whose effect has been compared to ibuprofen — and the source of the peppery catch at the back of your throat.", proof: "120 mg/kg", sub: "in our Coratina · supermarket average ~45" },
      { name: "Oleacein", icon: ICON.olive, does: "A powerful antioxidant studied for blood-pressure regulation and cardiovascular protection.", proof: "187 mg/kg", sub: "in our Coratina · supermarket average ~20" },
      { name: "Hydroxytyrosol", icon: ICON.flask, does: "One of the most-studied olive antioxidants — and the exact compound the EU writes its olive-oil health claim around.", proof: "EU health-claim basis", sub: "≥250 mg/kg of hydroxytyrosol & derivatives" },
    ],
  },
  science: {
    eyebrow: "What The Science Says",
    heading: "Why high polyphenols are worth chasing",
    intro: "The reason a polyphenol-rich olive oil is worth the premium isn't taste alone. Three findings, each from a primary source — not a wellness blog.",
    evidence: [
      { claim: "It protects your cholesterol from oxidising", body: "Olive-oil polyphenols help protect blood lipids (LDL) from oxidative damage — the one olive-oil health benefit the EU has formally approved, granted only to oils with at least 5 mg of hydroxytyrosol per 20 g (≈250 mg/kg).", source: "EU Reg. 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "It's anti-inflammatory, like a micro-dose of ibuprofen", body: "Oleocanthal — the compound behind the peppery throat-sting — was shown to inhibit the same COX-1 and COX-2 enzymes as ibuprofen. About 50 g of a high-oleocanthal oil delivers roughly a tenth of an ibuprofen dose.", source: "Beauchamp et al., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "It anchors the most-proven heart-healthy diet", body: "In the PREDIMED trial, a Mediterranean diet rich in extra virgin olive oil (~50 ml/day) was associated with about 30% fewer major cardiovascular events in high-risk adults than a low-fat diet.", source: "Estruch et al., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    guideLink: (
      <>
        Want the full picture?{" "}
        <a href="/blog/high-polyphenol-olive-oil-guide" className="underline underline-offset-4 hover:opacity-70 transition-opacity" style={{ color: "var(--ink)", fontWeight: 600 }}>Read our complete guide to high-polyphenol olive oil</a>{" "}
        <span aria-hidden="true">→</span>
      </>
    ),
    disclaimer: "ATTIMO is a food, not a medicine. Polyphenol levels are lab-measured per batch; the health context above is drawn from the published research linked beside each point. This isn't medical advice, and individual results vary.",
  },
  labReceipts: {
    heading: "Don't take our word for it",
    intro: "Every batch is sent to an independent lab. Here are the full reports behind the numbers on this page — download and check them yourself.",
  },
  index: {
    eyebrow: "The Olive Oil Polyphenol Index",
    heading: "Every brand that publishes its numbers, ranked",
    intro: "We went looking for every olive oil producer in the world that publishes a polyphenol figure for its current oil and found {total}. Ranked by the two documented compounds, oleocanthal and oleacein, our Coratina sits at number {rank}.",
    position: "ATTIMO Coratina, number {rank} of {ranked}",
    colBrand: "Brand · oil",
    colCompounds: "Oleocanthal + oleacein",
    colTotal: "Total · method",
    cta: "See the full index",
    note: "mg/kg, as published by each producer. Verified {verified}.",
  },
  kleia: {
    heading: "Why our polyphenols stay high",
    intro: "High numbers aren't luck. They come from a few deliberate choices — early harvest, single variety, pressed and bottled fresh — the same choices industrial oil skips to scale.",
  },
  nav: { shop: "Shop", compounds: "What's inside", science: "Why it matters", lab: "Lab reports", index: "Index", how: "How we do it" },
  faq: {
    heading: "High-polyphenol olive oil FAQ",
    items: HIGH_POLYPHENOL_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
  },
  blogHeading: "Keep reading polyphenols",
};

// ───────────────────────────── DEUTSCH (REVIEW) ─────────────────────────────
const de: HubContent = {
  meta: {
    title: "Polyphenolreiches Olivenöl | Laborgeprüft 400–1.000+ mg/kg",
    description:
      "Polyphenolreiches Olivenöl kaufen, laborgeprüft mit 400–1.000+ mg/kg — drei sortenreine, polyphenolreiche native Olivenöle nach Polyphenolgehalt gereiht. Ab 23 €.",
  },
  hero: {
    eyebrow: "Kategorie · Natives Olivenöl Extra",
    h1: "Polyphenolreiches Olivenöl",
    subPre: "Sortenrein, früh geerntet und nativ extra, gereiht nach dem, was zählt: einem ",
    subAccent: "polyphenolreichen",
    subPost: " Profil, das man schmeckt und anhand transparenter Laborergebnisse selbst nachprüfen kann.",
    cta: "Zur Auswahl →",
  },
  range: {
    heading: "Frische Ernte kaufen",
    subtitle:
      "Alle drei sind wirklich polyphenolreich — der Unterschied ist Geschmack und Intensität. Nach Geschmack wählen, oder das Quiz machen, um deinen Favoriten zu finden.",
    quizPrompt: "Unsicher, welches passt?",
  },
  scale: {
    heading: "Wie viele Polyphenole sollte Olivenöl haben?",
    intro:
      "Es gibt kein gesetzliches Minimum — aber klare Marken. Unten siehst du, wo ein typisches Supermarktöl liegt, wo die EU ihre Health-Claim-Grenze zieht, wo das bekannte Blueprint-Öl steht und wo ATTIMOs Sorten fallen.",
    cards: [
      { content: "Polyphenole sind die Antioxidantien hinter dem gesunden Ruf des Olivenöls.", content2: "Sie machen ein frisches Öl auch bitter und pfeffrig — Geschmack und Nutzen kommen aus derselben Quelle." },
      { content: "Der Gehalt ist bei früher Ernte am höchsten und sinkt ab dem Moment der Abfüllung.", content2: "Hitze, Licht, Alter und Verschnitt drücken den Wert — deshalb erreichen die meisten Flaschen nie ein hohes Niveau." },
      { content: "Ab 250 mg/kg erlaubt die EU einen dokumentierten Health Claim.", content2: "ATTIMOs Öle liegen bei 400–1.000+ mg/kg — jede Flasche übertrifft die Grenze deutlich." },
    ],
    citation: (
      <>
        Die EU-Health-Claim-Grenze von 250 mg/kg ergibt sich aus der Anforderung von 5 mg Hydroxytyrosol und Derivaten je 20 g Öl gemäß{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>Verordnung (EU) Nr.&nbsp;432/2012</a>. Die Marke von 400 mg/kg ist der von Bryan Johnson bekannt gemachte Blueprint-Richtwert.
      </>
    ),
  },
  problem: {
    heading: "Warum polyphenolreiches Olivenöl so schwer zu finden ist",
    intro: "„Nativ extra“ sagt nichts über Polyphenole aus — und stimmt oft nicht einmal. Hier ist die Lücke und die drei Gründe, warum Supermarktöl so niedrig liegt.",
    args: [
      { title: "Verschnitten für Haltbarkeit, nicht Polyphenole", text: "Industrieöl wird über Länder und Ernten hinweg verschnitten — für einen billigen, neutralen, gleichbleibenden Geschmack. Verschnitt und Masse verdünnen genau die frisch gepressten Polyphenole, die ein Öl bitter, pfeffrig und gesund machen." },
      { title: "Reif gepflückt, langsam gepresst", text: "Polyphenole sind in jungen, grünen Oliven am höchsten. Großproduzenten ernten spät für mehr Ausbeute und pressen Stunden oder Tage später — da ist ein Großteil schon verloren." },
      { title: "Alt, bevor du es öffnest", text: "Polyphenole verblassen mit Zeit, Licht und Hitze. Eine Flasche nach einem Jahr Transport und Regal enthält weit weniger als am Presstag — selbst wenn sie einmal polyphenolreich war." },
    ],
    footnote: (
      <p>
        Zu den Zahlen: Die ~80%-Fehlerquote spiegelt viel zitierte unabhängige Tests von Supermarkt-„nativ extra“-Ölen; die strengste öffentliche Studie, das{" "}
        <a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, fand 69% der importierten Proben durchgefallen. „Niedrig an Polyphenolen“ misst sich an der EU-Grenze von 250 mg/kg (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>VO&nbsp;(EU)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "Was drinsteckt",
    heading: "Die entscheidenden Stoffe",
    leadIn: (
      <>
        „Polyphenole“ ist ein Sammelbegriff. Drei Verbindungen leisten die meiste Arbeit — und ein durchschnittliches Supermarktöl enthält kaum welche davon. Die Zahlen unten stammen aus unserem Coratina.
      </>
    ),
    items: [
      { name: "Oleocanthal", icon: ICON.mortar, does: "Ein natürlicher Entzündungshemmer, dessen Wirkung mit Ibuprofen verglichen wurde — und die Quelle des pfeffrigen Kratzens im Hals.", proof: "120 mg/kg", sub: "in unserem Coratina · Supermarkt-Schnitt ~45" },
      { name: "Oleacein", icon: ICON.olive, does: "Ein starkes Antioxidans, untersucht für Blutdruckregulierung und Herz-Kreislauf-Schutz.", proof: "187 mg/kg", sub: "in unserem Coratina · Supermarkt-Schnitt ~20" },
      { name: "Hydroxytyrosol", icon: ICON.flask, does: "Eines der am besten untersuchten Oliven-Antioxidantien — und genau die Verbindung, um die die EU ihren Health Claim formuliert.", proof: "Basis des EU-Health-Claims", sub: "≥250 mg/kg Hydroxytyrosol & Derivate" },
    ],
  },
  science: {
    eyebrow: "Was die Wissenschaft sagt",
    heading: "Warum sich hohe Polyphenole lohnen",
    intro: "Ein polyphenolreiches Olivenöl ist den Aufpreis nicht nur wegen des Geschmacks wert. Drei Befunde, jeder aus einer Primärquelle — kein Wellness-Blog.",
    evidence: [
      { claim: "Es schützt dein Cholesterin vor Oxidation", body: "Olivenöl-Polyphenole helfen, Blutfette (LDL) vor oxidativen Schäden zu schützen — der eine von der EU offiziell anerkannte Nutzen, nur für Öle mit mindestens 5 mg Hydroxytyrosol je 20 g (≈250 mg/kg).", source: "VO (EU) 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "Es wirkt entzündungshemmend, wie eine Mikrodosis Ibuprofen", body: "Oleocanthal — der Stoff hinter dem pfeffrigen Kratzen — hemmt dieselben COX-1- und COX-2-Enzyme wie Ibuprofen. Rund 50 g eines oleocanthalreichen Öls liefern etwa ein Zehntel einer Ibuprofen-Dosis.", source: "Beauchamp et al., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "Es ist Kern der am besten belegten herzgesunden Kost", body: "In der PREDIMED-Studie war eine mediterrane Ernährung mit viel nativem Olivenöl (~50 ml/Tag) mit rund 30% weniger schweren Herz-Kreislauf-Ereignissen verbunden als eine fettarme Ernährung.", source: "Estruch et al., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    disclaimer: "ATTIMO ist ein Lebensmittel, kein Medikament. Polyphenolwerte werden pro Charge im Labor gemessen; der Gesundheitskontext oben stammt aus der jeweils verlinkten Forschung. Dies ist keine medizinische Beratung, und individuelle Ergebnisse variieren.",
  },
  labReceipts: {
    heading: "Vertrau nicht nur unserem Wort",
    intro: "Jede Charge geht an ein unabhängiges Labor. Hier sind die vollständigen Berichte hinter den Zahlen auf dieser Seite — herunterladen und selbst prüfen.",
  },
  index: {
    eyebrow: "Der Olivenöl-Polyphenol-Index",
    heading: "Alle Marken, die ihre Werte veröffentlichen, in einer Rangfolge",
    intro: "Wir haben weltweit nach jedem Olivenölproduzenten gesucht, der einen Polyphenolwert für sein aktuelles Öl veröffentlicht, und {total} gefunden. Nach den beiden dokumentierten Verbindungen Oleocanthal und Oleacein geordnet, steht unser Coratina auf Platz {rank}.",
    position: "ATTIMO Coratina, Platz {rank} von {ranked}",
    colBrand: "Marke · Öl",
    colCompounds: "Oleocanthal + Oleacein",
    colTotal: "Gesamt · Methode",
    cta: "Zum vollständigen Index",
    note: "mg/kg, wie vom jeweiligen Hersteller veröffentlicht. Geprüft {verified}.",
  },
  kleia: {
    heading: "Warum unsere Polyphenole hoch bleiben",
    intro: "Hohe Werte sind kein Zufall. Sie kommen aus wenigen bewussten Entscheidungen — frühe Ernte, sortenrein, frisch gepresst und abgefüllt — genau das, was Industrieöl fürs Skalieren weglässt.",
  },
  nav: { shop: "Shop", compounds: "Was drin ist", science: "Warum es zählt", lab: "Laborberichte", index: "Index", how: "Wie wir es machen" },
  faq: {
    heading: "FAQ zu polyphenolreichem Olivenöl",
    items: [
      { question: "Was ist polyphenolreiches Olivenöl?", answer: "Polyphenolreiches Olivenöl ist natives Olivenöl extra mit einer ungewöhnlich hohen Konzentration an Polyphenolen — den natürlichen Antioxidantien der Olive. Es gibt keine einheitliche gesetzliche Grenze, aber Öle über dem EU-Health-Claim-Wert von 250 mg/kg gelten allgemein als polyphenolreich. ATTIMOs Sorten liegen bei 400–1.000+ mg/kg." },
      { question: "Wie viele Polyphenole sollte Olivenöl haben?", answer: "Durchschnittliches Supermarkt-Olivenöl liegt bei etwa 150 mg/kg. Die EU erlaubt einen Health Claim ab 250 mg/kg. Als polyphenolreich gelten Öle ab etwa 400 mg/kg. ATTIMO-Öle sind je nach Sorte auf 400–1.000+ mg/kg laborgeprüft." },
      { question: "Welches Olivenöl hat die meisten Polyphenole?", answer: "In unserer Auswahl ist Coratina d'Italia mit 1.094 mg/kg am höchsten, gefolgt von Peranzana d'Italia mit 598 mg/kg und Picual de España mit 389 mg/kg. Coratina ist von Natur aus eine der polyphenolreichsten Olivensorten der Welt." },
      { question: "Beeinflussen Polyphenole den Geschmack?", answer: "Ja, direkt. Polyphenole verantworten Schärfe, Bitterkeit und die grüne Pikanz frischen Olivenöls — das pfeffrige Kratzen im Hals kommt großteils von Oleocanthal." },
      { question: "Wie bleiben hohe Polyphenole erhalten?", answer: "Frühe Ernte, sortenreine Pressung innerhalb weniger Stunden nach der Ernte und frische Abfüllung aus der letzten Ernte. Polyphenole zerfallen mit Hitze, Licht, Sauerstoff und Zeit — deshalb pressen wir kalt und versenden bald nach der Ernte." },
      { question: "Ist polyphenolreiches Olivenöl bio?", answer: "Unser Coratina und unser Peranzana sind bio-zertifiziert. Bei den anderen setzen wir auf schonenden Anbau, frühe Ernte und laborgeprüfte Qualität und halten jedes Öl am gleichen Standard." },
    ],
  },
  blogHeading: "Weiterlesen zu Polyphenolen",
};

// ───────────────────────────── FRANÇAIS (REVIEW) ─────────────────────────────
// Display headings are worded to avoid the one missing UDC glyph (à/À); dropped
// accents on all-caps (é→E) are normal, accepted French typography.
const fr: HubContent = {
  meta: {
    title: "Huile d'Olive Riche en Polyphénols | Testée en Labo 400–1.000+ mg/kg",
    description:
      "Achetez une huile d'olive riche en polyphénols, testée en laboratoire à 400–1.000+ mg/kg — trois huiles vierges extra monovariétales, classées par teneur en polyphénols. Dès 23 €.",
  },
  hero: {
    eyebrow: "Catégorie · Huile d'Olive Vierge Extra",
    h1: "Huile d'Olive Riche en Polyphénols",
    subPre: "Huile vierge extra monovariétale, de récolte précoce, classée selon l'essentiel : un profil ",
    subAccent: "riche en polyphénols",
    subPost: " que l'on goûte et que l'on vérifie soi-même grâce à des résultats de laboratoire transparents.",
    cta: "Voir la gamme →",
  },
  range: {
    heading: "Acheter la nouvelle récolte",
    subtitle:
      "Les trois sont réellement riches en polyphénols — la différence tient au goût et à l'intensité. Choisissez au goût, ou faites le quiz pour trouver la vôtre.",
    quizPrompt: "Vous hésitez ?",
  },
  scale: {
    heading: "Combien de polyphénols une huile d'olive devrait-elle contenir ?",
    intro:
      "Il n'existe pas de minimum légal — mais il y a des repères. Voici où se situe une bouteille de supermarché, où l'UE fixe sa limite d'allégation de santé, où se place la célèbre huile Blueprint, et où tombe la gamme ATTIMO.",
    cards: [
      { content: "Les polyphénols sont les antioxydants à l'origine de la réputation santé de l'huile d'olive.", content2: "Ce sont aussi eux qui rendent une huile fraîche amère et piquante — goût et bienfaits viennent de la même source." },
      { content: "Leur taux culmine dans les olives de récolte précoce et chute dès la mise en bouteille.", content2: "Chaleur, lumière, âge et assemblage font tous baisser le chiffre — c'est pourquoi la plupart des bouteilles n'atteignent jamais un niveau élevé." },
      { content: "Au-dessus de 250 mg/kg, l'UE autorise une allégation de santé documentée.", content2: "Les huiles ATTIMO titrent 400–1.000+ mg/kg : chaque bouteille dépasse largement ce seuil." },
    ],
    citation: (
      <>
        Le seuil d'allégation de santé de l'UE, 250 mg/kg, découle de l'exigence de 5 mg d'hydroxytyrosol et dérivés pour 20 g d'huile, selon le{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>Règlement (UE) n°&nbsp;432/2012</a>. Le repère de 400 mg/kg est la référence Blueprint popularisée par Bryan Johnson.
      </>
    ),
  },
  problem: {
    heading: "Pourquoi l'huile d'olive vierge extra riche en polyphénols est si rare",
    intro: "La mention « vierge extra » ne dit rien des polyphénols — et n'est souvent même pas exacte. Voici l'écart, et les trois raisons pour lesquelles l'huile de supermarché tombe si bas.",
    args: [
      { title: "Assemblée pour la conservation, pas pour les polyphénols", text: "L'huile industrielle est assemblée entre pays et récoltes pour un goût neutre, bon marché et constant. L'assemblage et l'échelle diluent les polyphénols fraîchement pressés qui rendent l'huile amère, piquante et saine." },
      { title: "Cueillie tard, pressée lentement", text: "Les polyphénols culminent dans les olives jeunes et vertes. Les gros producteurs récoltent tard pour plus de rendement et pressent des heures ou des jours plus tard — une grande partie est déjà perdue." },
      { title: "Vieille avant l'ouverture", text: "Les polyphénols s'estompent avec le temps, la lumière et la chaleur. Une bouteille après un an de transport et de rayon en contient bien moins qu'au jour du pressage, même si elle était autrefois riche." },
    ],
    footnote: (
      <p>
        Sur les chiffres : le taux d'échec d'environ 80 % reflète des tests indépendants largement cités d'huiles « vierge extra » de supermarché ; l'étude publique la plus rigoureuse, l'{" "}
        <a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, a trouvé que 69 % des échantillons importés échouaient. « Pauvre en polyphénols » se mesure au seuil UE de 250 mg/kg (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>Règl.&nbsp;(UE)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "Ce qu'elle contient",
    heading: "Les composés qui comptent",
    leadIn: (
      <>
        « Polyphénols » est un terme générique. Trois composés font l'essentiel du travail — et une huile de supermarché moyenne n'en contient presque aucun. Les chiffres ci-dessous proviennent de notre Coratina.
      </>
    ),
    items: [
      { name: "Oléocanthal", icon: ICON.mortar, does: "Un anti-inflammatoire naturel dont l'effet a été comparé à l'ibuprofène — et la source du picotement poivré au fond de la gorge.", proof: "120 mg/kg", sub: "dans notre Coratina · moyenne supermarché ~45" },
      { name: "Oléacéine", icon: ICON.olive, does: "Un puissant antioxydant étudié pour la régulation de la tension et la protection cardiovasculaire.", proof: "187 mg/kg", sub: "dans notre Coratina · moyenne supermarché ~20" },
      { name: "Hydroxytyrosol", icon: ICON.flask, does: "L'un des antioxydants de l'olive les plus étudiés — et le composé exact autour duquel l'UE rédige son allégation de santé.", proof: "base de l'allégation UE", sub: "≥250 mg/kg d'hydroxytyrosol & dérivés" },
    ],
  },
  science: {
    eyebrow: "Ce que dit la science",
    heading: "Pourquoi viser une huile riche en polyphénols",
    intro: "Si une huile riche en polyphénols vaut son prix, ce n'est pas seulement pour le goût. Trois résultats, chacun issu d'une source primaire — pas d'un blog bien-être.",
    evidence: [
      { claim: "Elle protège votre cholestérol de l'oxydation", body: "Les polyphénols de l'huile d'olive aident à protéger les lipides sanguins (LDL) du stress oxydatif — le seul bienfait de l'huile d'olive officiellement reconnu par l'UE, réservé aux huiles contenant au moins 5 mg d'hydroxytyrosol pour 20 g (≈250 mg/kg).", source: "Règl. UE 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "Elle est anti-inflammatoire, comme une microdose d'ibuprofène", body: "L'oléocanthal — le composé derrière le picotement poivré — inhibe les mêmes enzymes COX-1 et COX-2 que l'ibuprofène. Environ 50 g d'une huile riche en oléocanthal apportent près d'un dixième d'une dose d'ibuprofène.", source: "Beauchamp et al., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "Elle ancre le régime cardioprotecteur le mieux prouvé", body: "Dans l'essai PREDIMED, un régime méditerranéen riche en huile d'olive vierge extra (~50 ml/jour) a été associé à environ 30 % d'événements cardiovasculaires majeurs en moins chez des adultes à risque, comparé à un régime pauvre en graisses.", source: "Estruch et al., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    disclaimer: "ATTIMO est un aliment, pas un médicament. Les taux de polyphénols sont mesurés en laboratoire par lot ; le contexte santé ci-dessus provient des recherches publiées liées à chaque point. Ceci n'est pas un avis médical, et les résultats varient d'une personne à l'autre.",
  },
  labReceipts: {
    heading: "Ne nous croyez pas sur parole",
    intro: "Chaque lot part dans un laboratoire indépendant. Voici les rapports complets derrière les chiffres de cette page — téléchargez-les et vérifiez vous-même.",
  },
  index: {
    eyebrow: "L'index des polyphénols de l'huile d'olive",
    heading: "Toutes les marques qui publient leurs chiffres, classées",
    intro: "Nous avons cherché dans le monde entier chaque producteur d'huile d'olive qui publie un chiffre de polyphénols pour son huile de la récolte en cours, et nous en avons trouvé {total}. Classée selon les deux composés documentés, oléocanthal et oléacéine, notre Coratina est numéro {rank}.",
    position: "ATTIMO Coratina, numéro {rank} sur {ranked}",
    colBrand: "Marque · huile",
    colCompounds: "Oléocanthal + oléacéine",
    colTotal: "Total · méthode",
    cta: "Voir l'index complet",
    note: "mg/kg, tels que publiés par chaque producteur. Vérifié {verified}.",
  },
  kleia: {
    heading: "Pourquoi notre huile reste riche en polyphénols",
    intro: "Des chiffres élevés, ce n'est pas de la chance. Ils viennent de quelques choix délibérés — récolte précoce, monovariétale, pressée et embouteillée fraîche — ceux que l'huile industrielle sacrifie pour produire à grande échelle.",
  },
  nav: { shop: "Boutique", compounds: "Ce qu'elle contient", science: "Pourquoi ça compte", lab: "Rapports de labo", index: "Index", how: "Comment on fait" },
  faq: {
    heading: "FAQ sur l'huile d'olive riche en polyphénols",
    items: [
      { question: "Qu'est-ce qu'une huile d'olive riche en polyphénols ?", answer: "Une huile d'olive riche en polyphénols est une huile vierge extra à concentration inhabituellement élevée en polyphénols — les antioxydants naturels produits par l'olive. Il n'existe pas de seuil légal unique, mais les huiles au-dessus du niveau d'allégation de santé de l'UE (250 mg/kg) sont généralement considérées comme riches. La gamme ATTIMO titre 400–1.000+ mg/kg." },
      { question: "Combien de polyphénols une huile d'olive devrait-elle contenir ?", answer: "L'huile vierge extra de supermarché moyenne se situe autour de 150 mg/kg. L'UE autorise une allégation de santé à 250 mg/kg. Les huiles reconnues comme riches commencent vers 400 mg/kg. Les huiles ATTIMO sont testées en laboratoire à 400–1.000+ mg/kg selon la variété." },
      { question: "Quelle huile d'olive contient le plus de polyphénols ?", answer: "Dans notre gamme, la Coratina d'Italia est la plus élevée à 1.094 mg/kg, suivie de la Peranzana d'Italia à 598 mg/kg et de la Picual de España à 389 mg/kg. La Coratina est naturellement l'une des variétés d'olive les plus riches en polyphénols au monde." },
      { question: "Les polyphénols influencent-ils le goût ?", answer: "Oui, directement. Les polyphénols sont responsables du piquant, de l'amertume et de l'ardence verte de l'huile d'olive fraîche — le picotement poivré au fond de la gorge vient en grande partie de l'oléocanthal." },
      { question: "Comment préserve-t-on des polyphénols élevés ?", answer: "Récolte précoce, pressage monovariétal dans les heures suivant la cueillette, et mise en bouteille fraîche de la dernière récolte. Les polyphénols se dégradent avec la chaleur, la lumière, l'oxygène et le temps ; nous pressons à froid et expédions peu après la récolte." },
      { question: "L'huile d'olive riche en polyphénols est-elle bio ?", answer: "Notre Coratina et notre Peranzana sont certifiées bio. Pour les autres, nous privilégions une agriculture à faible intervention, la récolte précoce et une qualité vérifiée en laboratoire, en tenant chaque huile au même standard." },
    ],
  },
  blogHeading: "En savoir plus sur les polyphénols",
};

// ───────────────────────────── SVENSKA (REVIEW) ─────────────────────────────
const sv: HubContent = {
  meta: {
    title: "Polyfenolrik Olivolja | Labbtestad 400–1.000+ mg/kg",
    description:
      "Köp polyfenolrik olivolja, labbtestad till 400–1.000+ mg/kg — tre sortrena, polyfenolrika extra jungfruoljor rangordnade efter polyfenolhalt. Från 265 kr.",
  },
  hero: {
    eyebrow: "Kategori · Extra Jungfruolivolja",
    h1: "Polyfenolrik Olivolja",
    subPre: "Sortren, tidigt skördad extra jungfruolja, rangordnad efter det som betyder mest: en ",
    subAccent: "polyfenolrik",
    subPost: " profil du kan smaka och själv verifiera med transparenta labbresultat.",
    cta: "Se sortimentet →",
  },
  range: {
    heading: "Köp färsk skörd",
    subtitle:
      "Alla tre är verkligt polyfenolrika — skillnaden är smak och intensitet. Välj efter smak, eller gör testet för att hitta din match.",
    quizPrompt: "Osäker på vilken du ska välja?",
  },
  scale: {
    heading: "Hur mycket polyfenoler bör olivolja innehålla?",
    intro:
      "Det finns inget lagstadgat minimum — men det finns riktmärken. Nedan ser du var en typisk snabbköpsflaska hamnar, var EU drar sin gräns för hälsopåstående, var den kända Blueprint-oljan ligger, och var ATTIMOs sortiment faller.",
    cards: [
      { content: "Polyfenoler är antioxidanterna bakom olivoljans hälsorykte.", content2: "De är också det som gör en färsk olja bitter och pepprig — smak och nytta kommer från samma källa." },
      { content: "Halten är högst i tidigt skördade oliver och börjar sjunka i samma stund oljan tappas.", content2: "Värme, ljus, ålder och blandning drar alla ner siffran — därför når de flesta flaskor aldrig en hög nivå." },
      { content: "Över 250 mg/kg tillåter EU ett dokumenterat hälsopåstående.", content2: "ATTIMOs oljor ligger på 400–1.000+ mg/kg — varje flaska klarar gränsen med god marginal." },
    ],
    citation: (
      <>
        EU:s gräns för hälsopåstående på 250 mg/kg härrör från kravet på 5 mg hydroxityrosol och derivat per 20 g olja enligt{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>Förordning (EU) nr&nbsp;432/2012</a>. Riktmärket 400 mg/kg är Blueprint-nivån som Bryan Johnson gjort känd.
      </>
    ),
  },
  problem: {
    heading: "Varför polyfenolrik extra jungfruolja är så svår att hitta",
    intro: "Orden ”extra jungfru” säger ingenting om polyfenoler — och stämmer ofta inte ens. Här är gapet, och de tre skälen till att snabbköpsolja hamnar så lågt.",
    args: [
      { title: "Blandad för hållbarhet, inte polyfenoler", text: "Industriolja blandas över länder och skördar för en billig, neutral och jämn smak. Blandning och skala späder ut just de färskpressade polyfenoler som gör olja bitter, pepprig och nyttig." },
      { title: "Sent plockad, långsamt pressad", text: "Polyfenoler är högst i unga, gröna oliver. Storproducenter skördar sent för högre utbyte och pressar timmar eller dagar senare — då är en stor del redan borta." },
      { title: "Gammal innan du öppnar den", text: "Polyfenoler bleknar med tid, ljus och värme. En flaska efter ett år i transport och på hyllan har långt mindre än pressdagen — även om den en gång var polyfenolrik." },
    ],
    footnote: (
      <p>
        Om siffrorna: felfrekvensen på ~80 % speglar mycket citerade oberoende tester av snabbköpens ”extra jungfru”-oljor; den mest rigorösa offentliga studien, det{" "}
        <a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, fann att 69 % av de importerade proverna underkändes. ”Låg på polyfenoler” mäts mot EU:s gräns på 250 mg/kg (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>Förord.&nbsp;(EU)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "Vad som finns i",
    heading: "Ämnena som gör skillnad",
    leadIn: (
      <>
        ”Polyfenoler” är ett samlingsbegrepp. Tre ämnen gör det mesta av jobbet — och en genomsnittlig snabbköpsolja innehåller knappt något av dem. Siffrorna nedan kommer från vår Coratina.
      </>
    ),
    items: [
      { name: "Oleocanthal", icon: ICON.mortar, does: "En naturlig antiinflammatorisk förening vars effekt jämförts med ibuprofen — och källan till det peppriga kittlandet längst bak i halsen.", proof: "120 mg/kg", sub: "i vår Coratina · snabbköpssnitt ~45" },
      { name: "Oleacein", icon: ICON.olive, does: "En kraftfull antioxidant studerad för blodtrycksreglering och skydd av hjärt-kärlsystemet.", proof: "187 mg/kg", sub: "i vår Coratina · snabbköpssnitt ~20" },
      { name: "Hydroxityrosol", icon: ICON.flask, does: "En av de mest studerade antioxidanterna i oliv — och exakt den förening EU formulerar sitt hälsopåstående kring.", proof: "grund för EU:s hälsopåstående", sub: "≥250 mg/kg hydroxityrosol & derivat" },
    ],
  },
  science: {
    eyebrow: "Vad forskningen säger",
    heading: "Varför höga polyfenoler lönar sig",
    intro: "Att en polyfenolrik olivolja är värd sitt pris handlar inte bara om smak. Tre fynd, vart och ett från en primärkälla — inte en hälsoblogg.",
    evidence: [
      { claim: "Den skyddar ditt kolesterol från oxidation", body: "Olivoljans polyfenoler hjälper till att skydda blodfetter (LDL) mot oxidativ skada — den enda olivoljenytta EU formellt godkänt, endast för oljor med minst 5 mg hydroxityrosol per 20 g (≈250 mg/kg).", source: "Förord. (EU) 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "Den är antiinflammatorisk, som en mikrodos ibuprofen", body: "Oleocanthal — ämnet bakom det peppriga halssticket — visade sig hämma samma COX-1- och COX-2-enzymer som ibuprofen. Cirka 50 g av en oleocanthalrik olja ger ungefär en tiondel av en ibuprofendos.", source: "Beauchamp et al., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "Den är kärnan i den bäst belagda hjärtvänliga kosten", body: "I PREDIMED-studien kopplades en medelhavskost rik på extra jungfruolja (~50 ml/dag) till omkring 30 % färre allvarliga hjärt-kärlhändelser hos högriskvuxna än en fettsnål kost.", source: "Estruch et al., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    disclaimer: "ATTIMO är ett livsmedel, inte ett läkemedel. Polyfenolhalter mäts i labb per parti; hälsokontexten ovan bygger på den publicerade forskning som länkas vid varje punkt. Detta är ingen medicinsk rådgivning, och individuella resultat varierar.",
  },
  labReceipts: {
    heading: "Ta inte bara vårt ord för det",
    intro: "Varje parti skickas till ett oberoende labb. Här är de fullständiga rapporterna bakom siffrorna på den här sidan — ladda ner och kontrollera själv.",
  },
  index: {
    eyebrow: "Polyfenolindexet för olivolja",
    heading: "Alla varumärken som publicerar sina värden, rankade",
    intro: "Vi letade efter varje olivoljeproducent i världen som publicerar ett polyfenolvärde för sin aktuella olja och hittade {total}. Rankad efter de två dokumenterade föreningarna oleocanthal och oleacein ligger vår Coratina på plats {rank}.",
    position: "ATTIMO Coratina, plats {rank} av {ranked}",
    colBrand: "Varumärke · olja",
    colCompounds: "Oleocanthal + oleacein",
    colTotal: "Totalt · metod",
    cta: "Se hela indexet",
    note: "mg/kg, som publicerat av respektive producent. Verifierat {verified}.",
  },
  kleia: {
    heading: "Varför våra polyfenoler håller sig höga",
    intro: "Höga siffror är ingen tur. De kommer från några medvetna val — tidig skörd, sortren, pressad och tappad färsk — precis det som industriolja hoppar över för att kunna skala.",
  },
  nav: { shop: "Butik", compounds: "Vad som finns i", science: "Varför det spelar roll", lab: "Labbrapporter", index: "Index", how: "Så gör vi" },
  faq: {
    heading: "FAQ om polyfenolrik olivolja",
    items: [
      { question: "Vad är polyfenolrik olivolja?", answer: "Polyfenolrik olivolja är extra jungfruolja med en ovanligt hög koncentration av polyfenoler — olivens naturliga antioxidanter. Det finns ingen enhetlig laglig gräns, men oljor över EU:s hälsopåståendenivå (250 mg/kg) anses generellt polyfenolrika. ATTIMOs sortiment ligger på 400–1.000+ mg/kg." },
      { question: "Hur mycket polyfenoler bör olivolja innehålla?", answer: "En genomsnittlig snabbköpsolja ligger runt 150 mg/kg. EU tillåter ett hälsopåstående från 250 mg/kg. Oljor som räknas som polyfenolrika börjar runt 400 mg/kg. ATTIMO-oljor är labbtestade till 400–1.000+ mg/kg beroende på sort." },
      { question: "Vilken olivolja har mest polyfenoler?", answer: "I vårt sortiment är Coratina d'Italia högst med 1.094 mg/kg, följd av Peranzana d'Italia med 598 mg/kg och Picual de España med 389 mg/kg. Coratina är av naturen en av världens mest polyfenolrika olivsorter." },
      { question: "Påverkar polyfenoler smaken?", answer: "Ja, direkt. Polyfenoler står för skärpan, beskan och den gröna pikanten i färsk olivolja — det peppriga sticket i halsen kommer till stor del från oleocanthal." },
      { question: "Hur bevaras höga polyfenoler?", answer: "Tidig skörd, sortren pressning inom några timmar efter plockning, och färsk tappning av den senaste skörden. Polyfenoler bryts ner av värme, ljus, syre och tid — därför kallpressar vi och skickar strax efter skörd." },
      { question: "Är polyfenolrik olivolja ekologisk?", answer: "Vår Coratina och vår Peranzana är ekologiskt certifierade. För de övriga satsar vi på skonsam odling, tidig skörd och labbtestad kvalitet, och håller varje olja till samma standard." },
    ],
  },
  blogHeading: "Läs mer om polyfenoler",
};

// ───────────────────────────── DANSK (REVIEW) ─────────────────────────────
const da: HubContent = {
  meta: {
    title: "Polyfenolrig Olivenolie | Labtestet 400–1.000+ mg/kg",
    description:
      "Køb polyfenolrig olivenolie, labtestet til 400–1.000+ mg/kg — tre enkeltsorts, polyfenolrige ekstra jomfruolier rangeret efter polyfenolindhold. Fra 170 kr.",
  },
  hero: {
    eyebrow: "Kategori · Ekstra Jomfru Olivenolie",
    h1: "Polyfenolrig Olivenolie",
    subPre: "Enkeltsorts, tidligt høstet ekstra jomfruolie, rangeret efter det, der betyder mest: en ",
    subAccent: "polyfenolrig",
    subPost: " profil, du kan smage og selv verificere med transparente laboratorieresultater.",
    cta: "Se sortimentet →",
  },
  range: {
    heading: "Køb frisk høst",
    subtitle:
      "Alle tre er ægte polyfenolrige — forskellen er smag og intensitet. Vælg efter smag, eller tag testen for at finde dit match.",
    quizPrompt: "Usikker på, hvilken du skal vælge?",
  },
  scale: {
    heading: "Hvor meget polyfenol bør olivenolie indeholde?",
    intro:
      "Der er intet lovpligtigt minimum — men der er pejlemærker. Nedenfor ser du, hvor en typisk supermarkedsflaske lander, hvor EU trækker sin grænse for sundhedsanprisning, hvor den kendte Blueprint-olie ligger, og hvor ATTIMOs sortiment falder.",
    cards: [
      { content: "Polyfenoler er antioxidanterne bag olivenoliens sundhedsry.", content2: "De er også det, der gør en frisk olie bitter og peberagtig — smag og gavn kommer fra samme kilde." },
      { content: "Indholdet er højest i tidligt høstede oliven og begynder at falde i samme øjeblik, olien tappes.", content2: "Varme, lys, alder og blanding trækker alle tallet ned — derfor når de fleste flasker aldrig et højt niveau." },
      { content: "Over 250 mg/kg tillader EU en dokumenteret sundhedsanprisning.", content2: "ATTIMOs olier ligger på 400–1.000+ mg/kg — hver flaske klarer grænsen med god margin." },
    ],
    citation: (
      <>
        EU's grænse for sundhedsanprisning på 250 mg/kg stammer fra kravet om 5 mg hydroxytyrosol og derivater pr. 20 g olie i henhold til{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>Forordning (EU) nr.&nbsp;432/2012</a>. Pejlemærket 400 mg/kg er Blueprint-niveauet, som Bryan Johnson har gjort kendt.
      </>
    ),
  },
  problem: {
    heading: "Hvorfor polyfenolrig ekstra jomfruolie er så svær at finde",
    intro: "Ordene ”ekstra jomfru” siger intet om polyfenoler — og passer ofte ikke engang. Her er gabet, og de tre grunde til, at supermarkedsolie lander så lavt.",
    args: [
      { title: "Blandet for holdbarhed, ikke polyfenoler", text: "Industriolie blandes på tværs af lande og høster for en billig, neutral og ensartet smag. Blanding og skala udvander netop de friskpressede polyfenoler, der gør olie bitter, peberagtig og sund." },
      { title: "Plukket sent, presset langsomt", text: "Polyfenoler er højest i unge, grønne oliven. Storproducenter høster sent for højere udbytte og presser timer eller dage senere — dér er en stor del allerede væk." },
      { title: "Gammel, før du åbner den", text: "Polyfenoler falmer med tid, lys og varme. En flaske efter et år i transport og på hylden har langt mindre end pressedagen — selv hvis den engang var polyfenolrig." },
    ],
    footnote: (
      <p>
        Om tallene: fejlraten på ~80 % afspejler ofte citerede uafhængige test af supermarkedernes ”ekstra jomfru”-olier; den mest rigorøse offentlige undersøgelse, det{" "}
        <a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, fandt, at 69 % af de importerede prøver blev underkendt. ”Lav på polyfenoler” måles mod EU's grænse på 250 mg/kg (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>Forord.&nbsp;(EU)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "Hvad der er i",
    heading: "Stofferne, der gør forskellen",
    leadIn: (
      <>
        ”Polyfenoler” er et samlebegreb. Tre stoffer gør det meste af arbejdet — og en gennemsnitlig supermarkedsolie indeholder næsten intet af dem. Tallene nedenfor kommer fra vores Coratina.
      </>
    ),
    items: [
      { name: "Oleocanthal", icon: ICON.mortar, does: "En naturlig antiinflammatorisk forbindelse, hvis effekt er sammenlignet med ibuprofen — og kilden til det peberagtige kildren bagest i halsen.", proof: "120 mg/kg", sub: "i vores Coratina · supermarkedsgennemsnit ~45" },
      { name: "Oleacein", icon: ICON.olive, does: "En kraftfuld antioxidant undersøgt for blodtryksregulering og beskyttelse af hjerte-kar-systemet.", proof: "187 mg/kg", sub: "i vores Coratina · supermarkedsgennemsnit ~20" },
      { name: "Hydroxytyrosol", icon: ICON.flask, does: "En af de mest studerede antioxidanter i oliven — og præcis den forbindelse, EU formulerer sin sundhedsanprisning omkring.", proof: "grundlag for EU's anprisning", sub: "≥250 mg/kg hydroxytyrosol & derivater" },
    ],
  },
  science: {
    eyebrow: "Hvad videnskaben siger",
    heading: "Hvorfor høje polyfenoler betaler sig",
    intro: "At en polyfenolrig olivenolie er prisen værd, handler ikke kun om smag. Tre fund, hvert fra en primærkilde — ikke en wellnessblog.",
    evidence: [
      { claim: "Den beskytter dit kolesterol mod oxidation", body: "Olivenoliens polyfenoler hjælper med at beskytte blodfedt (LDL) mod oxidativ skade — den eneste olivenoliegavn, EU formelt har godkendt, kun for olier med mindst 5 mg hydroxytyrosol pr. 20 g (≈250 mg/kg).", source: "Forord. (EU) 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "Den er antiinflammatorisk, som en mikrodosis ibuprofen", body: "Oleocanthal — stoffet bag det peberagtige halsstik — viste sig at hæmme de samme COX-1- og COX-2-enzymer som ibuprofen. Omkring 50 g af en oleocanthalrig olie giver cirka en tiendedel af en ibuprofendosis.", source: "Beauchamp et al., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "Den er kernen i den bedst dokumenterede hjertevenlige kost", body: "I PREDIMED-forsøget blev en middelhavskost rig på ekstra jomfruolie (~50 ml/dag) forbundet med omkring 30 % færre alvorlige hjerte-kar-hændelser hos højrisikovoksne end en fedtfattig kost.", source: "Estruch et al., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    disclaimer: "ATTIMO er en fødevare, ikke et lægemiddel. Polyfenolniveauer måles i laboratorium pr. parti; sundhedskonteksten ovenfor bygger på den publicerede forskning, der linkes ved hvert punkt. Dette er ikke medicinsk rådgivning, og individuelle resultater varierer.",
  },
  labReceipts: {
    heading: "Tag ikke bare vores ord for det",
    intro: "Hvert parti sendes til et uafhængigt laboratorium. Her er de fulde rapporter bag tallene på denne side — download og tjek dem selv.",
  },
  index: {
    eyebrow: "Polyfenolindekset for olivenolie",
    heading: "Alle mærker, der offentliggør deres tal, rangeret",
    intro: "Vi ledte efter hver eneste olivenolieproducent i verden, der offentliggør et polyfenoltal for sin aktuelle olie, og fandt {total}. Rangeret efter de to dokumenterede forbindelser oleocanthal og oleacein ligger vores Coratina på plads {rank}.",
    position: "ATTIMO Coratina, nummer {rank} af {ranked}",
    colBrand: "Mærke · olie",
    colCompounds: "Oleocanthal + oleacein",
    colTotal: "Total · metode",
    cta: "Se hele indekset",
    note: "mg/kg, som offentliggjort af hver producent. Verificeret {verified}.",
  },
  kleia: {
    heading: "Hvorfor vores polyfenoler forbliver høje",
    intro: "Høje tal er ikke held. De kommer fra nogle få bevidste valg — tidlig høst, enkeltsorts, presset og tappet frisk — netop det, industriolie springer over for at kunne skalere.",
  },
  nav: { shop: "Shop", compounds: "Hvad der er i", science: "Hvorfor det betyder noget", lab: "Laboratorierapporter", index: "Indeks", how: "Sådan gør vi" },
  faq: {
    heading: "FAQ om polyfenolrig olivenolie",
    items: [
      { question: "Hvad er polyfenolrig olivenolie?", answer: "Polyfenolrig olivenolie er ekstra jomfruolie med en usædvanlig høj koncentration af polyfenoler — olivens naturlige antioxidanter. Der findes ingen enkelt lovlig grænse, men olier over EU's sundhedsanprisningsniveau (250 mg/kg) betragtes generelt som polyfenolrige. ATTIMOs sortiment ligger på 400–1.000+ mg/kg." },
      { question: "Hvor meget polyfenol bør olivenolie indeholde?", answer: "Den gennemsnitlige supermarkedsolie ligger omkring 150 mg/kg. EU tillader en sundhedsanprisning fra 250 mg/kg. Olier, der regnes som polyfenolrige, starter omkring 400 mg/kg. ATTIMO-olier er labtestet til 400–1.000+ mg/kg afhængigt af sorten." },
      { question: "Hvilken olivenolie har flest polyfenoler?", answer: "I vores sortiment er Coratina d'Italia højest med 1.094 mg/kg, efterfulgt af Peranzana d'Italia med 598 mg/kg og Picual de España med 389 mg/kg. Coratina er af natur en af verdens mest polyfenolrige olivensorter." },
      { question: "Påvirker polyfenoler smagen?", answer: "Ja, direkte. Polyfenoler står for skarpheden, bitterheden og den grønne pikanthed i frisk olivenolie — det peberagtige stik i halsen kommer i høj grad fra oleocanthal." },
      { question: "Hvordan bevares høje polyfenoler?", answer: "Tidlig høst, enkeltsorts presning inden for få timer efter plukning, og frisk tapning af den seneste høst. Polyfenoler nedbrydes af varme, lys, ilt og tid — derfor koldpresser vi og sender kort efter høst." },
      { question: "Er polyfenolrig olivenolie økologisk?", answer: "Vores Coratina og Peranzana er økologisk certificerede. For de øvrige satser vi på skånsom dyrkning, tidlig høst og labtestet kvalitet og holder hver olie til samme standard." },
    ],
  },
  blogHeading: "Læs mere om polyfenoler",
};

// ───────────────────────────── NEDERLANDS (REVIEW) ─────────────────────────────
const nl: HubContent = {
  meta: {
    title: "Polyfenolrijke Olijfolie | Labgetest 400–1.000+ mg/kg",
    description:
      "Koop polyfenolrijke olijfolie, labgetest op 400–1.000+ mg/kg — drie polyfenolrijke extra vierge olijfoliën van één variëteit, gerangschikt op polyfenolgehalte. Vanaf €23.",
  },
  hero: {
    eyebrow: "Categorie · Extra Vierge Olijfolie",
    h1: "Polyfenolrijke Olijfolie",
    subPre: "Extra vierge olie van één variëteit, vroeg geoogst, gerangschikt op wat het meest telt: een ",
    subAccent: "polyfenolrijk",
    subPost: " profiel dat je proeft en zelf kunt verifiëren met transparante labresultaten.",
    cta: "Bekijk het assortiment →",
  },
  range: {
    heading: "Koop de verse oogst",
    subtitle:
      "Alle drie zijn echt polyfenolrijk — het verschil zit in smaak en intensiteit. Kies op smaak, of doe de quiz om jouw match te vinden.",
    quizPrompt: "Twijfel je welke je moet kiezen?",
  },
  scale: {
    heading: "Hoeveel polyfenolen hoort olijfolie te bevatten?",
    intro:
      "Er is geen wettelijk minimum — maar er zijn ijkpunten. Hieronder zie je waar een typische supermarktfles belandt, waar de EU haar grens voor de gezondheidsclaim trekt, waar de bekende Blueprint-olie zit, en waar het assortiment van ATTIMO valt.",
    cards: [
      { content: "Polyfenolen zijn de antioxidanten achter de gezonde reputatie van olijfolie.", content2: "Ze maken een verse olie ook bitter en peperig — smaak en voordeel komen uit dezelfde bron." },
      { content: "Het gehalte piekt in vroeg geoogste olijven en begint te dalen zodra de olie gebotteld is.", content2: "Warmte, licht, ouderdom en blenden drukken het getal allemaal omlaag — daarom halen de meeste flessen nooit een hoog niveau." },
      { content: "Boven 250 mg/kg staat de EU een gedocumenteerde gezondheidsclaim toe.", content2: "De oliën van ATTIMO zitten op 400–1.000+ mg/kg — elke fles haalt die grens met ruime marge." },
    ],
    citation: (
      <>
        De EU-grens voor de gezondheidsclaim van 250 mg/kg volgt uit de eis van 5 mg hydroxytyrosol en derivaten per 20 g olie volgens{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>Verordening (EU) nr.&nbsp;432/2012</a>. Het ijkpunt van 400 mg/kg is de Blueprint-norm die Bryan Johnson bekend heeft gemaakt.
      </>
    ),
  },
  problem: {
    heading: "Waarom polyfenolrijke extra vierge olijfolie zo moeilijk te vinden is",
    intro: "De woorden “extra vierge” zeggen niets over polyfenolen — en kloppen vaak niet eens. Dit is het gat, en de drie redenen waarom supermarktolie zo laag uitkomt.",
    args: [
      { title: "Geblend voor houdbaarheid, niet voor polyfenolen", text: "Industriële olie wordt geblend over landen en oogsten heen, voor een goedkope, neutrale, constante smaak. Blenden en schaal verdunnen precies de versgeperste polyfenolen die olie bitter, peperig en gezond maken." },
      { title: "Laat geplukt, traag geperst", text: "Polyfenolen pieken in jonge, groene olijven. Massaproducenten oogsten laat voor meer rendement en persen uren of dagen later — dan is een groot deel al verdwenen." },
      { title: "Oud voordat je hem opent", text: "Polyfenolen vervagen met tijd, licht en warmte. Een fles die een jaar onderweg en in het schap heeft gestaan, bevat veel minder dan op de persdag — zelfs als die ooit polyfenolrijk was." },
    ],
    footnote: (
      <p>
        Over de cijfers: het faalpercentage van ~80% weerspiegelt veel geciteerde onafhankelijke tests van “extra vierge” supermarktolie; de meest rigoureuze publieke studie, het{" "}
        <a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, zag 69% van de geïmporteerde monsters zakken. “Arm aan polyfenolen” wordt gemeten aan de EU-grens van 250 mg/kg (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>Ver.&nbsp;(EU)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "Wat erin zit",
    heading: "De stoffen die ertoe doen",
    leadIn: (
      <>
        “Polyfenolen” is een verzamelnaam. Drie verbindingen doen het meeste werk — en een gemiddelde supermarktolie bevat er nauwelijks iets van. De cijfers hieronder komen uit onze Coratina.
      </>
    ),
    items: [
      { name: "Oleocanthal", icon: ICON.mortar, does: "Een natuurlijke ontstekingsremmer waarvan het effect is vergeleken met ibuprofen — en de bron van de peperige prikkel achter in je keel.", proof: "120 mg/kg", sub: "in onze Coratina · supermarktgemiddelde ~45" },
      { name: "Oleaceïne", icon: ICON.olive, does: "Een krachtige antioxidant, onderzocht voor bloeddrukregulatie en bescherming van hart en vaten.", proof: "187 mg/kg", sub: "in onze Coratina · supermarktgemiddelde ~20" },
      { name: "Hydroxytyrosol", icon: ICON.flask, does: "Een van de best onderzochte antioxidanten uit de olijf — en precies de verbinding waar de EU haar gezondheidsclaim voor olijfolie omheen schrijft.", proof: "basis van de EU-claim", sub: "≥250 mg/kg hydroxytyrosol & derivaten" },
    ],
  },
  science: {
    eyebrow: "Wat de wetenschap zegt",
    heading: "Waarom hoge polyfenolen de moeite waard zijn",
    intro: "Dat een polyfenolrijke olijfolie haar meerprijs waard is, komt niet alleen door de smaak. Drie bevindingen, elk uit een primaire bron — geen wellnessblog.",
    evidence: [
      { claim: "Beschermt je cholesterol tegen oxidatie", body: "Polyfenolen uit olijfolie helpen bloedvetten (LDL) te beschermen tegen oxidatieve schade — het enige gezondheidsvoordeel van olijfolie dat de EU formeel heeft goedgekeurd, uitsluitend voor oliën met minstens 5 mg hydroxytyrosol per 20 g (≈250 mg/kg).", source: "Ver. (EU) 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "Werkt ontstekingsremmend, als een microdosis ibuprofen", body: "Oleocanthal — de verbinding achter de peperige prikkel in de keel — bleek dezelfde COX-1- en COX-2-enzymen te remmen als ibuprofen. Zo'n 50 g van een oleocanthalrijke olie levert ongeveer een tiende van een dosis ibuprofen.", source: "Beauchamp et al., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "De hoeksteen van het best onderzochte dieet ter wereld", body: "In de PREDIMED-studie werd een mediterraan dieet rijk aan extra vierge olijfolie (~50 ml/dag) in verband gebracht met ongeveer 30% minder ernstige cardiovasculaire voorvallen bij volwassenen met verhoogd risico, vergeleken met een vetarm dieet.", source: "Estruch et al., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    disclaimer: "ATTIMO is een levensmiddel, geen medicijn. Polyfenolgehaltes worden per batch in het lab gemeten; de gezondheidscontext hierboven komt uit het gepubliceerde onderzoek dat bij elk punt gelinkt is. Dit is geen medisch advies, en individuele resultaten variëren.",
  },
  labReceipts: {
    heading: "Je hoeft ons niet op ons woord te geloven",
    intro: "Elke batch gaat naar een onafhankelijk lab. Dit zijn de volledige rapporten achter de cijfers op deze pagina — download ze en controleer het zelf.",
  },
  index: {
    eyebrow: "De olijfolie-polyfenolindex",
    heading: "Alle merken die hun cijfers publiceren, gerangschikt",
    intro: "We zochten wereldwijd naar elke olijfolieproducent die een polyfenolcijfer publiceert voor zijn huidige olie en vonden er {total}. Gerangschikt op de twee gedocumenteerde stoffen, oleocanthal en oleaceïne, staat onze Coratina op nummer {rank}.",
    position: "ATTIMO Coratina, nummer {rank} van {ranked}",
    colBrand: "Merk · olie",
    colCompounds: "Oleocanthal + oleaceïne",
    colTotal: "Totaal · methode",
    cta: "Bekijk de volledige index",
    note: "mg/kg, zoals gepubliceerd door elke producent. Geverifieerd {verified}.",
  },
  kleia: {
    heading: "Waarom onze polyfenolen hoog blijven",
    intro: "Hoge cijfers zijn geen geluk. Ze komen uit een paar bewuste keuzes — vroege oogst, één variëteit, vers geperst en gebotteld — precies de keuzes die industriële olie overslaat om te kunnen schalen.",
  },
  nav: { shop: "Shop", compounds: "Wat erin zit", science: "Waarom het telt", lab: "Labrapporten", index: "Index", how: "Hoe wij het doen" },
  faq: {
    heading: "FAQ over polyfenolrijke olijfolie",
    items: [
      { question: "Wat is polyfenolrijke olijfolie?", answer: "Polyfenolrijke olijfolie is extra vierge olijfolie met een ongewoon hoge concentratie polyfenolen — de natuurlijke antioxidanten van de olijf. Er bestaat geen uniforme wettelijke grens, maar oliën boven het EU-niveau voor de gezondheidsclaim (250 mg/kg) gelden doorgaans als polyfenolrijk. Het assortiment van ATTIMO zit op 400–1.000+ mg/kg." },
      { question: "Hoeveel polyfenolen hoort olijfolie te bevatten?", answer: "De gemiddelde supermarktolie zit rond 150 mg/kg. De EU staat een gezondheidsclaim toe vanaf 250 mg/kg. Oliën die als polyfenolrijk gelden, beginnen rond 400 mg/kg. ATTIMO-oliën zijn labgetest op 400–1.000+ mg/kg, afhankelijk van de variëteit." },
      { question: "Welke olijfolie bevat de meeste polyfenolen?", answer: "In ons assortiment is Coratina d'Italia de hoogste met 1.094 mg/kg, gevolgd door Peranzana d'Italia met 598 mg/kg en Picual de España met 389 mg/kg. Coratina is van nature een van de meest polyfenolrijke olijfvariëteiten ter wereld." },
      { question: "Beïnvloeden polyfenolen de smaak?", answer: "Ja, direct. Polyfenolen zijn verantwoordelijk voor de scherpte, de bitterheid en de groene pit van verse olijfolie — de peperige prikkel achter in de keel komt grotendeels van oleocanthal." },
      { question: "Hoe blijven hoge polyfenolen behouden?", answer: "Vroege oogst, persing van één variëteit binnen enkele uren na het plukken, en vers bottelen van de laatste oogst. Polyfenolen breken af door warmte, licht, zuurstof en tijd — daarom persen we koud en verzenden we kort na de oogst." },
      { question: "Is polyfenolrijke olijfolie biologisch?", answer: "Onze Coratina en Peranzana zijn biologisch gecertificeerd. Voor de andere kiezen we voor teelt met weinig ingrijpen, vroege oogst en labgeteste kwaliteit, en houden we elke olie aan dezelfde standaard." },
    ],
  },
  blogHeading: "Lees verder over polyfenolen",
};

// ───────────────────────────── POLSKI ─────────────────────────────
// Translated from the English block. Internal blog links stay on the English
// posts (no Polish blog posts yet).
const pl: HubContent = {
  meta: {
    title: "Oliwa bogata w polifenole | Badana w laboratorium, 400–1 000+ mg/kg",
    description:
      "Kup oliwę bogatą w polifenole, badaną w laboratorium: 400–1 000+ mg/kg. Trzy jednoodmianowe oliwy z oliwek extra virgin uszeregowane według zawartości polifenoli. Od 90 zł.",
  },
  hero: {
    eyebrow: "Kategoria · Oliwa z oliwek extra virgin",
    h1: "Oliwa bogata w polifenole",
    subPre: "Jednoodmianowa oliwa extra virgin z wczesnego zbioru, uszeregowana według tego, co liczy się najbardziej: profil ",
    subAccent: "bogaty w polifenole",
    subPost: ", który czujesz w smaku i który sprawdzisz w jawnych raportach z laboratorium.",
    cta: "Zobacz oliwy →",
  },
  range: {
    heading: "Kup świeży zbiór",
    subtitle:
      "Wszystkie trzy są bogate w polifenole. Różnią się smakiem i intensywnością. Wybierz według smaku albo rozwiąż quiz, żeby znaleźć swoją.",
    quizPrompt: "Nie wiesz, którą wybrać?",
  },
  scale: {
    heading: "Ile polifenoli powinna mieć oliwa?",
    intro:
      "Prawo nie określa minimum, ale są punkty odniesienia. Poniżej widzisz, gdzie wypada typowa butelka z supermarketu, gdzie UE wyznacza próg oświadczenia zdrowotnego, gdzie jest znana oliwa Blueprint i gdzie mieszczą się oliwy ATTIMO.",
    cards: [
      { content: "Polifenole to przeciwutleniacze, którym oliwa zawdzięcza swoją prozdrowotną reputację.", content2: "To one sprawiają też, że świeża oliwa jest gorzka i pieprzna. Smak i korzyść zdrowotna mają to samo źródło." },
      { content: "Ich poziom jest najwyższy w oliwkach z wczesnego zbioru i zaczyna spadać, gdy tylko oliwa trafi do butelki.", content2: "Ciepło, światło, czas i mieszanie oliw obniżają ich zawartość. Dlatego większość butelek nigdy nie osiąga wysokiej zawartości polifenoli." },
      { content: "Powyżej 250 mg/kg UE pozwala producentowi podać udokumentowane oświadczenie zdrowotne.", content2: "Oliwy ATTIMO mają 400–1 000+ mg/kg, więc każda butelka przekracza ten próg z dużym zapasem." },
    ],
    citation: (
      <>
        Próg oświadczenia zdrowotnego UE, 250 mg/kg, wynika z wymogu 5 mg hydroksytyrozolu i jego pochodnych na 20 g oliwy, zapisanego w{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>rozporządzeniu Komisji (UE) nr&nbsp;432/2012</a>. Próg 400 mg/kg to{" "}
        <a href="/pl/blog/bryan-johnson-oliwa" style={refLink}>punkt odniesienia Blueprint, spopularyzowany przez Bryana Johnsona</a>. Więcej w naszym{" "}
        <a href="/pl/blog/polifenole-w-oliwie" style={refLink}>artykule o polifenolach</a>.
      </>
    ),
  },
  problem: {
    heading: "Dlaczego tak trudno znaleźć oliwę extra virgin z wysoką zawartością polifenoli",
    intro: "Napis „extra virgin” nic nie mówi o polifenolach i często nawet nie jest zgodny z prawdą. Oliwa z supermarketu ma ich mało z trzech powodów.",
    args: [
      { title: "Mieszana z myślą o trwałości, kosztem polifenoli", text: "Oliwę przemysłową tworzy się z mieszanek oliw z różnych krajów i zbiorów, żeby uzyskać tani, neutralny i powtarzalny smak. Mieszanie i skala rozcieńczają polifenole ze świeżo tłoczonej oliwy. To one dają gorycz, pieprzność i wartość zdrowotną." },
      { title: "Zbierana późno, tłoczona powoli", text: "Polifenoli jest najwięcej w młodych, zielonych oliwkach. Duzi producenci zbierają późno, bo wtedy wydajność jest wyższa, i tłoczą po wielu godzinach lub dniach. Do tego czasu duża część polifenoli już znika." },
      { title: "Stara, zanim ją otworzysz", text: "Polifenole zanikają z czasem, pod wpływem światła i ciepła. Butelka, która spędziła rok w transporcie i na półce, ma ich dużo mniej niż w dniu tłoczenia, nawet jeśli kiedyś była bogata w polifenole." },
    ],
    footnote: (
      <p>
        O liczbach: odsetek ok. 80% oliw niespełniających norm pochodzi z często cytowanych niezależnych testów oliw „extra virgin” z supermarketów. Najbardziej rzetelne publiczne badanie, przeprowadzone przez{" "}
        <a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, wykazało, że 69% badanych oliw importowanych nie spełniało międzynarodowych norm extra virgin. „Mało polifenoli” oznacza wynik poniżej progu oświadczenia zdrowotnego UE, czyli 250 mg/kg (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>rozp.&nbsp;(UE)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "Co jest w środku",
    heading: "Trzy związki, które mają znaczenie",
    leadIn: (
      <>
        „Polifenole” to nazwa zbiorcza. Za większość działania odpowiadają trzy związki, a przeciętna oliwa z supermarketu ma ich śladowe ilości. Pierwszy raz widzisz raport z laboratorium?{" "}
        <a href="/pl/blog/jak-czytac-analize-laboratoryjna-oliwy" style={{ ...refLink, color: "#ECA948" }}>Zobacz, jak go czytać</a>.
      </>
    ),
    items: [
      { name: "Oleokantal", icon: ICON.mortar, does: "Naturalny związek przeciwzapalny, którego działanie porównuje się do ibuprofenu. To on daje pieprzne drapanie w gardle.", proof: "120 mg/kg", sub: "w naszej Coratinie · średnia w supermarkecie ~45" },
      { name: "Oleaceina", icon: ICON.olive, does: "Silny przeciwutleniacz badany pod kątem regulacji ciśnienia krwi i ochrony układu krążenia.", proof: "187 mg/kg", sub: "w naszej Coratinie · średnia w supermarkecie ~20" },
      { name: "Hydroksytyrozol", icon: ICON.flask, does: "Jeden z najlepiej zbadanych przeciwutleniaczy z oliwek. To na nim UE opiera oświadczenie zdrowotne dla oliwy.", proof: "podstawa oświadczenia UE", sub: "≥250 mg/kg hydroksytyrozolu i pochodnych" },
    ],
  },
  science: {
    eyebrow: "Co mówi nauka",
    heading: "Dlaczego warto szukać wysokiej zawartości polifenoli",
    intro: "Oliwa bogata w polifenole jest warta wyższej ceny z powodów, które wykraczają poza smak. Trzy ustalenia, każde z badania źródłowego.",
    evidence: [
      { claim: "Chroni cholesterol przed utlenianiem", body: "Polifenole z oliwy pomagają chronić lipidy krwi (LDL) przed uszkodzeniem oksydacyjnym. To jedyna korzyść zdrowotna oliwy formalnie zatwierdzona przez UE. Przysługuje tylko oliwom z co najmniej 5 mg hydroksytyrozolu na 20 g (≈250 mg/kg).", source: "Rozp. (UE) 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "Działa przeciwzapalnie, jak mikrodawka ibuprofenu", body: "Oleokantal, związek odpowiedzialny za pieprzne drapanie w gardle, hamuje te same enzymy COX-1 i COX-2 co ibuprofen. Około 50 g oliwy bogatej w oleokantal dostarcza mniej więcej jedną dziesiątą dawki ibuprofenu.", source: "Beauchamp i in., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "Jest podstawą najlepiej udokumentowanej diety dla serca", body: "W badaniu PREDIMED dieta śródziemnomorska bogata w oliwę z oliwek extra virgin (~50 ml dziennie) wiązała się z około 30% mniejszą liczbą poważnych incydentów sercowo-naczyniowych u dorosłych z grupy wysokiego ryzyka niż dieta niskotłuszczowa.", source: "Estruch i in., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    guideLink: (
      <>
        Chcesz pełnego obrazu?{" "}
        <a href="/pl/blog/oliwa-bogata-w-polifenole-poradnik" className="underline underline-offset-4 hover:opacity-70 transition-opacity" style={{ color: "var(--ink)", fontWeight: 600 }}>Przeczytaj nasz kompletny przewodnik po oliwie bogatej w polifenole</a>{" "}
        <span aria-hidden="true">→</span>
      </>
    ),
    disclaimer: "ATTIMO to produkt spożywczy. Zawartość polifenoli mierzy laboratorium dla każdej partii. Kontekst zdrowotny powyżej pochodzi z opublikowanych badań podlinkowanych przy każdym punkcie. Te informacje nie są poradą medyczną, a efekty zależą od osoby.",
  },
  labReceipts: {
    heading: "Nie musisz wierzyć nam na słowo",
    intro: "Każda partia trafia do niezależnego laboratorium. Oto pełne raporty, z których pochodzą liczby na tej stronie. Pobierz je i sprawdź.",
  },
  index: {
    eyebrow: "Indeks Polifenoli oliwy z oliwek",
    heading: "Wszystkie marki, które publikują swoje wyniki, w jednym rankingu",
    intro: "Szukaliśmy na całym świecie producentów oliwy, którzy publikują zawartość polifenoli dla swojej obecnej oliwy, i znaleźliśmy ich {total}. W rankingu według dwóch udokumentowanych związków, oleokantalu i oleaceiny, nasza Coratina zajmuje miejsce {rank}.",
    position: "ATTIMO Coratina, miejsce {rank} z {ranked}",
    colBrand: "Marka · oliwa",
    colCompounds: "Oleokantal + oleaceina",
    colTotal: "Suma · metoda",
    cta: "Zobacz pełny indeks",
    note: "mg/kg, według danych opublikowanych przez producentów. Zweryfikowano: {verified}.",
  },
  kleia: {
    heading: "Dlaczego nasze polifenole pozostają wysokie",
    intro: "Wysokie wyniki to efekt kilku świadomych decyzji: wczesnego zbioru, jednej odmiany, świeżego tłoczenia i butelkowania. Produkcja przemysłowa pomija te kroki, żeby działać na dużą skalę.",
  },
  nav: { shop: "Sklep", compounds: "Skład", science: "Dlaczego to ważne", lab: "Raporty", index: "Indeks", how: "Jak to robimy" },
  faq: {
    heading: "Oliwa bogata w polifenole: najczęstsze pytania",
    items: [
      { question: "Czym jest oliwa bogata w polifenole?", answer: "Oliwa bogata w polifenole to oliwa z oliwek extra virgin z wyjątkowo wysokim stężeniem polifenoli, naturalnych przeciwutleniaczy wytwarzanych przez oliwkę. Nie ma jednej prawnej granicy, ale za bogate w polifenole uznaje się zwykle oliwy powyżej poziomu oświadczenia zdrowotnego UE, czyli 250 mg/kg. Oliwy ATTIMO mają 400–1 000+ mg/kg. Przeciętna oliwa extra virgin z supermarketu ma około 150 mg/kg." },
      { question: "Ile polifenoli powinna mieć oliwa z oliwek?", answer: "Przeciętna oliwa extra virgin z supermarketu ma około 150 mg/kg. UE dopuszcza oświadczenie zdrowotne od 250 mg/kg hydroksytyrozolu i jego pochodnych (5 mg na 20 g oliwy). Oliwy z wysoką zawartością polifenoli zaczynają się od około 400 mg/kg. Oliwy ATTIMO mają w badaniach laboratoryjnych 400–1 000+ mg/kg, zależnie od odmiany." },
      { question: "Która oliwa ma najwięcej polifenoli?", answer: "W naszej ofercie najwyższy wynik ma Coratina d'Italia: 1 094 mg/kg. Dalej są Peranzana d'Italia z 598 mg/kg i Picual de España z 389 mg/kg. Coratina to z natury jedna z najbogatszych w polifenole odmian oliwek na świecie, dlatego przedstawiamy ją jako szczyt naszej oferty." },
      { question: "Czy polifenole wpływają na smak?", answer: "Tak, bezpośrednio. Polifenole odpowiadają za pieprzność, gorycz i zieloną ostrość świeżej oliwy. Pieprzne drapanie w gardle pochodzi głównie od oleokantalu. Oliwa bogata w polifenole, taka jak Coratina, smakuje wyraziście i gorzko. Peranzana jest łagodniejsza, choć też ma wysoką zawartość polifenoli." },
      { question: "Jak zachować wysoką zawartość polifenoli?", answer: "Trzy rzeczy: wczesny zbiór (oliwki zbierane młode i zielone, gdy polifenoli jest najwięcej), tłoczenie jednej odmiany w ciągu kilku godzin od zbioru i butelkowanie świeżej oliwy z najnowszego zbioru. Polifenole rozkładają się pod wpływem ciepła, światła, tlenu i czasu, dlatego tłoczymy na zimno i wysyłamy wkrótce po zbiorze. Przechowuj butelkę z dala od światła i ciepła. Zużyj ją w ciągu kilku miesięcy od otwarcia." },
      { question: "Czy oliwa bogata w polifenole jest ekologiczna?", answer: "Nasza Coratina i Peranzana mają certyfikat ekologiczny. Przy pozostałych oliwach certyfikat nie jest dla nas głównym kryterium. Stawiamy na uprawę z minimalną ingerencją, wczesny zbiór i jakość potwierdzoną w laboratorium. Wszystkie oliwy oceniamy według tego samego standardu, z oznaczeniem ekologicznym czy bez." },
    ],
  },
  blogHeading: "Czytaj dalej o polifenolach",
};

// ───────────────────────────── ČEŠTINA ─────────────────────────────
// Translated from the English block. Internal blog links stay on the English
// posts, as on the Polish block; the guide link goes to the Czech buying guide.
const cs: HubContent = {
  meta: {
    title: "Olivový olej s vysokým obsahem polyfenolů | Laboratorně ověřený, 400–1 000+ mg/kg",
    description:
      "Kup si olivový olej s vysokým obsahem polyfenolů, laboratorně ověřený: 400–1 000+ mg/kg. Tři jednoodrůdové extra panenské olivové oleje seřazené podle obsahu polyfenolů. Od 569 Kč.",
  },
  hero: {
    eyebrow: "Kategorie · Extra panenský olivový olej",
    h1: "Olivový olej s vysokým obsahem polyfenolů",
    subPre: "Jednoodrůdový extra panenský olej z rané sklizně, seřazený podle toho nejdůležitějšího: profil ",
    subAccent: "bohatý na polyfenoly",
    subPost: ", který ucítíš v chuti a ověříš si v otevřených laboratorních rozborech.",
    cta: "Prohlédni si oleje →",
  },
  range: {
    heading: "Kup si čerstvou sklizeň",
    subtitle:
      "Všechny tři mají vysoký obsah polyfenolů. Liší se chutí a intenzitou. Vyber si podle chuti, nebo si udělej kvíz a najdi ten svůj.",
    quizPrompt: "Nevíš, který vybrat?",
  },
  scale: {
    heading: "Kolik polyfenolů by měl mít olivový olej?",
    intro:
      "Zákon žádné minimum nestanoví, ale existují orientační body. Níže vidíš, kde se pohybuje běžná lahev ze supermarketu, kde EU stanovuje hranici pro zdravotní tvrzení, kde je známý olej Blueprint a kam spadají oleje ATTIMO.",
    cards: [
      { content: "Polyfenoly jsou antioxidanty, kterým olivový olej vděčí za pověst zdravé potraviny.", content2: "Díky nim je čerstvý olej hořký a pepřový. Chuť i přínos pro zdraví mají stejný zdroj." },
      { content: "Nejvíc jich je v olivách z rané sklizně a ubývat začnou hned, jak olej skončí v lahvi.", content2: "Teplo, světlo, čas a míchání olejů jejich obsah snižují. Proto většina lahví vysokého obsahu polyfenolů nikdy nedosáhne." },
      { content: "Nad 250 mg/kg EU dovoluje výrobci uvést doložené zdravotní tvrzení.", content2: "Oleje ATTIMO mají 400–1 000+ mg/kg, takže každá lahev tuto hranici s rezervou překračuje." },
    ],
    citation: (
      <>
        Hranice pro zdravotní tvrzení EU, 250 mg/kg, vychází z požadavku 5 mg hydroxytyrosolu a jeho derivátů na 20 g oleje podle{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>nařízení Komise (EU) č.&nbsp;432/2012</a>. Hranice 400 mg/kg je{" "}
        <a href="/cz/blog/bryan-johnson-olivovy-olej" style={refLink}>měřítko Blueprint, které proslavil Bryan Johnson</a>. Víc najdeš v našem{" "}
        <a href="/cz/blog/polyfenoly-v-olivovem-oleji" style={refLink}>článku o polyfenolech</a>.
      </>
    ),
  },
  problem: {
    heading: "Proč je tak těžké najít extra panenský olivový olej s vysokým obsahem polyfenolů",
    intro: "Označení „extra panenský“ o polyfenolech nic neříká a často ani neodpovídá skutečnosti. Olej ze supermarketu jich má málo ze tří důvodů.",
    args: [
      { title: "Míchaný kvůli trvanlivosti, na úkor polyfenolů", text: "Průmyslový olej se míchá z olejů z různých zemí a sklizní, aby měl levnou, neutrální a stále stejnou chuť. Míchání a velké objemy ředí polyfenoly z čerstvě vylisovaného oleje. Právě ty mu dávají hořkost, pepřovost a zdravotní hodnotu." },
      { title: "Sklizený pozdě, lisovaný pomalu", text: "Polyfenolů je nejvíc v mladých zelených olivách. Velcí producenti sklízejí pozdě kvůli vyššímu výnosu a lisují až po mnoha hodinách nebo dnech. Do té doby velká část polyfenolů zmizí." },
      { title: "Starý dřív, než ho otevřeš", text: "Polyfenoly slábnou časem, světlem a teplem. Lahev, která strávila rok na cestě a v regálu, jich má mnohem méně než v den lisování, i když kdysi měla vysoký obsah polyfenolů." },
    ],
    footnote: (
      <p>
        K číslům: podíl zhruba 80 % olejů, které nesplňují normy, pochází z často citovaných nezávislých testů olejů „extra panenský“ ze supermarketů. Nejdůkladnější veřejná studie, kterou provedlo{" "}
        <a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, zjistila, že 69 % testovaných dovážených olejů nesplňovalo mezinárodní normy pro extra panenský olej. „Málo polyfenolů“ znamená méně, než je hranice pro zdravotní tvrzení EU, tedy 250 mg/kg (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>nař.&nbsp;(EU)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "Co je uvnitř",
    heading: "Tři látky, na kterých záleží",
    leadIn: (
      <>
        „Polyfenoly“ je souhrnný název. Většinu práce odvádějí tři látky a průměrný olej ze supermarketu jich má jen stopové množství. Laboratorní rozbor vidíš poprvé?{" "}
        <a href="/cz/blog/jak-cist-laboratorni-rozbor-olivoveho-oleje" style={{ ...refLink, color: "#ECA948" }}>Podívej se, jak ho číst</a>.
      </>
    ),
    items: [
      { name: "Oleokantal", icon: ICON.mortar, does: "Přírodní protizánětlivá látka, jejíž účinek se srovnává s ibuprofenem. Právě ona způsobuje pepřové škrábání v krku.", proof: "120 mg/kg", sub: "v naší Coratině · průměr v supermarketu ~45" },
      { name: "Oleacein", icon: ICON.olive, does: "Silný antioxidant, zkoumaný kvůli regulaci krevního tlaku a ochraně srdce a cév.", proof: "187 mg/kg", sub: "v naší Coratině · průměr v supermarketu ~20" },
      { name: "Hydroxytyrosol", icon: ICON.flask, does: "Jeden z nejlépe prozkoumaných antioxidantů z oliv. Právě na něm EU staví zdravotní tvrzení pro olivový olej.", proof: "základ zdravotního tvrzení EU", sub: "≥250 mg/kg hydroxytyrosolu a derivátů" },
    ],
  },
  science: {
    eyebrow: "Co říká věda",
    heading: "Proč se vyplatí hledat vysoký obsah polyfenolů",
    intro: "Olivový olej bohatý na polyfenoly stojí za vyšší cenu z důvodů, které jdou nad rámec chuti. Tři zjištění, každé z primárního zdroje.",
    evidence: [
      { claim: "Chrání cholesterol před oxidací", body: "Polyfenoly z olivového oleje pomáhají chránit krevní lipidy (LDL) před oxidačním poškozením. Je to jediný přínos olivového oleje pro zdraví, který EU formálně schválila. Platí jen pro oleje s nejméně 5 mg hydroxytyrosolu na 20 g (≈250 mg/kg).", source: "Nař. (EU) 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "Působí protizánětlivě, jako mikrodávka ibuprofenu", body: "Oleokantal, látka, která způsobuje pepřové pálení v krku, tlumí stejné enzymy COX-1 a COX-2 jako ibuprofen. Zhruba 50 g oleje s vysokým obsahem oleokantalu dodá asi desetinu dávky ibuprofenu.", source: "Beauchamp a kol., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "Je základem nejlépe doložené stravy pro zdravé srdce", body: "Ve studii PREDIMED byla středomořská strava bohatá na extra panenský olivový olej (~50 ml denně) spojena s asi o 30 % nižším počtem závažných kardiovaskulárních příhod u dospělých s vysokým rizikem než nízkotučná strava.", source: "Estruch a kol., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    guideLink: (
      <>
        Chceš vědět víc?{" "}
        <a href="/cz/blog/olivovy-olej-s-vysokym-obsahem-polyfenolu-pruvodce" className="underline underline-offset-4 hover:opacity-70 transition-opacity" style={{ color: "var(--ink)", fontWeight: 600 }}>Přečti si našeho průvodce olivovým olejem s vysokým obsahem polyfenolů</a>{" "}
        <span aria-hidden="true">→</span>
      </>
    ),
    disclaimer: "ATTIMO je potravina. Obsah polyfenolů měří laboratoř u každé šarže. Zdravotní souvislosti výše vycházejí z publikovaného výzkumu, na který odkazuje každý bod. Nejde o lékařskou radu a účinky se u každého liší.",
  },
  labReceipts: {
    heading: "Nemusíš nám věřit na slovo",
    intro: "Každá šarže jde do nezávislé laboratoře. Tady jsou kompletní rozbory, ze kterých pocházejí čísla na této stránce. Stáhni si je a ověř.",
  },
  index: {
    eyebrow: "Index polyfenolů olivového oleje",
    heading: "Všechny značky, které zveřejňují svá čísla, v jednom žebříčku",
    intro: "Hledali jsme po celém světě producenty olivového oleje, kteří zveřejňují obsah polyfenolů u svého aktuálního oleje, a našli jsme jich {total}. V žebříčku podle dvou doložených látek, oleokantalu a oleaceinu, je naše Coratina na {rank}. místě.",
    position: "ATTIMO Coratina, {rank}. místo z {ranked}",
    colBrand: "Značka · olej",
    colCompounds: "Oleokantal + oleacein",
    colTotal: "Celkem · metoda",
    cta: "Podívej se na celý index",
    note: "mg/kg, podle údajů zveřejněných výrobci. Ověřeno: {verified}.",
  },
  kleia: {
    heading: "Proč naše polyfenoly zůstávají vysoko",
    intro: "Vysoká čísla jsou výsledkem několika vědomých rozhodnutí: rané sklizně, jedné odrůdy, čerstvého lisování a stáčení. Průmyslová výroba tyto kroky vynechává, aby mohla vyrábět ve velkém.",
  },
  nav: { shop: "Obchod", compounds: "Složení", science: "Proč na tom záleží", lab: "Rozbory", index: "Index", how: "Jak to děláme" },
  faq: {
    heading: "Olivový olej s vysokým obsahem polyfenolů: časté dotazy",
    items: [
      { question: "Co je olivový olej s vysokým obsahem polyfenolů?", answer: "Olivový olej s vysokým obsahem polyfenolů je extra panenský olivový olej s neobvykle vysokou koncentrací polyfenolů, přírodních antioxidantů, které oliva vytváří. Jedna zákonná hranice neexistuje, ale za oleje s vysokým obsahem polyfenolů se obecně považují oleje nad úrovní zdravotního tvrzení EU, tedy 250 mg/kg. Oleje ATTIMO mají 400–1 000+ mg/kg. Průměrný extra panenský olej ze supermarketu má asi 150 mg/kg." },
      { question: "Kolik polyfenolů by měl mít olivový olej?", answer: "Průměrný extra panenský olej ze supermarketu má kolem 150 mg/kg. EU povoluje zdravotní tvrzení od 250 mg/kg hydroxytyrosolu a jeho derivátů (5 mg na 20 g oleje). Uznávané oleje s vysokým obsahem polyfenolů začínají kolem 400 mg/kg. Oleje ATTIMO mají podle laboratorních testů 400–1 000+ mg/kg, podle odrůdy." },
      { question: "Který olivový olej má nejvíc polyfenolů?", answer: "V naší nabídce má nejvyšší hodnotu Coratina d'Italia: 1 094 mg/kg. Následují Peranzana d'Italia s 598 mg/kg a Picual de España s 389 mg/kg. Coratina patří přirozeně k odrůdám oliv s nejvyšším obsahem polyfenolů na světě, proto ji představujeme jako vrchol naší nabídky." },
      { question: "Ovlivňují polyfenoly chuť?", answer: "Ano, přímo. Polyfenoly dávají čerstvému olivovému oleji pepřovost, hořkost a zelenou štiplavost. Pepřové škrábání v krku pochází hlavně od oleokantalu. Olej s vysokým obsahem polyfenolů, jako je Coratina, chutná výrazně a hořce. Peranzana je jemnější, ale i ona má vysoký obsah polyfenolů." },
      { question: "Jak se vysoký obsah polyfenolů zachová?", answer: "Třemi věcmi: raná sklizeň (olivy sbírané mladé a zelené, kdy mají nejvíc polyfenolů), lisování jedné odrůdy do několika hodin od sklizně a stáčení čerstvého oleje z nejnovější sklizně. Polyfenoly se rozkládají teplem, světlem, kyslíkem a časem, proto lisujeme za studena a odesíláme brzy po sklizni. Lahev skladuj mimo světlo a teplo. Spotřebuj ji do několika měsíců od otevření." },
      { question: "Je olivový olej s vysokým obsahem polyfenolů bio?", answer: "Naše Coratina a Peranzana mají certifikaci bio. U ostatních olejů pro nás certifikace není hlavním měřítkem. Dáváme přednost pěstování s minimálními zásahy, rané sklizni a kvalitě ověřené laboratoří. Všechny oleje posuzujeme podle stejného standardu, ať mají označení bio, nebo ne." },
    ],
  },
  blogHeading: "Další články o polyfenolech",
};

// ───────────────────────────── ITALIANO ─────────────────────────────
// Translated from the English block. Terms: italian-glossary (brain vault).
const it: HubContent = {
  meta: {
    title: "Olio EVO ricco di polifenoli | Analisi: 400–1.000+ mg/kg",
    description:
      "Acquista olio extravergine ricco di polifenoli, analizzato in laboratorio: 400–1.000+ mg/kg. Tre monocultivar in ordine di contenuto di polifenoli. Da €22.",
  },
  hero: {
    eyebrow: "Categoria · Olio extravergine di oliva",
    h1: "Olio extravergine di oliva ricco di polifenoli",
    subPre: "Oli extravergini monocultivar di raccolta anticipata, classificati per ciò che conta di più: un profilo ",
    subAccent: "ricco di polifenoli",
    subPost: " che senti all'assaggio e puoi verificare di persona con analisi di laboratorio trasparenti.",
    cta: "Scopri gli oli →",
  },
  range: {
    heading: "Acquista la nuova raccolta",
    subtitle:
      "Tutti e tre sono ricchi di polifenoli. A cambiare sono il gusto e l'intensità. Scegli in base al gusto, oppure fai il quiz per trovare il tuo.",
    quizPrompt: "Non sai quale scegliere?",
  },
  scale: {
    heading: "Quanti polifenoli dovrebbe avere un olio di oliva?",
    intro:
      "La legge non fissa un minimo, ma esistono dei riferimenti. Qui sotto vedi dove si colloca una tipica bottiglia da supermercato, dove l'UE fissa la soglia per l'indicazione sulla salute, dove si trova il noto olio Blueprint e dove rientrano gli oli ATTIMO.",
    cards: [
      { content: "I polifenoli sono gli antiossidanti a cui l'olio di oliva deve la sua fama di alimento salutare.", content2: "Sono anche ciò che rende amaro e piccante un olio fresco: gusto e benefici hanno la stessa origine." },
      { content: "Raggiungono il massimo nelle olive di raccolta anticipata e iniziano a calare appena l'olio è in bottiglia.", content2: "Calore, luce, tempo e blend ne abbassano il contenuto. Per questo la maggior parte delle bottiglie non arriva mai a un livello alto di polifenoli." },
      { content: "Sopra i 250 mg/kg, l'UE consente al produttore di riportare un'indicazione sulla salute documentata.", content2: "Gli oli ATTIMO hanno 400–1.000+ mg/kg, quindi ogni bottiglia supera la soglia con ampio margine." },
    ],
    citation: (
      <>
        La soglia UE di 250 mg/kg per l'indicazione sulla salute deriva dal requisito di 5 mg di idrossitirosolo e derivati ogni 20 g di olio, fissato dal{" "}
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={refLink}>Regolamento (UE) n.&nbsp;432/2012 della Commissione</a>. I 400 mg/kg sono il{" "}
        <a href="/it/blog/olio-bryan-johnson" style={refLink}>riferimento di Blueprint, reso popolare da Bryan Johnson</a>. Trovi altre informazioni nel nostro{" "}
        <a href="/it/blog/polifenoli-olio-di-oliva" style={refLink}>articolo sui polifenoli</a>.
      </>
    ),
  },
  problem: {
    heading: "Perché l'olio extravergine ricco di polifenoli è difficile da trovare",
    intro: "La parola “extravergine” non dice nulla sui polifenoli e spesso non corrisponde nemmeno al contenuto della bottiglia. L'olio da supermercato ne ha così pochi per tre motivi.",
    args: [
      { title: "Un blend pensato per durare, a scapito dei polifenoli", text: "L'olio industriale unisce oli di paesi e raccolte diverse per ottenere, a basso costo, un gusto neutro e sempre uguale. Il blend e i grandi volumi diluiscono i polifenoli dell'olio appena estratto, quelli che lo rendono amaro, piccante e salutare." },
      { title: "Raccolta tardiva, molitura lenta", text: "I polifenoli sono al massimo nelle olive giovani e verdi. I grandi produttori raccolgono tardi per avere una resa più alta e moliscono ore o giorni dopo, quando gran parte dei polifenoli è già andata persa." },
      { title: "Vecchio prima ancora di aprirlo", text: "I polifenoli calano con il tempo, la luce e il calore. Una bottiglia che ha passato un anno tra trasporto e scaffale ne ha molti meno rispetto al giorno dell'estrazione, anche se all'inizio ne era ricca." },
    ],
    footnote: (
      <p>
        Sui numeri: il tasso di non conformità dell'80% circa viene da test indipendenti, molto citati, su oli “extravergini” da supermercato. Lo studio pubblico più rigoroso, condotto dall'<a href={UC_DAVIS} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>UC&nbsp;Davis Olive Center (2010–11)</a>, ha rilevato che il 69% degli oli importati analizzati non rispettava gli standard internazionali per l'extravergine. “Povero di polifenoli” si riferisce alla soglia UE di 250 mg/kg per l'indicazione sulla salute (
        <a href={EUR_LEX} target="_blank" rel="noopener noreferrer" style={{ ...refLink, color: ACCENT }}>Reg.&nbsp;(UE)&nbsp;432/2012</a>).
      </p>
    ),
  },
  compounds: {
    eyebrow: "Cosa contiene",
    heading: "I tre composti che contano",
    leadIn: (
      <>
        “Polifenoli” è un termine generale. Tre composti fanno gran parte del lavoro, e in un olio medio da supermercato si misurano appena. È la prima volta che leggi un'analisi di laboratorio?{" "}
        <a href="/it/blog/come-leggere-analisi-olio-di-oliva" style={{ ...refLink, color: "#ECA948" }}>Ecco come si legge</a>.
      </>
    ),
    items: [
      { name: "Oleocantale", icon: ICON.mortar, does: "Un antinfiammatorio naturale, il cui effetto è stato paragonato a quello dell'ibuprofene. È la causa del pizzicore in gola.", proof: "120 mg/kg", sub: "nella nostra Coratina · media supermercato ~45" },
      { name: "Oleaceina", icon: ICON.olive, does: "Un potente antiossidante, studiato per la regolazione della pressione sanguigna e la protezione cardiovascolare.", proof: "187 mg/kg", sub: "nella nostra Coratina · media supermercato ~20" },
      { name: "Idrossitirosolo", icon: ICON.flask, does: "Uno degli antiossidanti dell'oliva più studiati. È il composto su cui l'UE ha costruito l'indicazione sulla salute per l'olio di oliva.", proof: "Base dell'indicazione UE", sub: "≥250 mg/kg di idrossitirosolo e derivati" },
    ],
  },
  science: {
    eyebrow: "Cosa dice la scienza",
    heading: "Perché vale la pena cercare un olio ricco di polifenoli",
    intro: "Un olio di oliva ricco di polifenoli vale il suo prezzo anche per ragioni che vanno oltre il gusto. Tre risultati, ciascuno da una fonte primaria.",
    evidence: [
      { claim: "Protegge il colesterolo dall'ossidazione", body: "Con 20 g al giorno, i polifenoli dell'olio di oliva contribuiscono alla protezione dei lipidi ematici (LDL) dallo stress ossidativo. È l'unico beneficio dell'olio di oliva per la salute approvato formalmente dall'UE, riservato agli oli con almeno 5 mg di idrossitirosolo ogni 20 g (≈250 mg/kg).", source: "Reg. (UE) 432/2012 (EFSA)", href: EUR_LEX },
      { claim: "È antinfiammatorio, come una microdose di ibuprofene", body: "È stato dimostrato che l'oleocantale, il composto che fa pizzicare la gola, inibisce gli stessi enzimi COX-1 e COX-2 dell'ibuprofene. Circa 50 g di un olio ricco di oleocantale apportano più o meno un decimo di una dose di ibuprofene.", source: "Beauchamp et al., Nature (2005)", href: "https://www.nature.com/articles/437045a" },
      { claim: "È alla base della dieta con più prove per la salute del cuore", body: "Nello studio PREDIMED, una dieta mediterranea ricca di olio extravergine di oliva (~50 ml al giorno) è stata associata a circa il 30% in meno di eventi cardiovascolari maggiori negli adulti ad alto rischio, rispetto a una dieta povera di grassi.", source: "Estruch et al., NEJM (2018)", href: "https://www.nejm.org/doi/full/10.1056/NEJMoa1800389" },
    ],
    guideLink: (
      <>
        Vuoi approfondire?{" "}
        <a href="/it/blog/olio-ricco-di-polifenoli-guida" className="underline underline-offset-4 hover:opacity-70 transition-opacity" style={{ color: "var(--ink)", fontWeight: 600 }}>Leggi la nostra guida completa all'olio ricco di polifenoli</a>{" "}
        <span aria-hidden="true">→</span>
      </>
    ),
    disclaimer: "ATTIMO è un alimento. Il contenuto di polifenoli è misurato in laboratorio per ogni lotto. Le informazioni sulla salute qui sopra vengono dalle ricerche pubblicate, con il link accanto a ogni punto. Non sono un parere medico e i risultati variano da persona a persona.",
  },
  labReceipts: {
    heading: "Non devi crederci sulla parola",
    intro: "Ogni lotto va a un laboratorio indipendente. Qui trovi i certificati completi da cui vengono i numeri di questa pagina: scaricali e controlla di persona.",
  },
  index: {
    eyebrow: "Indice dei polifenoli dell'olio di oliva",
    heading: "Tutte le marche che pubblicano i loro valori, in classifica",
    intro: "Abbiamo cercato in tutto il mondo i produttori di olio di oliva che pubblicano il contenuto di polifenoli del loro olio attuale e ne abbiamo trovati {total}. Nella classifica per i due composti documentati, oleocantale e oleaceina, la nostra Coratina è al numero {rank}.",
    position: "ATTIMO Coratina, numero {rank} su {ranked}",
    colBrand: "Marca · olio",
    colCompounds: "Oleocantale + oleaceina",
    colTotal: "Totale · metodo",
    cta: "Vedi l'indice completo",
    note: "mg/kg, come pubblicati da ciascun produttore. Ultima verifica: {verified}.",
  },
  kleia: {
    heading: "Perché il nostro olio resta ricco di polifenoli",
    intro: "I numeri alti sono il risultato di poche scelte precise: raccolta anticipata, una sola varietà, olio estratto e imbottigliato fresco. Sono le stesse scelte a cui l'olio industriale rinuncia per produrre su larga scala.",
  },
  nav: { shop: "Acquista", compounds: "Cosa contiene", science: "Perché conta", lab: "Analisi", index: "Indice", how: "Come lavoriamo" },
  faq: {
    heading: "Olio ricco di polifenoli: domande frequenti",
    items: [
      { question: "Che cos'è un olio di oliva ricco di polifenoli?", answer: "Un olio di oliva ricco di polifenoli è un olio extravergine con una concentrazione insolitamente alta di polifenoli, gli antiossidanti naturali prodotti dall'oliva. Non esiste un'unica soglia di legge, ma in genere si considerano ricchi di polifenoli gli oli sopra i 250 mg/kg, il livello dell'indicazione sulla salute dell'UE. Gli oli ATTIMO hanno 400–1.000+ mg/kg, contro i circa 150 mg/kg dell'extravergine medio da supermercato." },
      { question: "Quanti polifenoli dovrebbe avere un olio di oliva?", answer: "L'extravergine medio da supermercato si aggira sui 150 mg/kg. L'UE consente un'indicazione sulla salute a partire da 250 mg/kg di idrossitirosolo e derivati (5 mg ogni 20 g di olio). Gli oli riconosciuti come ricchi di polifenoli partono da circa 400 mg/kg. Gli oli ATTIMO, analizzati in laboratorio, hanno 400–1.000+ mg/kg a seconda della varietà." },
      { question: "Quale olio di oliva ha più polifenoli?", answer: "Tra i nostri oli, la Coratina d'Italia ha il valore più alto con 1.094 mg/kg, seguita dalla Peranzana d'Italia con 598 mg/kg e dalla Picual de España con 389 mg/kg. La Coratina è per natura una delle varietà di olive più ricche di polifenoli al mondo, e per questo la presentiamo come il vertice della gamma." },
      { question: "I polifenoli influiscono sul gusto?", answer: "Sì, in modo diretto. I polifenoli danno all'olio fresco il piccante, l'amaro e la nota verde e pungente. Il pizzicore in gola viene in gran parte dall'oleocantale. Un olio ricco di polifenoli come la Coratina è deciso e amaro. Uno più delicato come la Peranzana è più morbido, ma resta ricco di polifenoli." },
      { question: "Come si conserva un contenuto alto di polifenoli?", answer: "Con tre accorgimenti: raccolta anticipata (olive colte giovani e verdi, quando i polifenoli sono al massimo), molitura di una sola varietà entro poche ore dalla raccolta e imbottigliamento dell'olio fresco dell'ultima raccolta. I polifenoli si degradano con calore, luce, ossigeno e tempo, quindi estraiamo a freddo e spediamo poco dopo la raccolta. Tieni la bottiglia lontano da luce e calore e consumala entro pochi mesi dall'apertura." },
      { question: "L'olio ricco di polifenoli è biologico?", answer: "La nostra Coratina e la nostra Peranzana sono certificate biologiche. Per gli altri oli la certificazione non è il criterio principale: diamo la precedenza a un'agricoltura a basso intervento, alla raccolta anticipata e alla qualità verificata in laboratorio. Ogni olio segue lo stesso standard, con o senza etichetta bio." },
    ],
  },
  blogHeading: "Altri articoli sui polifenoli",
};

export const HUB_CONTENT: Record<"en" | "de" | "fr" | "sv" | "da" | "nl" | "pl" | "cs" | "it", HubContent> = { en, de, fr, sv, da, nl, pl, cs, it };

// Canonical paths for each localised hub. Slugs are TRANSLATED (not just
// prefixed) so each ranks its native keyword. Shared by the routes + the
// hreflang cluster + the sitemap so they never drift.
const HUB_ORIGIN = "https://attimo-oil.com";
export const HUB_SLUGS = {
  en: "/high-polyphenol-olive-oil",
  de: "/de/polyphenolreiches-olivenoel",
  fr: "/fr/huile-olive-riche-polyphenols",
  sv: "/se/polyfenolrik-olivolja",
  da: "/dk/polyfenolrig-olivenolie",
  nl: "/nl/polyfenolrijke-olijfolie",
  pl: "/pl/oliwa-bogata-w-polifenole",
  cs: "/cz/olivovy-olej-s-vysokym-obsahem-polyfenolu",
  it: "/it/olio-extravergine-ricco-di-polifenoli",
} as const;

// hreflang cluster shared by every localised hub page. Only list a locale once
// its page is actually live — a stale hreflang to a 404 hurts.
export const HUB_HREFLANGS = [
  { hreflang: "en", href: HUB_ORIGIN + HUB_SLUGS.en },
  { hreflang: "de", href: HUB_ORIGIN + HUB_SLUGS.de },
  { hreflang: "fr", href: HUB_ORIGIN + HUB_SLUGS.fr },
  { hreflang: "sv", href: HUB_ORIGIN + HUB_SLUGS.sv },
  { hreflang: "da", href: HUB_ORIGIN + HUB_SLUGS.da },
  { hreflang: "nl", href: HUB_ORIGIN + HUB_SLUGS.nl },
  { hreflang: "pl", href: HUB_ORIGIN + HUB_SLUGS.pl },
  { hreflang: "cs", href: HUB_ORIGIN + HUB_SLUGS.cs },
  { hreflang: "it", href: HUB_ORIGIN + HUB_SLUGS.it },
  { hreflang: "x-default", href: HUB_ORIGIN + HUB_SLUGS.en },
];
