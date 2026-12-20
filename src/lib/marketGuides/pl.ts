import type { MarketGuideContent, ShipEvidence } from "./types";

// Shipping evidence per Index entry id, Poland. Read on each seller's own
// shipping or product page on 2026-12-20; "not stated" means the page did not
// say. Ids are the latest-harvest entries of src/content/polyphenol-index/*.yaml
// (the page loads getIndexEntries({ latest: true })). English master copy:
// ~/brain/Attimo/edits/pl-buying-guide-en.md.
export const PL_SHIPPING: Record<string, ShipEvidence> = {
  "rapunzel-polyphenolia": { ships: "yes", basis: "lists country", route: "retailer", seller: "Piccantino", days: "not stated", cost: "31,90 zł", free_from: "229 zł", quote: "Polska: Darmowa wysyłka standardowa od 229,00 zł", source_url: "https://www.piccantino.pl/rapunzel/organic-extra-virgin-polyphenolia-olive-oil", checked: "2026-12-20", notes: "Polski sklep austriackiego sprzedawcy Piccantino, butelka 250 ml za 57 zł; sklep Rapunzel wysyła tylko do Niemiec i Austrii" },
  "oro-del-desierto-picual": { ships: "yes", basis: "lists country", route: "retailer", seller: "Oliva Oliva", days: "not stated", cost: "€25 netto (do 2 kg)", quote: "Bulgaria, Cyprus, Croatia, Slovakia, Slovenia, Estonia, Hungary, Latvia, Lithuania, Poland, Czech Republic, Romania", source_url: "https://olivaoliva.com/en/content/9-shipping-costs", checked: "2026-12-20", notes: "Przez hiszpański sklep Oliva Oliva; Polska jest w strefie V, ceny bez VAT, czas dostawy nie podany" },
  "olvlimits-green-machine-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "2–6 dni roboczych", cost: "not stated", free_from: "€50", quote: "Orders ship from the Netherlands, with fast delivery across the EU.", source_url: "https://www.sourceknown.com/en-be/policies/shipping-policy", checked: "2026-12-20", notes: "OlvLimits działa teraz jako SOURCE KNOWN (olvlimits.com przekierowuje na sourceknown.com); wysyłka z Holandii, UE 2–6 dni roboczych, Polska nie jest wymieniona" },
  "pj-kabos-phenolic-shot-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratis", quote: "Free EU shipping on all orders!", source_url: "https://www.pjkabos.gr/policies/shipping-policy", checked: "2026-12-20", notes: "Darmowa wysyłka w UE; czas dostawy nie podany" },
  "pamako-monovarietal": { ships: "yes", basis: "EU-wide statement", route: "webshop", seller: "Pamako UK", days: "not stated", cost: "£19.99", quote: "EU delivery is £19.99.", source_url: "https://www.pamako.co.uk/", checked: "2026-12-20", notes: "Grecka strona nie ma sklepu; brytyjski sklep Pamako wysyła do UE za 19,99 £" },
  "morocco-gold": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratis", quote: "Standard delivery within the USA, Canada, Australia, Europe & UK – Free", source_url: "https://morocco-gold.com/shop/morocco-gold-extra-virgin-olive-oil/", checked: "2026-12-20", notes: "Darmowa wysyłka standardowa do Europy; czas dostawy nie podany dla poszczególnych krajów" },
  "olive-oil-club-picholine": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", free_from: "€100", quote: "We ship all over Europe - Free delivery above €100", source_url: "https://oliveoilclub.myshopify.com/", checked: "2026-12-20", notes: "Wysyłka w całej Europie, gratis od 100 €; koszt poniżej tej kwoty i czas dostawy nie podane" },
  "deliba-ottobratico": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", quote: "Orders to supported destinations in Europe and the United Kingdom are fulfilled from Italy", source_url: "https://delibaoliveoil.com/policies/shipping-policy", checked: "2026-12-20", notes: "Wysyłka z Włoch do Europy; kraje, koszt i czas dostawy widać dopiero przy kasie" },
  "the-governor-limited-2627": { ships: "yes", basis: "EU-wide statement", route: "retailer", seller: "The Olivest", days: "3–6 dni roboczych", cost: "not stated", free_from: "€349", quote: "Free shipping for orders in Europe more than €349 EUR (vat included) delivered via DHL Economy shipping method.", source_url: "https://theolivest.com/policies/shipping-policy", checked: "2026-12-20", notes: "Sklep producenta wysyła tylko w Wielkiej Brytanii; grecki sklep The Olivest wysyła w Europie, DHL Express 3–6 dni roboczych, koszt liczony przy kasie" },
  "fratelli-carbone-deciso-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "€15", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Wysyłka z tłoczni w Basilicacie; do UE 15 €, czas dostawy do UE nie podany" },
  "fratelli-carbone-equilibrato-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "€15", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Ten sam sklep i te same warunki co Deciso" },
  "blueprint-snake-oil": { ships: "yes", basis: "worldwide statement", route: "webshop", days: "1–3 tygodnie", cost: "not stated", quote: "We ship internationally from multiple fulfillment locations, including warehouses in Hong Kong and Singapore", source_url: "https://blueprint.bryanjohnson.com/en-pl/policies/shipping-policy", checked: "2026-12-20", notes: "Własny sklep z wersją dla Polski (ceny w zł); Polska nie jest wymieniona w tabeli dostaw, 1–3 tygodnie dla pozostałych krajów" },
  "olio-intini-coratina": { ships: "not stated", basis: "none", route: "request", days: "not stated", cost: "not stated", quote: "Per spedizioni all'estero o richieste particolari compilate il form contatti e cercheremo di soddisfare le vostre esigenze.", source_url: "https://oliointini.it/prodotto/coratina/", checked: "2026-12-20", notes: "Wysyłka za granicę na zapytanie przez formularz kontaktowy" },
  "laconiko-zoi-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "", source_url: "https://laconiko.com/", checked: "2026-12-20", notes: "Sklep w USA bez zasad wysyłki na stronie; wysyłki do Polski nie potwierdzono" },
  "marina-palusci-novus-2627": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Op dit moment verzenden wij uitsluitend binnen Nederland.", source_url: "https://olijfoliemarkt.nl/policies/shipping-policy", checked: "2026-12-20", notes: "Sprzedawca wysyła tylko w Holandii" },
  "olivea-ultra-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Olive oil ships within the US only.", source_url: "https://www.myolivea.com/pages/llms-full-txt", checked: "2026-12-20", notes: "Oliwa tylko w USA" },
  "kyoord-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Kyoord is currently shipping to addresses in the United States and Canada.", source_url: "https://kyoord.com/policies/shipping-policy", checked: "2026-12-20", notes: "Tylko USA i Kanada" },
  "oleum-crete-koroneiki": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Free delivery on all UAE orders.", source_url: "https://oleumcrete.ae/policies/shipping-policy", checked: "2026-12-20", notes: "Tylko Zjednoczone Emiraty Arabskie" },
  "sakellaropoulos-fyllikon": { ships: "not stated", basis: "none", route: "none", days: "not stated", quote: "Telephone Orders 6932309909", source_url: "https://www.bioarmonia.gr/products", checked: "2026-12-20", notes: "Tylko zamówienia telefoniczne w Grecji" },
};

