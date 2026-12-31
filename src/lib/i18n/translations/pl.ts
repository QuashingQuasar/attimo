// ─────────────────────────────────────────────────────────────────────────
// Polish dictionary — overlay for the /pl/ market (lang: "pl").
//
// Typed as `Dict` (derived from en.ts), so this object MUST cover every key —
// a missing key fails the build. Keep all factual claims/numbers identical to
// English (they live in data, not here); translate language only.
//
// Translated from the English source. Register is informal ("ty").
// Polish typography: „…” quotes, decimal comma, space as thousands separator.
//
// Plurals: Polish has three plural forms (1 butelka, 2–4 butelki, 5+ butelek).
// Strings the components fill with an English-style `{plural}` token
// (addForFreeShip, toastAdded) therefore avoid it and use "szt." instead.
// Cart plural strings are dict-level functions with the full Polish rule.
// ─────────────────────────────────────────────────────────────────────────
import type { Dict } from "../dictionaries";

/** Polish plural form: one (1), few (2–4, 22–24…), many (everything else). */
const plForm = (n: number, one: string, few: string, many: string) => {
  if (n === 1) return one;
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? few : many;
};

export const pl: Dict = {
  nav: {
    shop: "Sklep",
    blog: "Blog",
    quiz: "Quiz",
    merch: "Merch",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
  },

  announce: {
    waitlist: "LISTA OCZEKUJĄCYCH NA NOWY ZBIÓR",
    freeShipping2: "DARMOWA WYSYŁKA OD 2 BUTELEK",
    freeShipping3: "DARMOWA WYSYŁKA OD 3 BUTELEK",
  },

  meta: {
    home: {
      title: "ATTIMO | Jednoodmianowa oliwa z wczesnego zbioru, bogata w polifenole",
      description:
        "Jednoodmianowa oliwa z oliwek bogata w polifenole. Wczesny zbiór, jakość potwierdzona w laboratorium. Z małych rodzinnych gajów na twój stół. Kup teraz.",
    },
    shipping: {
      title: "Wysyłka i dostawa | ATTIMO",
      description:
        "Stawki wysyłki, progi darmowej wysyłki i czasy dostawy oliwy ATTIMO w Unii Europejskiej.",
    },
    quiz: {
      title: "Quiz: znajdź oliwę w swoim smaku | ATTIMO",
      description:
        "Znajdź oliwę ATTIMO dla siebie. Rozwiąż 60-sekundowy quiz i dobierz jednoodmianową oliwę z oliwek extra virgin do swojego gustu.",
    },
  },

  footer: {
    blog: "Blog",
    ambassadors: "Ambasadorzy",
    privacy: "Polityka prywatności",
    terms: "Regulamin",
    shipping: "Wysyłka",
    contact: "Kontakt",
    manageOrders: "Zarządzaj zamówieniami i subskrypcją",
    rights: "© 2026 ATTIMO. Wszelkie prawa zastrzeżone.",
    changeRegion: "Zmień walutę lub kraj",
    shop: "Sklep",
    learn: "Wiedza",
    polyphenolMethods: "Jak mierzy się polifenole",
    polyphenolIndex: "Indeks Polifenoli",
    oliveVarieties: "Odmiany oliwek",
    company: "Firma",
  },

  cart: {
    ariaLabel: "Koszyk",
    title: "Koszyk",
    emptyDescription: "Twój koszyk jest pusty.",
    itemsInCart: (n: number) => `${n} ${plForm(n, "produkt", "produkty", "produktów")} w koszyku`,
    emptyHeading: "Nic tu jeszcze nie ma. Zaczynamy?",
    freeShipping: "Darmowa wysyłka ✓",
    freeShippingNudge: (n: number) =>
      `Do darmowej wysyłki brakuje ${n} ${n === 1 ? "butelki" : "butelek"}`,
    youMightAlsoLike: "Może ci się spodobać",
    add: "+ Dodaj",
    viewProduct: (name: string) => `Zobacz ${name}`,
    subtotal: "Suma częściowa",
    shipping: "Wysyłka",
    free: "Za darmo",
    calculatedAtCheckout: "Obliczana w kasie",
    creatingCheckout: "Przechodzimy do kasy...",
    checkout: "Przejdź do kasy Shopify",
    separateShipments: "Oliwę i merch wysyłamy osobno",
  },

  quiz: {
    intro:
      "Odpowiedz na kilka krótkich pytań i sprawdź, która z naszych trzech jednoodmianowych oliw pasuje do ciebie najbardziej.",
    resultsLabel: "Wynik",
    back: "Wstecz",
    next: "Dalej",
    seeResults: "Zobacz wynik",
    yourMatchIs: "Twoja oliwa to",
    why: (name: string) => `Dlaczego ${name}?`,
    shop: (name: string) => `Kup ${name}`,
    retake: "Rozwiąż quiz jeszcze raz",
  },

  products: {
    flavour: {
      coratina: "Mocna i wyrazista",
      picual: "Zielona i trawiasta",
      nocellara: "Łagodna i owocowa",
      peranzana: "Łagodna i owocowa",
    },
    tagline: {
      coratina: "Solidna dawka zdrowych polifenoli",
      picual: "Dobra do wszystkiego",
      nocellara: "Smakuje każdemu",
      peranzana: "Pasuje do wszystkiego",
    },
  },

  hero: {
    harvest: {
      line: "Oliwa bogata w polifenole z nowego zbioru już niedługo",
      sub: "ATTIMO to oliwa specialty: zawsze świeża, z wczesnego zbioru, tłoczona w ciągu kilku godzin, by zachować pełnię smaku i wartości zdrowotnych. Zapisz się i odbierz zbiór 26/27 przed innymi.",
      placeholder: "E-mail",
      button: "Chcę świeżą, prosto z tłoczni",
      success: "Jesteś na liście. Napiszemy, gdy tylko ruszą zamówienia.",
    },
    cta: "Kup zbiór 25/26",
    badges: [
      "BADANA W LABORATORIUM",
      "WCZESNY ZBIÓR",
      "JEDNOODMIANOWA",
      "Z GAJU NA STÓŁ",
      "ZAWSZE ŚWIEŻA",
      "TŁOCZONA NA ZIMNO",
    ],
  },

  upcoming: {
    eyebrow: "Zbiór 26/27 w drodze",
    heading: "Oliwa ze świeżego zbioru",
    intro: "Trzy odmiany, zebrane na zielono i tłoczone w ciągu kilku godzin, by zachować pełnię smaku i wartości zdrowotnych.",
    formLine: "Zapisz się, a damy ci znać, gdy ruszą zamówienia.",
    button: "Chcę świeżą",
    polyLabel: "Polifenole",
    polyPending: "Czekamy na wyniki z laboratorium",
    returning: "Wraca",
    new: "Nowość",
    origins: { coratina: "Apulia", peranzana: "Apulia", picual: "Andaluzja" },
    oils: {
      coratina: "Mocna i wyrazista",
      peranzana: "Łagodna i owocowa",
      picual: "Zielona i trawiasta",
    },
    steps: [
      { label: "Tłoczenie", when: "połowa października" },
      { label: "Analiza w laboratorium", when: "połowa listopada" },
      { label: "Butelkowanie", when: "połowa grudnia" },
      { label: "Start zamówień", when: "koniec grudnia" },
      { label: "Wysyłka", when: "początek stycznia" },
    ],
    note: "Terminy aktualizujemy na bieżąco. Ostatnia aktualizacja: {date}.",
    pageLink: "Śledź zbiór 26/27 krok po kroku",
  },

  specialty: {
    title: "Oliwa specialty",
    subtitle: "Oliwki bogate w polifenole, zbierane wcześnie i tłoczone na zimno w ciągu kilku godzin, by zachować pełnię smaku i wartości zdrowotnych.",
    props: {
      fresh: {
        label: "Zawsze świeża",
        body: "Oliwa wyłącznie z ostatniego zbioru, bo w przeciwieństwie do wina nie zyskuje z wiekiem.",
        mobileBody: "Oliwa zawsze z ostatniego zbioru.",
      },
      early: {
        label: "Wczesny zbiór",
        body: "Tłoczona z oliwek zebranych, gdy są jeszcze zielone i mają najwięcej polifenoli.",
        mobileBody: "Gdy oliwki mają najwięcej zdrowych polifenoli.",
      },
      varieties: {
        label: "Odmiany bogate w polifenole",
        body: "Odmiany takie jak Coratina, z natury bogate w polifenole, czyli związki odpowiedzialne za gorycz i pieprzny posmak.",
        mobileBody: "Odmiany z natury bogate w polifenole.",
      },
      lab: {
        label: "Badana w laboratorium",
        body: "Publikujemy analizy laboratoryjne każdej partii, więc jakość możesz sprawdzić samodzielnie.",
        mobileBody: "Analiza z laboratorium dla każdej partii.",
      },
    },
  },

  oilCollection: {
    heading: "Oliwa z oliwek extra virgin specialty",
    subtitle:
      "Oliwki jednej odmiany, zbierane wcześnie i tłoczone na zimno w ciągu kilku godzin, by zachować pełnię smaku i wartości zdrowotnych.",
    size: "500 ML",
    backSoon: "Wkrótce wróci",
    soldOut: "Chwilowo wyprzedane",
    quizPrompt: "Nie wiesz, która oliwa jest dla ciebie?",
    quizCta: "Znajdź swój smak →",
    bottleAlt: "Butelka oliwy {name}",
    bottleAltEarlyHarvest: "Butelka oliwy {name} z wczesnego zbioru",
  },

  industryProblem: {
    headingPre: "Kłamstwo",
    headingLie: "„extra virgin”",
    intro:
      "Oliwa z oliwek extra virgin słynie z tego, że służy zdrowiu i długowieczności, ale większość oliw extra virgin z supermarketu ma mało polifenoli, które odpowiadają za te korzyści i za smak.",
    stat1Value: "~80%",
    stat1Text:
      "oliw sprzedawanych w supermarketach jako „extra virgin” nie spełnia tych norm",
    stat2Value: "~90%",
    stat2Text:
      "oliw „extra virgin” ma mało prozdrowotnych polifenoli",
    arg1Title: "Mieszanie odbiera oliwie smak i wartości zdrowotne",
    arg1Text:
      "Duzi producenci działają na masową skalę: mieszają oliwy z wielu źródeł i różnych lat, by uzyskać jeden powtarzalny smak. W ten sposób ginie to, co w prawdziwej oliwie wyjątkowe: świeży, wyrazisty smak i polifenole, dzięki którym jest tak zdrowa.",
    arg2Title: "Smaku prawdziwej oliwy większość z nas nie zna",
    arg2Text:
      "Prawdziwa extra virgin jest intensywna: gorzka, pieprzna, aromatyczna. Każda oliwa ma niepowtarzalny charakter, który wyznaczają odmiana oliwek, gaj, zbiór i ręka producenta. To także najzdrowsze oliwy, ale większość ludzi nigdy nie ma okazji ich spróbować.",
    arg3Title: "Wielki przemysł niszczy rodzinne gaje",
    arg3Text:
      "Problemy finansowe zmuszają małych producentów do sprzedaży oliwy dużym graczom. Ich znakomita oliwa trafia do taniej mieszanki i sprzedaje się ją za grosze. Wytwarzanie oliwy to sztuka, tak jak robienie wina. Gdy artystom nikt nie płaci, sztuka znika.",
  },

  kleiaWay: {
    headingLine1: "Jak dbamy o to,",
    headingLine2: "by trafiała do ciebie najlepsza oliwa",
    tiles: [
      {
        title: "ZAWSZE ŚWIEŻA",
        text: "Oliwa zawsze z ostatniego zbioru. Tłoczona w ciągu kilku godzin od zerwania, butelkowana w pełni świeżości.",
      },
      {
        title: "JEDNOODMIANOWA",
        text: "Każda butelka to jedna odmiana oliwek. W smaku czujesz samą odmianę i miejsce, z którego pochodzi.",
      },
      {
        title: "WCZESNY ZBIÓR",
        text: "Oliwki zbieramy wcześnie w sezonie, gdy mają najwięcej polifenoli, od których zależą smak i wartości zdrowotne.",
      },
      {
        title: "Z GAJU NA STÓŁ",
        text: "Kupujemy bezpośrednio od ludzi, którzy robią oliwę. Bez pośredników, bez mieszania, bez dróg na skróty.",
      },
      {
        title: "JAKOŚĆ POTWIERDZONA W LABORATORIUM",
        text: "Każdą butelkę bada niezależne laboratorium pod kątem kluczowych wskaźników jakości, które możesz sprawdzić samodzielnie.",
      },
    ],
  },

  oilComparison: {
    vs: "vs",
    others: "Inne",
    supermarketColumn: "Extra virgin z supermarketu",
    features: {
      fresh: "ŚWIEŻA",
      earlyHarvest: "WCZESNY ZBIÓR",
      singleSource: "JEDNO ŹRÓDŁO",
      traceable: "ZNANE POCHODZENIE",
      labTested: "BADANA W LABORATORIUM",
      polyphenols: "POLIFENOLE",
    },
    themFreshNo: "Nie, zmieszana ze starymi oliwami",
    themBlended: "Mieszanka oliw z 3+ krajów",
  },

  polyphenol: {
    heading: "różnica w polifenolach",
    intro:
      "Polifenole decydują o korzyściach zdrowotnych i smaku oliwy. Oliwy ATTIMO tłoczymy z oliwek zbieranych wcześnie, gdy polifenoli jest najwięcej.",
    barAvg: "Średnia extra virgin z supermarketu",
    barEu: "Oświadczenie zdrowotne UE",
    barBlueprint: "Blueprint Olive Oil",
    tooltips: {
      avgTitle: "Przeciętna extra virgin",
      avgSub: "~150 mg/kg polifenoli",
      avgDesc:
        "Przeciętna extra virgin z supermarketu ma w badaniach około 150 mg/kg. Mieszanie, wiek i przemysłowe przetwarzanie obniżają zawartość polifenoli.",
      euTitle: "Oświadczenie zdrowotne UE",
      euSub: "250 mg/kg polifenoli",
      euDesc:
        "Europejski Urząd ds. Bezpieczeństwa Żywności (EFSA) dopuszcza oświadczenie zdrowotne dla oliwy, która zawiera co najmniej 250 mg/kg polifenoli.",
      blueprintTitle: "Blueprint Olive Oil",
      blueprintSub: "400 mg/kg polifenoli",
      blueprintDesc:
        "Bryan Johnson wydaje miliony na optymalizację zdrowia pod kątem długowieczności. Jego oliwa Blueprint, z 400 mg/kg polifenoli, to jedna z najbardziej znanych oliw bogatych w polifenole na rynku.",
      attimoTitle: "Oliwa ATTIMO",
      attimoSub: "400–1 000+ mg/kg polifenoli",
      attimoDesc:
        "Nasze oliwy mają od 400 do ponad 1 000 mg/kg polifenoli, zależnie od odmiany.",
    },
    cards: [
      {
        content: "Polifenole to rodzaj przeciwutleniaczy obecnych w oliwkach.",
        content2:
          "Wzmacniają obronę organizmu przed starzeniem się komórek i długofalowo wspierają metabolizm oraz zdrowie serca.",
      },
      {
        content:
          "Najwięcej polifenoli mają oliwki z wczesnego zbioru, zerwane i wytłoczone w ciągu kilku godzin.",
        content2: "Po zabutelkowaniu ich zawartość stopniowo spada.",
      },
      {
        content:
          "Producenci oliw masowych łączą partie z wielu krajów i lat, żeby zapewnić ciągłość dostaw.",
        content2:
          "Przez to polifenoli jest w nich znacznie mniej niż w świeżo tłoczonej oliwie.",
      },
    ],
  },

  testimonials: {
    heading: "Co mówią nasi klienci",
    reviews: [
      { title: "Pasuje do wszystkiego!", text: "Kiedyś używałam oliwy tylko do gotowania. Teraz dodaję ją do wszystkiego. Nie wiedziałam, że może mieć tyle smaku." },
      { title: "Jak znowu w Hiszpanii", text: "Mieszkałem przez jakiś czas w Hiszpanii i przyzwyczaiłem się, że świetna oliwa jest zawsze pod ręką. W Niemczech trudno o dobrą. ATTIMO przywołało piękne wspomnienia." },
      { title: "Wreszcie", text: "Z wakacji zawsze przywożę mnóstwo oliwy, ale szybko się kończy. Bardzo się cieszę, że wreszcie znalazłam prawdziwą oliwę u siebie." },
      { title: "Superświeża", text: "Próbowałem wielu oliw i ta jest moją ulubioną. Zapach jest nieziemski, tak świeży, jakby oliwki tłoczono w tej chwili." },
      { title: "Szybko się wciągnąłem", text: "Kupiłem 4 butelki i zniknęły w miesiąc. Już nigdy nie kupię oliwy w supermarkecie." },
      { title: "Czuć jakość", text: "Na początku cena budziła moje wątpliwości, ale teraz rozumiem. Różnicę w jakości wyraźnie czuć, w sklepach u nas nie ma nic podobnego." },
      { title: "Świeży zbiór w butelce", text: "Smakuje, jakbym sama zerwała oliwki i je wytłoczyła. Superświeża i naturalna, uwielbiam ją!" },
    ],
  },

  blog: {
    heading: "Z tłoczni",
    seeMore: "Więcej wpisów",
    noArticles: "Nie ma jeszcze artykułów.",
    noImage: "Brak zdjęcia",
    readMore: "Czytaj dalej",
    newsletterPrompt: "Historie, wiedza i nowości od ATTIMO prosto do twojej skrzynki",
    emailPlaceholder: "twoj@email.com",
    subscribe: "Zapisz się",
    invalidEmail: "Podaj poprawny adres e-mail.",
    subscribed: "Jesteś na liście!",
    error: "Coś poszło nie tak. Spróbuj ponownie.",
  },

  product: {
    loading: "Ładowanie produktu...",
    notFound: "Nie znaleziono produktu",
    formatLabel: "Opakowanie",
    formatBottleName: "Butelka",
    formatBottleVolume: "500 ml",
    formatBoxName: "Bag-in-box",
    formatBoxVolume: "3 l",
    formatBoxBadge: "NAJLEPSZA CENA",
    formatServings: "{n} porcji ({price} za porcję)",
    newHarvest: "Zbiór 25/26",
    inStock: "W magazynie",
    onSale: "Promocja",
    lastBottles: "Ostatnie butelki",
    lastBoxes: "Ostatnie kartony",
    soldOut: "Wyprzedane",
    comingSoon: "Już wkrótce",
    backSoon: "Wkrótce wróci",
    newBatchHeading: "Nowy zbiór za ok. tydzień",
    newBatchSubtitle:
      "Zostaw e-mail, a napiszemy, gdy tylko pojawi się {name} 26/27.",
    betweenSeasonBadge: "W sprzedaży za ok. tydzień",
    newHarvestSoon: "Nowy zbiór za ok. tydzień",
    pastSeasonHeading: "Nocellara 25/26 jest wyprzedana",
    pastSeasonBody: "Nocellara nie wróci w tym sezonie. Zbiór 26/27 to Coratina, Picual i Peranzana.",
    attrVariety: "Odmiana",
    attrOrigin: "Pochodzenie",
    attrHarvest: "Zbiór",
    attrFlavour: "Smak",
    harvestDate: "Październik 2025",
    addToCart: "DODAJ DO KOSZYKA",
    freeShipCheck: "DARMOWA WYSYŁKA ✓",
    // Polish plurals don't fit the {plural} token, so "szt." is used.
    // `{more}` → moreWord ("JESZCZE ") when the cart already holds a bottle.
    addForFreeShip: "DODAJ {more}{n} SZT. I MASZ DARMOWĄ WYSYŁKĘ",
    moreWord: "JESZCZE ",
    trustLab: "Jakość potwierdzona przez niezależne laboratorium",
    shipsTomorrow: "Zamów dziś, wyślemy jutro",
    viewLabResults: "Zobacz wyniki z laboratorium",
    howToReadLabValues: "Jak czytać wyniki badań oliwy",
    whyHighPolyphenols: "Dlaczego dużo polifenoli?",
    polyphenolMethods: "Jak mierzy się polifenole",
    waitingResults: "(Czekamy na wyniki)",
    polyTooltipAria: "Co oznaczają bioaktywne polifenole?",
    polyTooltipText:
      "Nie wszystkie polifenole są sobie równe. Nasze {value} {unit} zmierzono standardową unijną metodą HPLC w laboratorium z akredytacją ISO. Wielu producentów podaje „polifenole ogółem”, mierzone szerszymi metodami, które obejmują też związki o słabiej udokumentowanym działaniu na zdrowie. Dają one wyższe wyniki, których nie da się bezpośrednio porównać.",
    toastAdded: "Dodano do koszyka: {n} szt.",
    toastAddedBox: "Dodano do koszyka karton bag-in-box 3 l",
    titleSuffix: "Oliwa z oliwek extra virgin specialty",
  },

  faq: {
    heading: "Najczęściej zadawane pytania",
    origin: {
      coratina: "ATTIMO Coratina pochodzi bezpośrednio z małego rodzinnego gaju w Apulii we Włoszech. To największy region produkcji oliwy w tym kraju, znany z wielowiekowych drzew i wyjątkowej jakości.",
      nocellara: "ATTIMO Nocellara pochodzi bezpośrednio z małego rodzinnego gaju w dolinie Belice na Sycylii, w regionie słynącym z gleb bogatych w minerały i idealnych warunków śródziemnomorskich.",
      picual: "ATTIMO Picual pochodzi bezpośrednio z małego rodzinnego gaju w Jaén w Hiszpanii. To największy region produkcji oliwy na świecie, gdzie Picual uprawia się od stuleci.",
      peranzana: "ATTIMO Peranzana pochodzi bezpośrednio z małego rodzinnego gaju w Apulii we Włoszech. Peranzana to odmiana z północy regionu, z okolic Foggii i San Severo.",
      generic: "ATTIMO kupuje oliwę od małych rodzinnych gospodarstw w regionach śródziemnomorskich znanych z wyjątkowej oliwy. Każda butelka pochodzi z jednego gaju i nigdy nie jest mieszana, więc wiesz, gdzie powstała twoja oliwa.",
    },
    flavour: {
      coratina: "Coratina to jedna z odmian o najbardziej intensywnym smaku. Poczujesz wyraźne nuty świeżych ziół, karczocha i czarnego pieprzu, mocne uderzenie polifenoli oraz suchy, długi finisz. To oliwa, którą koneserzy piją prosto z łyżki.",
      nocellara: "Nocellara daje łagodną, owocową oliwę z nutami świeżego pomidora, migdała i zielonego jabłka. Jest gładka i przystępna, z delikatnie pieprznym finiszem: idealna dla osób, które wolą łagodniejszy smak.",
      picual: "Picual daje wyrazistą, trawiastą oliwę z nutami świeżo ściętych ziół i liścia figowego oraz czystym, pieprznym finiszem. To wszechstronna oliwa na co dzień, pełna polifenoli.",
      peranzana: "Peranzana daje lekką, owocową oliwę z nutami białych owoców, chrupiącej sałaty i prażonych migdałów. Finisz jest miękki i lekko pieprzny, więc pasuje osobom, które wolą łagodniejszą oliwę.",
      generic: "Gorycz i pieprzny posmak dają polifenole, czyli związki, dzięki którym oliwa jest zdrowa. Większość ludzi przywykła do mdłych, mocno przetworzonych oliw. Prawdziwa extra virgin powinna mieć charakter: jest intensywna, świeża i złożona.",
    },
    use: {
      coratina: "Coratiny najlepiej używać do wykańczania potraw, żeby w pełni wykorzystać jej mocny smak i korzyści dla zdrowia. Polej nią stek, grillowane warzywa, gęste zupy, bruschettę, a nawet lody. Najlepiej smakuje na surowo lub dodana po gotowaniu, bo wysoka temperatura może rozkładać polifenole.",
      nocellara: "Nocellara to wszechstronna oliwa na co dzień. Polej nią sałatki, ryby, makaron i świeże pieczywo. Dzięki łagodnemu charakterowi świetnie pasuje do lżejszych dań, w których smak oliwy ma nie przytłoczyć potrawy. Najlepsza na surowo lub dodana po gotowaniu.",
      picual: "Picual sprawdza się we wszystkim. Polej nią pieczone warzywa, hummus, kasze i strączki albo maczaj w niej chrupiące pieczywo. Jej wyrazisty charakter dobrze znosi różne dania, ale najlepiej smakuje na surowo lub dodana po gotowaniu, co chroni polifenole.",
      peranzana: "Peranzana jest na tyle łagodna, że możesz jej używać codziennie. Polej nią sałatki, ryby, makaron i świeże pieczywo albo gotuj na niej. Na surowo lub dodana po gotowaniu zachowuje najwięcej polifenoli.",
      generic: "Używaj ATTIMO do wykańczania potraw, żeby w pełni wykorzystać jej smak i korzyści dla zdrowia. Polej nią sałatki, gotowane warzywa, makaron, pieczywo albo grillowane mięso. Najlepiej smakuje na surowo lub dodana po gotowaniu, bo wysoka temperatura może rozkładać polifenole, które czynią ją wyjątkową.",
    },
    q: {
      different: "Czym wyróżnia się oliwa ATTIMO?",
      origin: "Skąd pochodzi ta oliwa?",
      tasteTemplate: "Jak smakuje ATTIMO {variety}?",
      tasteNoHandle: "Jak smakuje?",
      polyphenols: "Czym są polifenole i dlaczego są ważne?",
      methodUsed: "Jaką metodą mierzycie polifenole?",
      higherNumbers: "Dlaczego niektóre oliwy podają dużo wyższe wartości polifenoli?",
      fresh: "Jak świeża jest oliwa?",
      lab: "Czy mogę zobaczyć wyniki z laboratorium?",
      use: "Jak używać tej oliwy?",
      store: "Jak przechowywać oliwę?",
      cancel: "Czy mogę zmienić lub anulować zamówienie?",
      organic: "Czy wasza oliwa jest ekologiczna?",
      wholesale: "Czy sprzedajecie hurtowo lub restauracjom?",
      shipping: "Dokąd wysyłacie i ile to kosztuje?",
    },
    a: {
      different: "ATTIMO kupuje oliwę bezpośrednio z pojedynczych gajów, więc każda butelka pochodzi z ostatniego zbioru, bez mieszania i pośredników. Każdą butelkę bada laboratorium pod kątem wskaźników jakości, takich jak zawartość polifenoli. Dostajesz prawdziwą, prozdrowotną oliwę z oliwek extra virgin, której większość ludzi nigdy nie próbowała.",
      fresh: "Każda butelka pochodzi z ostatniego zbioru i jest szybko butelkowana, żeby zachować świeżość. Oliwy masowe potrafią czekać miesiącami lub latami, a ATTIMO dostarcza oliwę w ciągu kilku miesięcy od zbioru. Dzięki temu dostajesz pełnię smaku i korzyści dla zdrowia.",
      store: "Trzymaj ją w chłodnym, ciemnym miejscu, z dala od ciepła i światła. Po otwarciu zużyj ją w ciągu kilku miesięcy, póki jest najświeższa. Związki, dzięki którym oliwa jest zdrowa, z czasem się rozkładają, więc im świeższa, tym lepsza.",
      organic: "Nasza Coratina i Peranzana mają certyfikat ekologiczny. Przy pozostałych oliwach certyfikat eko nie jest dla nas głównym kryterium. Przykładamy dużą wagę do tego, jak oliwki są uprawiane i przetwarzane: stawiamy na uprawę z minimalną ingerencją, wczesny zbiór i przede wszystkim jakość. Z certyfikatem czy bez, każdej oliwie stawiamy te same wysokie wymagania.",
      polyphenolsText: "Polifenole to naturalne związki w oliwie, które odpowiadają za znane korzyści dla zdrowia: działanie przeciwzapalne, wsparcie serca i ochronę antyoksydacyjną. Większość oliw ze sklepu ma mało polifenoli z powodu przetwarzania i mieszania. Oliwy ATTIMO są bogate w polifenole, bo są świeże, niemieszane i pochodzą z dobrych źródeł.",
      polyphenolsLink: "Dowiedz się więcej o polifenolach",
      methodUsedText: "HPLC, oficjalna metoda Międzynarodowej Rady ds. Oliwy z Oliwek (IOC, COI/T.20/Doc. No 29), wykonywana w laboratorium akredytowanym zgodnie z ISO/IEC 17025. Metoda rozdziela oliwę i waży każdy związek osobno, więc oleokantal i oleaceina mają własne wartości i nie giną w jednej sumie.",
      higherNumbersText: "Zwykle dlatego, że zmierzono je inaczej. NMR i Folin-Ciocalteu liczą inny zestaw związków w innych jednostkach, więc ich sumy wychodzą wyżej niż suma z HPLC dla tej samej oliwy. Sum z różnych metod nie da się porównać. Oleokantal i oleaceinę można porównać, bo cząsteczka waży tyle samo, niezależnie od tego, jakie urządzenie ją liczy.",
      methodsLink: "Jak mierzy się polifenole",
      labGeneric: "Oczywiście. Każdą partię oliwy ATTIMO bada niezależne laboratorium, a pełne wyniki znajdziesz na stronie każdego produktu. Badamy zawartość polifenoli, kwasowość, liczbę nadtlenkową i inne parametry. Stawiamy na pełną przejrzystość: jakość tego, co trafia na twój talerz, zawsze da się sprawdzić.",
      labText: "Tak. Każdą partię bada niezależne laboratorium, a wskaźniki jakości możesz sprawdzić samodzielnie. Stawiamy na pełną przejrzystość: wiesz, co kupujesz.",
      labLinkPrefix: "Zobacz wyniki z laboratorium: ",
      useLink: "Więcej o gotowaniu z oliwą",
      cancelPre: "Zamówienie można zmienić lub anulować, dopóki nie zostanie zrealizowane. Po wysyłce nie możemy już nic zmienić. Aby poprosić o zmianę lub anulowanie, napisz do nas jak najszybciej na adres ",
      cancelPost: ". Gdy zamówienie zostanie wysłane, dostaniesz e-mailem link do śledzenia przesyłki.",
      wholesalePre: "Tak. Współpracujemy z restauracjami, delikatesami, sklepami specjalistycznymi, hotelami i innymi firmami, niezależnie od tego, czy chcesz podawać oliwę przy stole, używać jej w kuchni, czy sprzedawać ją na półce. Napisz do nas przez ",
      wholesaleContactLink: "formularz kontaktowy",
      wholesaleMid: " albo bezpośrednio na ",
      wholesalePost: ", a resztą zajmiemy się my.",
      // Polish nouns decline, so country lists stay in the nominative ("to … oraz {nonEuList}").
      shippingText: "Wysyłamy do {total} krajów: to wszystkie {euCount} państw członkowskich UE oraz {nonEuList}. Wysyłka kosztuje od {minCost} do {maxCost}, zależnie od kraju. W {freeCount} krajach jest darmowa od {freeFrom} butelek. Zamówienia wysyłamy następnego dnia roboczego; dostawa trwa {daysRangeAll}, zależnie od kraju.",
      shippingLink: "Zobacz pełne informacje o wysyłce",
    },
  },

  productTabs: {
    flavourProfile: "Profil smaku",
    harvestDetails: "Szczegóły zbioru",
    bestUses: "Najlepsze zastosowania",
    shippingDelivery: "Wysyłka i dostawa",
    shippingBody:
      "Zamówienia starannie pakujemy i wysyłamy następnego dnia roboczego. Dostawa trwa {daysRangeAll}, zależnie od kraju. W {freeCount} z {total} krajów, do których wysyłamy, wysyłka jest darmowa od {freeFrom} butelek.",
    shippingLink: "Zobacz wszystkie stawki i czasy dostawy →",
  },

  bundle: {
    sectionHeading: "Zestawy",
    sectionSubtitle: "Im więcej, tym weselej.",
    stillAvailable: "Wciąż dostępne",
    inTheBox: "W zestawie",
    save: "Oszczędzasz",
    polyphenols: "polifenoli",
    whatsInside: "Co jest w środku",
    harvestPara:
      "Każda butelka pochodzi z ostatniego zbioru, tłoczonego na początku października i sprzedawanego na świeżo. Wysyłamy wyłącznie oliwę z bieżącego sezonu. Gdy się skończy, następna będzie dopiero za rok.",
    shippingPara:
      "Darmowa wysyłka od 2 butelek, więc ten zestaw zawsze wysyłamy za darmo. Zamów dziś, a jutro będzie w drodze.",
    shippingLink: "Szczegóły wysyłki i dostawy",
    feat: {
      earlyHarvest: { title: "Wczesny zbiór", desc: "Oliwki zbierane wcześnie, gdy mają najwięcej polifenoli, od których zależą smak i korzyści dla zdrowia." },
      singleVariety: { title: "Jednoodmianowa" },
      coldPressed: { title: "Tłoczona na zimno", desc: "Tłoczona w niskiej temperaturze w ciągu kilku godzin od zbioru, żeby zachować cały smak i wartości odżywcze." },
      labTested: { title: "Badana w laboratorium", desc: "Każdą partię bada niezależne laboratorium pod kątem najważniejszych wskaźników: polifenoli, kwasowości i świeżości. Jakość możesz sprawdzić samodzielnie." },
      alwaysFresh: { title: "Zawsze świeża", desc: "Oliwa wyłącznie z ostatniego zbioru, bo w przeciwieństwie do wina nie zyskuje z wiekiem." },
    },
  },

  purchase: {
    oneTime: "Jednorazowy zakup",
    perBottle: " / butelka",
    subscribe: "Subskrybuj i oszczędzaj",
    deliveryFrequency: "Częstotliwość dostaw",
    everyMonth: "Co miesiąc",
    every2Months: "Co 2 miesiące",
    every3Months: "Co 3 miesiące",
  },

  quantity: {
    // Presets are 1, 2, 3, 4, 6, 8: "butelki" would be wrong for 6 and 8,
    // so both forms use "szt." (1 szt., 6 szt.).
    bottleSingular: "szt.",
    bottlePlural: "szt.",
    freeShipping: "Darmowa wysyłka",
    onlyInStock: "{label}: w magazynie tylko {available}",
    percentOff: "{label}, {pct}% taniej",
  },

  notify: {
    comingSoon: "Już wkrótce",
    subtitle: "Powiadomimy cię, gdy {name} wróci do sprzedaży.",
    onList: "✓ Jesteś na liście",
    emailWhenStock: "Napiszemy, gdy {name} wróci do sprzedaży.",
    placeholder: "Twój adres e-mail",
    notifyMe: "Powiadom mnie",
    success: "Damy ci znać, gdy produkt wróci do sprzedaży!",
    error: "Coś poszło nie tak. Spróbuj ponownie.",
  },

  moreVarieties: "Więcej odmian",

  firstOrderPopup: {
    heading: "10% zniżki na pierwsze zamówienie",
    subtitle: "Wyślemy ci kod rabatowy e-mailem.",
    emailPlaceholder: "Twój adres e-mail",
    consent: "Zgadzam się na otrzymywanie e-maili od ATTIMO",
    submitting: "Wysyłanie…",
    submit: "Odbierz kod",
    successApply: "Wpisz kod przy płatności i odbierz 10% zniżki",
    successInbox: "Znajdziesz go też w swojej skrzynce",
    closeAria: "Zamknij",
    copyAria: "Kopiuj kod",
  },

  contactPage: {
    title: "Kontakt | ATTIMO oliwa z oliwek extra virgin specialty",
    description: "Skontaktuj się z ATTIMO. Pytania o naszą oliwę z oliwek extra virgin, wysyłkę lub sprzedaż hurtową? Chętnie pomożemy.",
    heading: "Napisz do nas",
    intro: "Masz pytanie, pomysł, propozycję współpracy albo chcesz po prostu pogadać o oliwie? Czekamy na wiadomość od ciebie.",
    thanks: "Dziękujemy!",
    thanksBody: "Wkrótce się odezwiemy.",
    name: "Imię",
    namePlaceholder: "Twoje imię",
    email: "E-mail",
    emailPlaceholder: "twoj@email.com",
    message: "Wiadomość",
    messagePlaceholder: "O czym chcesz napisać?",
    send: "WYŚLIJ WIADOMOŚĆ",
    sending: "WYSYŁANIE...",
    error: "Coś poszło nie tak. Spróbuj ponownie.",
  },

  shippingPage: {
    title: "Dokąd wysyłamy: dostawa oliwy w Europie i Wielkiej Brytanii | ATTIMO",
    heading: "Dokąd wysyłamy",
    intro: "Do każdego kraju UE, Wielkiej Brytanii, Norwegii, Szwajcarii i Liechtensteinu. Poniżej znajdziesz stawki, progi darmowej wysyłki i czasy dostawy dla każdego kraju. Im więcej butelek zamówisz, tym mniej zapłacisz za wysyłkę albo nie zapłacisz za nią wcale.",
    factShipsTomorrow: "Zamów dziś, wyślemy jutro",
    factFreeMulti: "Darmowa wysyłka przy zamówieniu kilku butelek",
    factPacked: "Starannie pakujemy, by wszystko dotarło bezpiecznie",
    ratesHeading: "Stawki i progi darmowej wysyłki",
    standardLabel: "Standardowo:",
    freeFromLabel: "GRATIS od",
    estLabel: "Ok.",
    autoCalcNote:
      "Koszt wysyłki obliczamy automatycznie w kasie, na podstawie kraju dostawy.",
    processingHeading: "Realizacja i dostawa",
    processingP1:
      "Zamówienia złożone do końca dnia pakujemy i wysyłamy następnego dnia roboczego. Gdy paczka opuści nasz magazyn, dostaniesz e-mailem link do śledzenia.",
    processingP2:
      "Czas dostawy zależy od kraju docelowego i podajemy go powyżej. Oliwa jest wwożona do Wielkiej Brytanii bez cła i VAT-u, więc przy odbiorze nic nie dopłacasz.",
    returnsHeading: "Zwroty i uszkodzenia",
    returnsP1:
      "Oliwa jest produktem spożywczym, więc standardowe unijne 14-dniowe prawo odstąpienia od umowy jej nie dotyczy.",
    returnsP2:
      "Nie przyjmujemy zwrotów oliwy. Każda butelka czeka na wysyłkę w ciemnym magazynie z kontrolowaną temperaturą. Gdy go opuści, nie może wrócić na stan.",
    damagedStrong: "Uszkodzone w transporcie?",
    damagedPre: " Jeśli zamówienie dotrze uszkodzone lub wadliwe, napisz do nas w ciągu 14 dni na adres ",
    damagedPost: " i dołącz zdjęcie uszkodzenia. Zorganizujemy wymianę albo pełny zwrot pieniędzy, bez zbędnych formalności.",
    contactHeading: "Pytania o zamówienie?",
    contactSub: "Chętnie pomożemy. Napisz w każdej chwili.",
    countriesHeading: "Wszystkie kraje, do których wysyłamy",
    countriesSub: "Stawki i czasy dostawy dla każdego kraju, od A do Z.",
    colCountry: "Kraj", colRate: "Wysyłka", colFree: "Gratis od", colDelivery: "Dostawa",
    faqHeading: "Pytania o wysyłkę",
    // Delivery tokens ({standard}, {free}, {delivery}, {total}…) are filled from src/lib/shippingData.ts at render time.
    // Country lists are nominative, so they sit after "to …" or in brackets, never after a preposition.
    faq: [
      { q: "Czy wysyłacie do Polski?", a: "Tak. Wysyłka do Polski kosztuje {standard}, a od {free} jest darmowa. Dostawa trwa {delivery}. Wysyłamy też do wszystkich 27 krajów UE, Wielkiej Brytanii, Norwegii, Szwajcarii i Liechtensteinu." },
      { q: "Ile kosztuje wysyłka?", a: "{standard} do Polski, gratis od {free}. Koszt wysyłki liczy się automatycznie w kasie, według kraju dostawy." },
      { q: "Jak długo trwa dostawa?", a: "{delivery} do Polski. Zamówienia wysyłamy następnego dnia roboczego, z linkiem do śledzenia w e-mailu." },
      { q: "Czy są opłaty celne lub VAT importowy?", a: "W obrębie UE nie ma. Cena w kasie jest ceną końcową." },
    ],
    // Genitive plural: reads after "od" ("GRATIS od 2 butelek", "darmowa od {free}").
    freeFromBottles: "{n} butelek",
    tierNames: { tier1: "Strefa 1", tier2: "Strefa 2", tier3: "Strefa 3", tier4: "Strefa 4", tier5: "Strefa 5", tier6: "Strefa 6", tier7: "Strefa 7" },
    daysRange: "{min}–{max} dni roboczych",
    daysText: "od {min} do {max} dni roboczych",
    // Polish has no articles, so prose uses the plain country names.
    proseNames: {},
    countries: {
      Belgium: "Belgia", Germany: "Niemcy", Luxembourg: "Luksemburg", Netherlands: "Holandia",
      Austria: "Austria", Bulgaria: "Bułgaria", Croatia: "Chorwacja", Czechia: "Czechy", Denmark: "Dania",
      France: "Francja", Hungary: "Węgry", Liechtenstein: "Liechtenstein", Malta: "Malta", Poland: "Polska",
      Slovakia: "Słowacja", Slovenia: "Słowenia", Estonia: "Estonia", Ireland: "Irlandia", Italy: "Włochy",
      Latvia: "Łotwa", Lithuania: "Litwa", Spain: "Hiszpania", Sweden: "Szwecja", Finland: "Finlandia",
      Greece: "Grecja", Portugal: "Portugalia", Romania: "Rumunia", Cyprus: "Cypr", Norway: "Norwegia", Switzerland: "Szwajcaria", UnitedKingdom: "Wielka Brytania",
    },
  },

  productMeta: {
    coratina: {
      title: "Coratina | Jednoodmianowa oliwa bogata w polifenole z wczesnego zbioru",
      description: "Oliwa z oliwek extra virgin Coratina z 1 094 mg/kg polifenoli (metoda IOC 2), nasza najwyższa wartość. Certyfikat ekologiczny, jednoodmianowa, z wczesnego zbioru, tłoczona na zimno. 500 ml.",
      productName: "ATTIMO Coratina oliwa z oliwek extra virgin 500 ml",
    },
    nocellara: {
      title: "Nocellara | Jednoodmianowa oliwa bogata w polifenole z wczesnego zbioru",
      description: "Oliwa z oliwek extra virgin Nocellara z Sycylii. Jednoodmianowa, z wczesnego zbioru, tłoczona na zimno. 400 mg/kg polifenoli, badana w laboratorium. 500 ml.",
      productName: "ATTIMO Nocellara oliwa z oliwek extra virgin 500 ml",
    },
    picual: {
      title: "Picual | Jednoodmianowa oliwa bogata w polifenole z wczesnego zbioru",
      description: "Oliwa z oliwek extra virgin Picual z Andaluzji. Jednoodmianowa, z wczesnego zbioru, tłoczona na zimno. 389 mg/kg polifenoli (metoda IOC 1), badana w laboratorium. 500 ml.",
      productName: "ATTIMO Picual oliwa z oliwek extra virgin 500 ml",
    },
    peranzana: {
      title: "Peranzana | Jednoodmianowa oliwa bogata w polifenole z wczesnego zbioru",
      description: "Oliwa z oliwek extra virgin Peranzana z Apulii, zbiór 2026/27: 598 mg/kg polifenoli według metody IOC 2. Certyfikat ekologiczny, jednoodmianowa, z wczesnego zbioru, tłoczona na zimno. Łagodna i owocowa. 500 ml.",
      productName: "ATTIMO Peranzana oliwa z oliwek extra virgin 500 ml",
    },
  },

  originRegionFallback: {
    heading: "Z gaju do butelki",
    body: "ATTIMO Nocellara pochodzi bezpośrednio z małego gospodarstwa w dolinie Belice na zachodnim wybrzeżu Sycylii, gdzie oliwę robi się od czasów przedrzymskich.\n\nWapienna gleba i suche lata wystawiają tu drzewa oliwne na stres, więc owoce pozostają małe, a ich smak skoncentrowany. Bliskość morza chłodzi noce, co spowalnia gromadzenie się ostrzejszych związków fenolowych. Zebrane wcześnie oliwki dają oliwę bogatą w polifenole, ale łagodną w charakterze: miększą i bardziej okrągłą w smaku niż oliwy z głębi lądu.",
  },
};
