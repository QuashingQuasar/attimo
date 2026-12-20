import type { MarketGuideContent, ShipEvidence } from "./types";

// Shipping evidence per Index entry id, Czechia. Read on each seller's own
// shipping or product page on 2026-12-20; "not stated" means the page did not
// say. Ids are the latest-harvest entries of src/content/polyphenol-index/*.yaml
// (the page loads getIndexEntries({ latest: true })). English master copy:
// ~/brain/Attimo/edits/cz-buying-guide-en.md.
export const CZ_SHIPPING: Record<string, ShipEvidence> = {
  "rapunzel-polyphenolia": { ships: "yes", basis: "lists country", route: "retailer", seller: "Piccantino", days: "do 2 pracovních dnů", cost: "139 Kč", free_from: "1 290 Kč", quote: "Česká republika: Standardní doprava zdarma od 1 290,00 Kč", source_url: "https://www.piccantino.cz/rapunzel/organic-extra-virgin-polyphenolia-olive-oil", checked: "2026-12-20", notes: "Český e-shop prodejce Piccantino, lahev 250 ml za 340 Kč; e-shop Rapunzel doručuje jen do Německa a Rakouska" },
  "oro-del-desierto-picual": { ships: "yes", basis: "lists country", route: "retailer", seller: "Oliva Oliva", days: "not stated", cost: "25 € bez DPH (do 2 kg)", quote: "Bulgaria, Cyprus, Croatia, Slovakia, Slovenia, Estonia, Hungary, Latvia, Lithuania, Poland, Czech Republic, Romania", source_url: "https://olivaoliva.com/en/content/9-shipping-costs", checked: "2026-12-20", notes: "Přes španělský e-shop Oliva Oliva; Česko je v zóně V, ceny bez DPH, doba doručení neuvedena" },
  "olvlimits-green-machine-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "2–6 pracovních dnů", cost: "not stated", free_from: "50 €", quote: "Orders ship from the Netherlands, with fast delivery across the EU.", source_url: "https://www.sourceknown.com/en-be/policies/shipping-policy", checked: "2026-12-20", notes: "OlvLimits teď funguje jako SOURCE KNOWN (olvlimits.com přesměrovává na sourceknown.com); posílá z Nizozemska, do EU za 2–6 pracovních dnů, Česko není uvedeno zvlášť" },
  "pj-kabos-phenolic-shot-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "zdarma", quote: "Free EU shipping on all orders!", source_url: "https://www.pjkabos.gr/policies/shipping-policy", checked: "2026-12-20", notes: "Doprava v rámci EU zdarma; doba doručení neuvedena" },
  "pamako-monovarietal": { ships: "yes", basis: "EU-wide statement", route: "webshop", seller: "Pamako UK", days: "not stated", cost: "£19.99", quote: "EU delivery is £19.99.", source_url: "https://www.pamako.co.uk/", checked: "2026-12-20", notes: "Řecký web nemá e-shop; britský e-shop Pamako posílá do EU za 19,99 £" },
  "morocco-gold": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "zdarma", quote: "Standard delivery within the USA, Canada, Australia, Europe & UK – Free", source_url: "https://morocco-gold.com/shop/morocco-gold-extra-virgin-olive-oil/", checked: "2026-12-20", notes: "Standardní doprava do Evropy zdarma; doba doručení pro jednotlivé země neuvedena" },
  "olive-oil-club-picholine": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", free_from: "100 €", quote: "We ship all over Europe - Free delivery above €100", source_url: "https://oliveoilclub.myshopify.com/", checked: "2026-12-20", notes: "Posílá po celé Evropě, od 100 € zdarma; cena dopravy pod touto částkou a doba doručení neuvedeny" },
  "deliba-ottobratico": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", quote: "Orders to supported destinations in Europe and the United Kingdom are fulfilled from Italy", source_url: "https://delibaoliveoil.com/policies/shipping-policy", checked: "2026-12-20", notes: "Posílá z Itálie do Evropy; země, cena a doba doručení se ukážou až v pokladně" },
  "the-governor-limited-2627": { ships: "yes", basis: "EU-wide statement", route: "retailer", seller: "The Olivest", days: "3–6 pracovních dnů", cost: "not stated", free_from: "349 €", quote: "Free shipping for orders in Europe more than €349 EUR (vat included) delivered via DHL Economy shipping method.", source_url: "https://theolivest.com/policies/shipping-policy", checked: "2026-12-20", notes: "E-shop výrobce doručuje jen ve Spojeném království; řecký e-shop The Olivest posílá po Evropě, DHL Express za 3–6 pracovních dnů, cena dopravy se spočítá v pokladně" },
  "fratelli-carbone-deciso-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "15 €", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Posílá z lisovny v Basilicatě; do EU za 15 €, doba doručení do EU neuvedena" },
  "fratelli-carbone-equilibrato-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "15 €", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Stejný e-shop a stejné podmínky jako u Deciso" },
  "blueprint-snake-oil": { ships: "yes", basis: "worldwide statement", route: "webshop", days: "1–3 týdny", cost: "not stated", quote: "We ship internationally from multiple fulfillment locations, including warehouses in Hong Kong and Singapore", source_url: "https://blueprint.bryanjohnson.com/en-cz/policies/shipping-policy", checked: "2026-12-20", notes: "Vlastní e-shop s verzí pro Česko (ceny v Kč); Česko není v tabulce doručení uvedeno, ostatní země 1–3 týdny" },
  "olio-intini-coratina": { ships: "not stated", basis: "none", route: "request", days: "not stated", cost: "not stated", quote: "Per spedizioni all’estero o richieste particolari compilate il form contatti e cercheremo di soddisfare le vostre esigenze.", source_url: "https://oliointini.it/prodotto/coratina/", checked: "2026-12-20", notes: "Do zahraničí na vyžádání přes kontaktní formulář" },
  "laconiko-zoi-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "", source_url: "https://laconiko.com/", checked: "2026-12-20", notes: "E-shop v USA bez pravidel dopravy na webu; doprava do Česka nepotvrzena" },
  "marina-palusci-novus-2627": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Op dit moment verzenden wij uitsluitend binnen Nederland.", source_url: "https://olijfoliemarkt.nl/policies/shipping-policy", checked: "2026-12-20", notes: "Prodejce posílá jen v rámci Nizozemska" },
  "olivea-ultra-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Olive oil ships within the US only.", source_url: "https://www.myolivea.com/pages/llms-full-txt", checked: "2026-12-20", notes: "Olivový olej jen v USA" },
  "kyoord-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Kyoord is currently shipping to addresses in the United States and Canada.", source_url: "https://kyoord.com/policies/shipping-policy", checked: "2026-12-20", notes: "Jen USA a Kanada" },
  "oleum-crete-koroneiki": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Free delivery on all UAE orders.", source_url: "https://oleumcrete.ae/policies/shipping-policy", checked: "2026-12-20", notes: "Jen Spojené arabské emiráty" },
  "sakellaropoulos-fyllikon": { ships: "not stated", basis: "none", route: "none", days: "not stated", quote: "Telephone Orders 6932309909", source_url: "https://www.bioarmonia.gr/products", checked: "2026-12-20", notes: "Jen telefonické objednávky v Řecku" },
};