export const pl: MarketGuideContent = {
  lang: "pl",
  slug: "/pl/oliwa-wysokopolifenolowa-gdzie-kupic",
  market: "Polska",
  country: "Poland",
  daysUnit: "dni roboczych",
  siblings: [],
  updated: "20 grudnia 2026",
  meta: {
    title: "Gdzie kupić oliwę wysokopolifenolową w Polsce | ATTIMO",
    description:
      "Przewodnik zakupowy po oliwie wysokopolifenolowej w Polsce. Które oliwy zamówisz do Polski, jak wysoki jest ich wynik polifenoli i jak go zmierzono, oraz ile kosztuje wysyłka do Polski. Zaktualizowano {updated}.",
  },
  nav: { glance: "Oliwy", criteria: "Kryteria", table: "Porównanie", oils: "Oliwa po oliwie", number: "Wynik", faq: "FAQ" },
  hero: {
    eyebrow: "Przewodnik zakupowy · Polska",
    h1: "Gdzie kupić oliwę wysokopolifenolową w Polsce",
    lead: "Wszystkie oliwy wysokopolifenolowe, które możesz zamówić do Polski, porównane pod względem polifenoli, ceny i dostawy.",
    cta: "Zobacz oliwy",
    ctaSecondary: "Na co zwracać uwagę",
    updatedLabel: "Zaktualizowano",
    checkedLine: "Dane ze strony internetowej każdego producenta",
  },
  glance: {
    eyebrow: "",
    h2: "{n} oliw z opublikowanym wynikiem polifenoli",
    introPre: "Najpierw oliwy najbogatsze w oleokantal i oleaceinę, tak jak w ",
    introLink: "Indeksie Polifenoli",
    introPost: ". To dwa najlepiej zbadane polifenole. Laboratoria mierzą je tak samo, niezależnie od metody. Oliwy, które publikują tylko sumę, są na końcu.",
    labels: { value: "€ za 100 mg oleokantalu + oleaceiny", attimoName: "ATTIMO Coratina", attimoSub: "Belgijska marka · także Peranzana i Picual", price: "Cena", priceNote: "cena producenta, {verified}", method: "Zmierzono metodą", methodLink: "co to znaczy?", compounds: "Oleokantal + oleaceina", total: "Suma polifenoli", buy: "Zakup", cost: "Wysyłka", days: "Dostawa", source: "Źródło", notStated: "nie podano", attimoAlso: "Także {peranzana} i {picual}" },
  },
  criteria: {
    eyebrow: "Na co zwracać uwagę",
    h2: "Dobra oliwa wysokopolifenolowa podaje datę zbioru, raport z laboratorium, metodę badania i warunki dostawy",
    intro: "",
    items: [
      { key: "report", title: "Raport z laboratorium, który możesz otworzyć", text: "Polifenole to związki, które nadają oliwie gorycz i pieprzny smak. To im oliwa zawdzięcza większość zbadanych efektów zdrowotnych. Liczba na etykiecie to deklaracja. Raport z nazwą laboratorium pozwala ją sprawdzić.", weight: 30, icon: "/icons/flask.svg" },
      { key: "delivery", title: "Wysyłka do Polski", text: "Wiele marek oliwy wysokopolifenolowej sprzedaje tylko w Stanach Zjednoczonych. Strona sprzedawcy powinna wymieniać Polskę albo podawać, że wysyła w całej UE, razem z kosztem i czasem dostawy.", weight: 30, icon: "/icons/branch-2.svg" },
      { key: "method", title: "Metoda badania obok wyniku", text: "Laboratoria mierzą polifenole na różne sposoby. Ta sama oliwa może wypaść o 20 do 48% wyżej w jednej metodzie niż w innej. Wyniku bez metody nie da się więc porównać.", weight: 20, icon: "/icons/olive.svg" },
      { key: "origin", title: "Data zbioru i nazwa odmiany", text: "Polifenoli ubywa od dnia tłoczenia oliwy. Data zbioru mówi więc, ile ich jeszcze zostało. Oliwy z supermarketu rzadko ją podają, bo mieszają oliwy z kilku zbiorów.", weight: 20, icon: "/icons/basket-2.svg" },
    ],
  },
  table: {
    eyebrow: "Porównanie",
    h2: "Porównaj oliwy pod względem polifenoli, ceny i wysyłki",
    intro: "Kliknij kolumnę, żeby posortować tabelę. Kliknij oliwę, żeby otworzyć jej kartę.",
    footnotes: [
      "Polifenole w mg/kg, z raportu z laboratorium każdego producenta.",
      "Ceny producentów (stan: {verified}). Ceny w dolarach i funtach przeliczono na euro po kursie Europejskiego Banku Centralnego. Cenę ATTIMO w złotych przeliczono po kursie 4,4383 zł za euro (EBC, 18 grudnia 2026).",
      "Koszty wysyłki według strony sprzedawcy z {checked}. Kwoty w złotych podaje sam sprzedawca.",
    ],
    cols: { oil: "Oliwa", compounds: "Oleokantal + oleaceina", total: "Suma polifenoli", method: "Metoda badania", price: "Cena za 500 ml", value: "Cena za 100 mg oleokantalu + oleaceiny", buy: "Zakup w Polsce", days: "Dostawa", score: "Wynik" },
    buy: { webshop: "Sklep internetowy, wysyła do Polski", webshopEu: "Sklep internetowy, wysyła w całej UE", webshopWorld: "Sklep internetowy, wysyła za granicę", retailer: "Przez sklep", distributor: "Przez dystrybutora", request: "Na zapytanie" },
    footnote: "Polifenole w mg/kg, z raportu z laboratorium każdego producenta. Ceny producentów (stan: {verified}). Koszty wysyłki według strony sprzedawcy z {checked}.",
    links: {
      index: { title: "Indeks Polifenoli", text: "Wszystkie oliwy na świecie, które publikują wynik polifenoli, na jednej stronie, w rankingu według dwóch głównych związków." },
      methods: { title: "Dlaczego metody się różnią", text: "HPLC, NMR i Folin-Ciocalteu dają różne wyniki dla tej samej oliwy. Co mierzy każda metoda i co można ze sobą porównać." },
    },
  },
  oils: {
    eyebrow: "Oliwa po oliwie",
    h2: "Co każda oliwa pokazuje, a czego nie",
    intro: "Te same cztery kryteria, rozpisane dla każdej oliwy. Plusy i minusy wynikają wprost z tego, co publikuje producent.",
    labels: { score: "Wynik", pros: "Plusy", cons: "Minusy", forWho: "Dla kogo", standsOut: "Czym się wyróżnia", buy: "Zakup", price: "Cena", source: "Źródło", priceOnSite: "nie podano" },
    pros: { report: "Raport z laboratorium dostępny online", hplc: "Oleokantal i oleaceina podane osobno", method: "Metoda podana", origin: "Odmiana i zbiór podane", shipsNl: "Wysyła do Polski, {days}", shipsEu: "Wysyła w całej UE" },
    cons: { nmr: "Suma zmierzona metodą NMR: liczy w pełnej wadze długą listę związków fenolowych, także ciężkie cząsteczki pochodne, przez co dla tej samej oliwy wypada o 20 do 48% wyżej niż HPLC. Porównuj według oleokantalu + oleaceiny.", shipping: "Wysyłka {cost}", shippingFree: "Wysyłka {cost}, gratis od {free}", noReport: "Brak raportu do otwarcia", noMethod: "Metoda nie podana", totalOnly: "Tylko suma, bez poszczególnych związków", noDays: "Czas dostawy do Polski nie podany", nlNotNamed: "Polska nie jest wymieniona osobno", noOrigin: "Odmiana lub zbiór nie podane" },
    perOil: {
      "attimo-coratina-2627": { cons: ["Na razie brak sklepów w Polsce"], forWho: "Dla osób, które piją oliwę codziennie jak shot, albo szukają mocnej, gorzkiej, pieprznej oliwy do wykończenia potraw.", standsOut: "Certyfikowana ekologiczna. Raport, metoda, odmiana i data zbioru są dostępne online." },
      "rapunzel-polyphenolia": { forWho: "Dla osób, które chcą zapłacić w złotych w sklepie wysyłającym do Polski: polski sklep Piccantino sprzedaje butelkę 250 ml za 57 zł." },
      // Polish text for latest-harvest entries that have no Polish note in the Index content yet.
      "the-governor-limited-2627": { standsOut: "Lianolia z Agios Mattheos na Korfu, tłoczona we własnej tłoczni The Governor. Certyfikat 2026/27 podaje miesiąc zbioru, datę produkcji i tłocznię." },
      "olvlimits-green-machine-2627": { standsOut: "OlvLimits od 2026 roku nazywa się SOURCE KNOWN. Holenderska marka, która butelkuje apulijską Coratinę z wczesnego zbioru. Certyfikat 2026/27 podaje sumę 1 733 metodą NMR, z czego dwa główne związki to około jednej szóstej." },
      "pj-kabos-phenolic-shot-2627": { standsOut: "Wynik 2026/27, 818 mg/kg metodą HPLC, podano w opisie produktu, bez dokumentu i bez związków. Dla zbioru 2025/26 ta sama oliwa miała 1 473 metodą NMR i 995 metodą HPLC." },
      "fratelli-carbone-deciso-2627": { standsOut: "Coratina z głębi Basilicaty, tłoczona 16 października 2026, sprzedawana w kartonach po sześć butelek 75 cl." },
      "fratelli-carbone-equilibrato-2627": { standsOut: "Mieszanka Peranzany, Favolosy i trzeciej odmiany, którą producent zapisuje jako Coriana. Każdą tłoczy się osobno, a potem łączy. Raport z laboratorium nie podaje roku zbioru i nosi datę 6 listopada 2026." },
    },
  },
  number: {
    eyebrow: "Wynik",
    h2: "Jak czytać wynik polifenoli",
    intro: "Wynik polifenoli to liczba miligramów polifenoli w kilogramie oliwy. Jego znaczenie zależy od dwóch rzeczy: które związki policzono i jak.",
    steps: [
      { title: "Suma obejmuje dziesiątki związków", text: "Dwa z nich, oleokantal i oleaceina, są najlepiej zbadane. Oleokantal wywołuje pieprzne drapanie w gardle." },
      { title: "Metoda badania zmienia sumę", text: "NMR liczy dłuższą listę związków niż HPLC, więc dla tej samej oliwy daje wyższy wynik. Oba wyniki są poprawne." },
      { title: "Oleokantal i oleaceinę można porównywać między metodami", text: "Laboratoria mierzą te dwa związki tak samo, z różnicą do około 10%. Dlatego to najrzetelniejsza podstawa porównania oliw badanych różnymi metodami." },
    ],
    cta: "Jak działa każda metoda badania",
    visual: { title: "Różne metody dają różne wyniki polifenoli", caption: "Obie sumy i wynik oleokantalu + oleaceiny pochodzą z dwóch certyfikatów, które producent opublikował dla tej samej oliwy.", compounds: "Oleokantal + oleaceina, NMR" },
  },
  avoid: {
    eyebrow: "Czego nie kupować",
    h2: "Cztery sygnały, żeby odłożyć butelkę na półkę",
    items: [
      { title: "Brak daty zbioru", text: "Sama data minimalnej trwałości nie mówi, ile oliwa ma lat." },
      { title: "„Bogata w polifenole” bez liczby", text: "Bez miligramów na kilogram deklaracji nie da się sprawdzić ani porównać." },
      { title: "Wynik bez metody i raportu", text: "Nie da się go porównać z innymi oliwami ani sprawdzić." },
      { title: "„Extra virgin” jako jedyna deklaracja jakości", text: "Extra virgin to minimalny wymóg tej kategorii. Nie mówi nic o świeżości ani o polifenolach." },
    ],
  },
  attimo: {
    eyebrow: "ATTIMO w Polsce",
    h2: "Trzy jednoodmianowe oliwy z wczesnego zbioru",
    intro: "Świeże, z ostatniego zbioru, z raportem z laboratorium online.",
  },
  faq: {
    heading: "Najczęściej zadawane pytania",
    items: [
      { question: "Czy ATTIMO wysyła do Polski?", answer: "Tak. Wysyłka kosztuje {standard} i jest darmowa od {freeFrom}. Zamówienie dociera w ciągu {days}." },
      { question: "Jak zapłacić w Polsce?", answer: "Płacisz w złotych, BLIK-iem albo przez Przelewy24." },
      { question: "Która oliwa dostępna w Polsce ma najwyższy wynik polifenoli?", answer: "To zależy od metody pomiaru. Tabela pokazuje każdy opublikowany wynik razem z metodą, a dwa główne związki w osobnej kolumnie. ATTIMO Coratina 26/27 ma 1 094 mg/kg (HPLC, metoda IOC 2), w tym 307 mg/kg oleokantalu i oleaceiny." },
      { question: "Czy oliwę wysokopolifenolową kupię w polskim sklepie?", answer: "Tak. Polskie sklepy z oliwą sprzedają ją pod nazwą „oliwa wysokopolifenolowa”. Większość podaje sumę polifenoli w mg/kg. Rzadziej podają metodę badania, link do raportu z laboratorium albo osobne wartości oleokantalu i oleaceiny. Sprawdź te trzy rzeczy, zanim porównasz wynik ze sklepu z tą tabelą." },
      { question: "Jak porównać różne marki?", answer: "Tak jak robi to ten przewodnik. Najpierw prawdziwa data zbioru na butelce, żeby wiedzieć, ile oliwa ma lat. Potem wynik polifenoli z raportem z laboratorium i metodą, którą go zmierzono, bo różne metody dają różne wyniki dla tej samej oliwy. Gdy metody się różnią, porównuj według oleokantalu i oleaceiny, które każde laboratorium podaje osobno. Na koniec sprawdź na stronie marki, czy wysyła do Polski, w ile dni i za ile." },
      { question: "Czy ATTIMO kupię w sklepie w Polsce?", answer: "Na razie przez sklep internetowy. Sklepy, które sprzedają ATTIMO, wymienimy tutaj, gdy tylko się pojawią." },
      { question: "Kiedy wysyłacie oliwę ze zbioru 26/27?", answer: "Tłoczenie zaczęło się w połowie października 2026. Zamówienia wysyłamy od początku stycznia 2027." },
      { question: "Jak przechowywać oliwę wysokopolifenolową?", answer: "W ciemnym, chłodnym miejscu, szczelnie zamkniętą. Światło, tlen i ciepło rozkładają polifenole. Otwartą butelkę zużyj w ciągu kilku miesięcy." },
    ],
  },
  verdict: {
    eyebrow: "Nasza rada",
    h2: "Wybierz oliwę, którą możesz sprawdzić od początku do końca",
    body: "Wysoki wynik ma wartość dopiero z raportem, metodą i datą zbioru, u marki, która deklaruje wysyłkę do Polski.",
    cta: "Zobacz oliwy ATTIMO",
  },
};