export const cs: MarketGuideContent = {
  lang: "cs",
  slug: "/cz/nejlepsi-olivovy-olej",
  market: "Česko",
  country: "Czechia",
  daysUnit: "pracovních dnů",
  siblings: [],
  updated: "20. prosince 2026",
  meta: {
    title: "Nejlepší olivový olej podle laboratorních testů | ATTIMO",
    description:
      "Test olivových olejů podle laboratorních rozborů. Které oleje s vysokým obsahem polyfenolů si objednáš do Česka, kolik polyfenolů mají, jak je laboratoř změřila a kolik stojí doprava do Česka. Aktualizováno {updated}.",
  },
  nav: { glance: "Oleje", criteria: "Kritéria", table: "Srovnání", oils: "Jednotlivé oleje", number: "Hodnota", faq: "FAQ" },
  hero: {
    eyebrow: "Průvodce nákupem · Česko",
    h1: "Nejlepší olivový olej podle laboratorních testů",
    lead: "Test olivových olejů podle laboratorních rozborů: všechny oleje s vysokým obsahem polyfenolů, které si objednáš do Česka, porovnané podle polyfenolů, ceny a dopravy.",
    cta: "Prohlédni si oleje",
    ctaSecondary: "Na co se dívat",
    updatedLabel: "Aktualizováno",
    checkedLine: "Údaje z webu každého výrobce",
  },
  glance: {
    eyebrow: "",
    h2: "{n} olejů se zveřejněnou hodnotou polyfenolů",
    introPre: "Nahoře jsou oleje s nejvyšším obsahem oleokantalu a oleaceinu, stejně jako v ",
    introLink: "Indexu polyfenolů",
    introPost: ". Jsou to dva nejlépe prozkoumané polyfenoly. Laboratoře je měří stejně, ať použijí jakoukoli metodu. Oleje, které zveřejňují jen celkový součet, jsou na konci.",
    labels: { value: "€ za 100 mg oleokantalu + oleaceinu", attimoName: "ATTIMO Coratina", attimoSub: "Belgická značka · také Peranzana a Picual", price: "Cena", priceNote: "cena výrobce, {verified}", method: "Měřeno metodou", methodLink: "co to znamená?", compounds: "Oleokantal + oleacein", total: "Polyfenoly celkem", buy: "Nákup", cost: "Doprava", days: "Doručení", source: "Zdroj", notStated: "neuvedeno", attimoAlso: "Také {peranzana} a {picual}" },
  },
  criteria: {
    eyebrow: "Na co se dívat",
    h2: "Dobrý olivový olej s vysokým obsahem polyfenolů uvádí datum sklizně, laboratorní rozbor, metodu měření a doručení",
    intro: "",
    items: [
      { key: "report", title: "Laboratorní rozbor, který si můžeš otevřít", text: "Polyfenoly jsou látky, díky kterým je olivový olej hořký a pepřový. Stojí za většinou prozkoumaných zdravotních účinků olivového oleje. Číslo na etiketě je tvrzení. Rozbor se jménem laboratoře ti ho dovolí ověřit.", weight: 30, icon: "/icons/flask.svg" },
      { key: "delivery", title: "Doprava do Česka", text: "Mnoho značek oleje s vysokým obsahem polyfenolů prodává jen ve Spojených státech. Web prodejce by měl uvádět Česko, nebo psát, že doručuje po celé EU, a k tomu cenu dopravy a dobu doručení.", weight: 30, icon: "/icons/branch-2.svg" },
      { key: "method", title: "Metoda měření vedle hodnoty", text: "Laboratoře měří polyfenoly různými metodami. Stejný olej může mít podle jedné metody o 20 až 48 % vyšší hodnotu než podle jiné. Hodnotu bez metody proto nejde porovnat.", weight: 20, icon: "/icons/olive.svg" },
      { key: "origin", title: "Datum sklizně a název odrůdy", text: "Polyfenolů ubývá ode dne, kdy se olej vylisuje. Datum sklizně tedy říká, kolik jich v oleji ještě zbývá. Oleje ze supermarketu ho uvádějí jen zřídka, protože míchají oleje z několika sklizní.", weight: 20, icon: "/icons/basket-2.svg" },
    ],
  },
  table: {
    eyebrow: "Srovnání",
    h2: "Porovnej oleje podle polyfenolů, ceny a dopravy",
    intro: "Klikni na sloupec a tabulka se podle něj seřadí. Klikni na olej a otevře se jeho karta.",
    footnotes: [
      "Polyfenoly v mg/kg, z laboratorního rozboru každého výrobce.",
      "Ceny výrobců (stav: {verified}). Ceny v dolarech a librách jsme přepočítali na eura kurzem Evropské centrální banky. Cenu ATTIMO v korunách jsme přepočítali kurzem 24,500 Kč za euro (ECB, 18. prosince 2026).",
      "Ceny dopravy podle webu prodejce ke dni {checked}. Částky v korunách uvádí sám prodejce.",
    ],
    cols: { oil: "Olej", compounds: "Oleokantal + oleacein", total: "Polyfenoly celkem", method: "Metoda měření", price: "Cena za 500 ml", value: "Cena za 100 mg oleokantalu + oleaceinu", buy: "Nákup v Česku", days: "Doručení", score: "Skóre" },
    buy: { webshop: "E-shop, doručuje do Česka", webshopEu: "E-shop, doručuje po celé EU", webshopWorld: "E-shop, doručuje do zahraničí", retailer: "Přes obchod", distributor: "Přes distributora", request: "Na vyžádání" },
    footnote: "Polyfenoly v mg/kg, z laboratorního rozboru každého výrobce. Ceny výrobců (stav: {verified}). Ceny dopravy podle webu prodejce ke dni {checked}.",
    links: {
      index: { title: "Index polyfenolů", text: "Všechny olivové oleje na světě, které zveřejňují hodnotu polyfenolů, na jedné stránce, seřazené podle dvou hlavních látek." },
      methods: { title: "Proč se metody liší", text: "HPLC, NMR a Folin-Ciocalteu dávají pro stejný olej různé hodnoty. Co která metoda měří a co lze porovnávat." },
    },
  },
  oils: {
    eyebrow: "Jednotlivé oleje",
    h2: "Co který olej uvádí a co ne",
    intro: "Stejná čtyři kritéria, rozepsaná pro každý olej. Plusy a minusy vycházejí přímo z toho, co zveřejňuje výrobce.",
    labels: { score: "Skóre", pros: "Plusy", cons: "Minusy", forWho: "Pro koho", standsOut: "Čím vyniká", buy: "Nákup", price: "Cena", source: "Zdroj", priceOnSite: "neuvedeno" },
    pros: { report: "Laboratorní rozbor online", hplc: "Oleokantal a oleacein uvedené zvlášť", method: "Metoda uvedena", origin: "Odrůda a sklizeň uvedeny", shipsNl: "Doručuje do Česka, {days}", shipsEu: "Doručuje po celé EU" },
    cons: { nmr: "Součet změřený metodou NMR: počítá v plné váze dlouhý seznam fenolových látek včetně těžkých odvozených molekul, a proto u stejného oleje vychází o 20 až 48 % výš než HPLC. Porovnávej podle oleokantalu + oleaceinu.", shipping: "Doprava {cost}", shippingFree: "Doprava {cost}, zdarma od {free}", noReport: "Žádný rozbor k otevření", noMethod: "Metoda neuvedena", totalOnly: "Jen celkový součet, bez jednotlivých látek", noDays: "Doba doručení do Česka neuvedena", nlNotNamed: "Česko není uvedeno zvlášť", noOrigin: "Odrůda nebo sklizeň neuvedeny" },
    perOil: {
      "attimo-coratina-2627": { cons: ["V Česku ho zatím neprodává žádný obchod"], forWho: "Pro ty, kdo pijí olivový olej každý den jako shot, nebo hledají silný, hořký a pepřový olej na dochucení jídel.", standsOut: "Certifikované bio. Laboratorní rozbor, metoda, odrůda i datum sklizně jsou online." },
      "rapunzel-polyphenolia": { forWho: "Pro ty, kdo chtějí platit v korunách v obchodě, který doručuje do Česka: český e-shop Piccantino prodává lahev 250 ml za 340 Kč." },
      // Czech text for latest-harvest entries that have no note in the Index content.
      "the-governor-limited-2627": { standsOut: "Lianolia z Agios Mattheos na Korfu, lisovaná ve vlastním lisu The Governor. Certifikát 2026/27 uvádí měsíc sklizně, datum výroby i lis." },
      "olvlimits-green-machine-2627": { standsOut: "OlvLimits se od roku 2026 jmenuje SOURCE KNOWN. Nizozemská značka, která plní do lahví apulijskou Coratinu z rané sklizně. Certifikát 2026/27 uvádí celkem 1 733 metodou NMR, z toho dvě hlavní látky tvoří zhruba šestinu." },
      "pj-kabos-phenolic-shot-2627": { standsOut: "Hodnota 2026/27, 818 mg/kg metodou HPLC, je uvedená v popisu produktu, bez dokumentu a bez jednotlivých látek. Za sklizeň 2025/26 měl stejný olej 1 473 metodou NMR a 995 metodou HPLC." },
      "fratelli-carbone-deciso-2627": { standsOut: "Coratina z vnitrozemí Basilicaty, lisovaná 16. října 2026, prodávaná v kartonech po šesti lahvích 0,75 l." },
      "fratelli-carbone-equilibrato-2627": { standsOut: "Směs odrůd Peranzana, Favolosa a třetí odrůdy, kterou výrobce píše jako Coriana. Každá se lisuje zvlášť a pak se spojí. Laboratorní rozbor neuvádí rok sklizně a nese datum 6. listopadu 2026." },
    },
  },
  number: {
    eyebrow: "Hodnota",
    h2: "Jak číst hodnotu polyfenolů",
    intro: "Hodnota polyfenolů je počet miligramů polyfenolů v kilogramu oleje. Co znamená, rozhodují dvě věci: které látky se započítaly a jak.",
    steps: [
      { title: "Součet zahrnuje desítky látek", text: "Dvě z nich, oleokantal a oleacein, jsou nejlépe prozkoumané. Oleokantal způsobuje pepřové škrábání v krku." },
      { title: "Metoda měření mění součet", text: "NMR počítá delší seznam látek než HPLC, takže u stejného oleje ukáže vyšší hodnotu. Obě hodnoty jsou správné." },
      { title: "Oleokantal a oleacein jdou porovnat napříč metodami", text: "Laboratoře měří tyto dvě látky stejně, s rozdílem do zhruba 10 %. Proto jsou nejférovějším základem pro srovnání olejů měřených různými metodami." },
    ],
    cta: "Jak funguje každá metoda měření",
    visual: { title: "Různé metody dávají různé hodnoty polyfenolů", caption: "Oba součty i hodnota oleokantalu + oleaceinu pocházejí ze dvou certifikátů, které výrobce zveřejnil pro stejný olej.", compounds: "Oleokantal + oleacein, NMR" },
  },
  avoid: {
    eyebrow: "Co nechat v regálu",
    h2: "Čtyři důvody vrátit lahev do regálu",
    items: [
      { title: "Chybí datum sklizně", text: "Samotné datum minimální trvanlivosti neřekne, jak je olej starý." },
      { title: "„Bohatý na polyfenoly“ bez čísla", text: "Bez miligramů na kilogram nejde tvrzení ověřit ani porovnat." },
      { title: "Hodnota bez metody a rozboru", text: "Nejde ji porovnat s jinými oleji ani ověřit." },
      { title: "„Extra panenský“ jako jediné tvrzení o kvalitě", text: "Extra panenský je minimální třída této kategorie. O čerstvosti ani o polyfenolech neříká nic." },
    ],
  },
  attimo: {
    eyebrow: "ATTIMO v Česku",
    h2: "Tři jednoodrůdové oleje z rané sklizně",
    intro: "Čerstvé z poslední sklizně, s laboratorním rozborem online.",
  },
  faq: {
    heading: "Často kladené otázky",
    items: [
      { question: "Doručuje ATTIMO do Česka?", answer: "Ano. Doprava stojí {standard} a od {freeFrom} je zdarma. Doručení trvá od {daysText}." },
      { question: "Jak zaplatím v Česku?", answer: "Platíš v korunách, kartou, přes Apple Pay nebo Google Pay." },
      { question: "Který olej dostupný v Česku má nejvyšší hodnotu polyfenolů?", answer: "Záleží na tom, jak se měřila. Tabulka ukazuje každou zveřejněnou hodnotu s její metodou a dvě hlavní látky ve vlastním sloupci. ATTIMO Coratina 26/27 má 1 094 mg/kg (HPLC, metoda IOC 2), z toho 307 mg/kg oleokantalu a oleaceinu." },
      { question: "Jsou v testu i oleje ze supermarketu, třeba z Lidlu, Albertu, Kauflandu nebo Globusu?", answer: "Ne. Tento průvodce porovnává oleje, jejichž výrobce zveřejňuje hodnotu polyfenolů s laboratorním rozborem. Oleje ze supermarketu většinou neuvádějí hodnotu polyfenolů ani datum sklizně, takže do tabulky není co zapsat. Spotřebitelské testy olivových olejů ze supermarketu odpovídají na jinou otázku: jestli olej v laboratoři a při ochutnávce splní třídu extra panenský." },
      { question: "Jak porovnat různé značky?", answer: "Stejně jako tento průvodce. Nejdřív skutečné datum sklizně na lahvi: podle něj poznáš, jak je olej starý. Pak hodnota polyfenolů s laboratorním rozborem a metodou, kterou se měřila, protože různé metody dávají pro stejný olej různé hodnoty. Když se metody liší, porovnávej podle oleokantalu a oleaceinu, které každá laboratoř uvádí zvlášť. Nakonec si na webu značky ověř, jestli doručuje do Česka, za kolik dní a za kolik peněz." },
      { question: "Koupím ATTIMO v obchodě v Česku?", answer: "Zatím přes e-shop. Obchody, které ATTIMO prodávají, sem doplníme, jakmile nějaké budou." },
      { question: "Kdy posíláte olej ze sklizně 26/27?", answer: "Lisování začalo v polovině října 2026. Objednávky posíláme od začátku ledna 2027." },
      { question: "Jak skladovat olivový olej s vysokým obsahem polyfenolů?", answer: "V temnu, v chladu a dobře zavřený. Světlo, kyslík a teplo polyfenoly rozkládají. Otevřenou lahev spotřebuj během několika měsíců." },
    ],
  },
  verdict: {
    eyebrow: "Naše rada",
    h2: "Vyber si olej, který si můžeš ověřit od začátku do konce",
    body: "Vysoká hodnota má cenu jen s rozborem, metodou a datem sklizně, u značky, která uvádí, že doručuje do Česka.",
    cta: "Prohlédni si oleje ATTIMO",
  },
};
