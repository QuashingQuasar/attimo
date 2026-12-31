// Polish product-copy overlay for the /pl/ market. AI-drafted from the English
// (pending native review). Mirrors the structure of productContentMap in
// productContent.ts EXACTLY (same keys, same numeric values, units, lab figures,
// icon paths, colours, coordinates). Only the human-readable strings are
// translated; reference ranges use the Polish decimal comma. Glossary: "oliwa z
// oliwek extra virgin", "odmiana", "wczesny zbiór", informal "ty".
import type { ProductContent } from "./productContent";

export const productContentPlMap: Record<string, ProductContent> = {
  "attimo-extra-virgin-olive-oil-coratina-500ml": {
    heroTitle: "CORATINA D'ITALIA",
    heroSubtitle: "Ekologiczna oliwa z oliwek extra virgin klasy specialty",
    benefits: [
      "100% oliwek Coratina, zebranych wcześnie i tłoczonych na zimno w ciągu kilku godzin",
      "Jakość i czystość potwierdzone przez niezależne laboratorium",
      "Prosto z małego rodzinnego gaju w Apulii we Włoszech",
    ],
    benefitTooltip:
      "Polifenole to naturalne związki w oliwie, które odpowiadają za korzyści zdrowotne, o których słyszysz: działanie przeciwzapalne, wsparcie serca i ochronę antyoksydacyjną.",
    labReportUrl: "/lab/Coratina2025.pdf",
    sourceLine: "Prosto z małego rodzinnego gaju w Apulii we Włoszech",
    labelDisclosure:
      "Na zdjęciu butelka z nową etykietą ATTIMO. Twoja oliwa ze zbioru 2024/25 dotrze z oryginalną etykietą producenta. W środku jest ta sama oliwa najwyższej jakości.",
    labTiles: [
      { key: "polyphenols", label: "BIOAKTYWNE POLIFENOLE", value: "1 094", unit: "mg/kg", avg: "śr. ~150 mg/kg", description: "Naturalne antyoksydanty, którym oliwa zawdzięcza swoje korzyści zdrowotne." },
      { key: "oleocanthal", label: "OLEOKANTAL", value: "120", unit: "mg/kg", avg: "śr. ~45 mg/kg", description: "Silny związek przeciwzapalny, który występuje tylko w oliwie z oliwek." },
      { key: "oleacin", label: "OLEACEINA", value: "187", unit: "mg/kg", avg: "śr. ~20 mg/kg", description: "Silny antyoksydant wiązany z ochroną serca i naczyń krwionośnych." },
      { key: "acidity", label: "KWASOWOŚĆ", value: "0.19", unit: "%", avg: "limit UE 0,8%", description: "Niższa kwasowość oznacza świeższe oliwki i wyższą jakość." },
    ],
    tabs: {
      details: {
        origin: "Apulia, Włochy",
        olive: "Coratina",
        flavor: "Intensywna i wyrazista",
        store: "chroń przed światłem i ciepłem",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "PIEPRZNA", rating: 5 },
        { label: "OWOCOWA", rating: 4 },
        { label: "GORZKA", rating: 5 },
        { label: "ZIOŁOWA", rating: 3 },
      ],
      harvest:
        "Oliwki są zbierane na początku października, gdy są młode, zielone i pełne polifenoli, od których zależą smak i wartości zdrowotne. W ciągu kilku godzin od zbioru trafiają do tłoczenia na zimno, co chroni wyrazisty charakter oliwy.",
      uses: "Najlepsza na wykończenie: polej nią gotowe danie, a doda mu wyrazistego smaku.",
      usesExtra:
        "Idealna do steku, grillowanych warzyw, sycących zup i bruschetty.",
    },
    originStory: {
      headline:
        "Coratina to bezkompromisowa oliwka, królowa polifenoli. Daje intensywną, gorzką oliwę z prawdziwym pazurem. Miłośnicy piją ją łyżką jako codzienny shot na długowieczność.",
      quickRef: [
        { label: "ODMIANA", value: "100% Coratina" },
        { label: "POCHODZENIE", value: "Apulia, Włochy" },
        { label: "SMAK", value: "Intensywna i wyrazista" },
        { label: "UŻYCIE", value: "do polewania świeżych potraw" },
        { label: "PRZECHOWYWANIE", value: "z dala od światła i ciepła" },
      ],
      features: [
        {
          title: "Intensywna i wyrazista",
          description: "Świeże zioła, karczoch i czarny pieprz. Bardzo dużo polifenoli: mocny kop i wytrawny finisz.",
          icon: "/icons/mortar.svg",
        },
        {
          title: "Wczesny zbiór",
          description: "Zbierana wcześnie, gdy oliwki mają najwięcej polifenoli, od których zależą smak i wartości zdrowotne.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Coratina",
          description: "Włoska odmiana znana z wyjątkowo wysokiej zawartości polifenoli i mocnego charakteru.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Tłoczona na zimno",
          description: "Tłoczona w niskiej temperaturze w ciągu kilku godzin od zbioru, żeby zachować pełnię smaku i wartości odżywczych.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Pasuje do wszystkiego",
          description: "Polej nią warzywa, wykończ mięso i ryby, podkręć zupy, maczaj w niej chleb, spróbuj z lodami.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "badana w laboratorium pod kątem jakości i czystości",
      subheading:
        "Obietnice zdrowotne bez dowodów to tylko marketing. Każdą partię oddajemy do niezależnego laboratorium. Kluczowe wskaźniki jakości możesz sprawdzić samodzielnie.",
      values: [
        { label: "Polifenole", value: "1 094", unit: "mg/kg", standard: "śr. ~150 mg/kg", description: "Naturalne antyoksydanty, którym oliwa zawdzięcza swoje korzyści zdrowotne." },
        { label: "Oleokantal", value: "120", unit: "mg/kg", standard: "śr. ~45 mg/kg", description: "Silny związek przeciwzapalny, który występuje tylko w oliwie z oliwek." },
        { label: "Oleaceina", value: "187", unit: "mg/kg", standard: "śr. ~20 mg/kg", description: "Silny antyoksydant wiązany z ochroną serca i naczyń krwionośnych." },
        { label: "Kwasowość", value: "0.19", unit: "%", standard: "limit UE 0,8%", description: "Niższa kwasowość oznacza świeższe oliwki i wyższą jakość." },
        { label: "Liczba nadtlenkowa", value: "7.2", unit: "meq/kg", standard: "limit UE 20 meq/kg", description: "Pokazuje, jak świeża jest oliwa. Niska liczba nadtlenkowa = mniej utlenienia." },
        { label: "K270", value: "0.15", unit: "", standard: "limit UE 0,22", description: "Mierzy postęp utleniania. Niższa wartość oznacza świeższą, lepiej przechowaną oliwę." },
      ],
    },
    polyphenolValue: 1094,
    polyphenolLabel: "Coratina",
    buttonColor: "#B3E58C",
    tileBackground: "#10221B",
    tileAccent: "#B3E58C",
    originRegion: {
      heading: "Z gaju do butelki",
      body: "ATTIMO Coratina pochodzi prosto z małego rodzinnego gaju w Apulii we Włoszech. Apulia produkuje najwięcej oliwy w kraju i słynie z wielowiekowych drzew oraz wysokiej jakości.\n\nNadmorskie równiny i śródziemnomorski klimat dają odmianie Coratina idealne warunki. Długie, słoneczne dni koncentrują polifenole w owocach i budują wyrazisty, pieprzny charakter tej oliwy.",
      markerLon: 16.8,
      markerLat: 41.1,
      markerLabel: "Apulia",
      markerStyle: "pill-only" as const,
    },
  },

  nocellara: {
    heroTitle: "NOCELLARA D'ITALIA",
    heroSubtitle: "Oliwa z oliwek extra virgin klasy specialty",
    benefits: [
      "100% oliwek Nocellara, zebranych wcześnie i tłoczonych na zimno w ciągu kilku godzin",
      "Jakość i czystość potwierdzone przez niezależne laboratorium",
      "Prosto z małego rodzinnego gaju we Włoszech",
    ],
    benefitTooltip:
      "Polifenole to naturalne związki w oliwie, które odpowiadają za korzyści zdrowotne, o których słyszysz: działanie przeciwzapalne, wsparcie serca i ochronę antyoksydacyjną.",
    labReportUrl: "/lab/Nocellara2025.pdf",
    sourceLine: "Prosto z małego rodzinnego gaju we Włoszech",
    labelDisclosure:
      "Na zdjęciu butelka z nową etykietą ATTIMO. Twoja oliwa ze zbioru 2024/25 dotrze z oryginalną etykietą producenta. W środku jest ta sama oliwa najwyższej jakości.",
    labTiles: [
      { key: "polyphenols", label: "BIOAKTYWNE POLIFENOLE", value: "400", unit: "mg/kg", avg: "śr. ~150 mg/kg", description: "Naturalne antyoksydanty, którym oliwa zawdzięcza swoje korzyści zdrowotne." },
      { key: "oleocanthal", label: "OLEOKANTAL", value: "137", unit: "mg/kg", avg: "śr. ~45 mg/kg", description: "Silny związek przeciwzapalny, który występuje tylko w oliwie z oliwek." },
      { key: "oleacin", label: "OLEACEINA", value: "209", unit: "mg/kg", avg: "śr. ~20 mg/kg", description: "Silny antyoksydant wiązany ze zdrowiem serca i długowiecznością." },
      { key: "acidity", label: "KWASOWOŚĆ", value: "0.21%", unit: "", avg: "limit UE 0,8%", description: "Niższa kwasowość oznacza świeższe oliwki i wyższą jakość." },
    ],
    tabs: {
      details: {
        origin: "Sycylia, Włochy",
        olive: "Nocellara",
        flavor: "Łagodna i owocowa",
        store: "chroń przed światłem i ciepłem",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "OWOCOWA", rating: 5 },
        { label: "ORZECHOWA", rating: 4 },
        { label: "MAŚLANA", rating: 4 },
        { label: "PIEPRZNA", rating: 2 },
      ],
      harvest:
        "Oliwki są zbierane na początku października, gdy są młode, zielone i pełne polifenoli, od których zależą smak i wartości zdrowotne. W ciągu kilku godzin od zbioru trafiają do tłoczenia na zimno, co chroni łagodny, owocowy charakter oliwy.",
      uses: "Pasuje do wszystkiego: polej nią świeże potrawy, a doda im łagodnego smaku.",
      usesExtra:
        "Idealna do makaronu, jajek, owoców morza i liściastych sałat. Spróbuj też z lodami.",
    },
    originStory: {
      headline:
        "Nocellara di Belice to sycylijska oliwka, jedna z najbardziej cenionych odmian we Włoszech. Daje łagodną oliwę o owocowych nutach i aksamitnej teksturze, którą łatwo polubić i używać codziennie.",
      quickRef: [
        { label: "ODMIANA", value: "100% Nocellara" },
        { label: "POCHODZENIE", value: "Sycylia, Włochy" },
        { label: "SMAK", value: "Łagodna i owocowa" },
        { label: "UŻYCIE", value: "do polewania świeżych potraw" },
        { label: "PRZECHOWYWANIE", value: "z dala od światła i ciepła" },
      ],
      features: [
        {
          title: "Łagodna i owocowa",
          description: "Świeży migdał i zielony banan, aksamitna tekstura i okrągły finisz. Sprawdzi się w każdej kuchni.",
          icon: "/icons/bread-2.svg",
        },
        {
          title: "Wczesny zbiór",
          description: "Zbierana na początku października, gdy oliwki są pełne polifenoli, od których zależą smak i wartości zdrowotne.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Nocellara",
          description: "Sycylijska odmiana oliwek, znana z łagodnego charakteru i okrągłych, owocowych nut.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Tłoczona na zimno",
          description: "Tłoczona w niskiej temperaturze w ciągu kilku godzin od zbioru, żeby zachować pełnię smaku i wartości odżywczych.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Pasuje do wszystkiego",
          description: "Do makaronu, jajek, owoców morza i liściastych sałat. Spróbuj z lodami.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "badana w laboratorium pod kątem jakości i czystości",
      subheading:
        "Obietnice zdrowotne bez dowodów to tylko marketing. Każdą partię oddajemy do niezależnego laboratorium. Kluczowe wskaźniki jakości możesz sprawdzić samodzielnie.",
      values: [
        { label: "Polifenole", value: "400", unit: "mg/kg", standard: "śr. ~150 mg/kg", description: "Naturalne antyoksydanty, którym oliwa zawdzięcza swoje korzyści zdrowotne." },
        { label: "Oleokantal", value: "137", unit: "mg/kg", standard: "śr. ~45 mg/kg", description: "Silny związek przeciwzapalny, który występuje tylko w oliwie z oliwek." },
        { label: "Oleaceina", value: "209", unit: "mg/kg", standard: "śr. ~20 mg/kg", description: "Silny antyoksydant wiązany ze zdrowiem serca i długowiecznością." },
        { label: "Kwasowość", value: "0.21", unit: "%", standard: "limit UE 0,8%", description: "Niższa kwasowość oznacza świeższe oliwki i wyższą jakość." },
        { label: "Liczba nadtlenkowa", value: "7.8", unit: "meq/kg", standard: "limit UE 20 meq/kg", description: "Pokazuje, jak świeża jest oliwa. Niska liczba nadtlenkowa = mniej utlenienia." },
        { label: "K270", value: "0.11", unit: "", standard: "limit UE 0,22", description: "Mierzy postęp utleniania. Niższa wartość oznacza świeższą, lepiej przechowaną oliwę." },
      ],
    },
    polyphenolValue: 400,
    polyphenolLabel: "Nocellara",
    buttonColor: "#ECA948",
  },

  "attimo-extra-virgin-olive-oil-picual-500ml": {
    heroTitle: "PICUAL DE ESPAÑA",
    heroSubtitle: "Oliwa z oliwek extra virgin klasy specialty",
    benefits: [
      "100% oliwek Picual, zebranych wcześnie i tłoczonych na zimno w ciągu kilku godzin",
      "Jakość i czystość potwierdzone przez niezależne laboratorium",
      "Prosto z małego rodzinnego gaju w Andaluzji w Hiszpanii",
    ],
    benefitTooltip:
      "Polifenole to naturalne związki w oliwie, które odpowiadają za korzyści zdrowotne, o których słyszysz: działanie przeciwzapalne, wsparcie serca i ochronę antyoksydacyjną.",
    labReportUrl: "/lab/Picual2025.pdf",
    sourceLine: "Prosto z małego rodzinnego gaju w Andaluzji w Hiszpanii",
    labelDisclosure:
      "Na zdjęciu butelka z nową etykietą ATTIMO. Twoja oliwa ze zbioru 2024/25 dotrze z oryginalną etykietą producenta. W środku jest ta sama oliwa najwyższej jakości.",
    labTiles: [
      { key: "polyphenols", label: "POLIFENOLE", value: "389", unit: "mg/kg", avg: "śr. ~150 mg/kg", description: "Naturalne antyoksydanty, którym oliwa zawdzięcza swoje korzyści zdrowotne." },
      { key: "oleocanthal", label: "OLEOKANTAL", value: "—", unit: "mg/kg", avg: "śr. ~45 mg/kg", description: "Silny związek przeciwzapalny, który występuje tylko w oliwie z oliwek." },
      { key: "oleacin", label: "OLEACEINA", value: "—", unit: "mg/kg", avg: "śr. ~20 mg/kg", description: "Silny antyoksydant wiązany z ochroną serca i naczyń krwionośnych." },
      { key: "acidity", label: "KWASOWOŚĆ", value: "0.13", unit: "%", avg: "limit UE 0,8%", description: "Niższa kwasowość oznacza świeższe oliwki i wyższą jakość." },
    ],
    tabs: {
      details: {
        origin: "Jaén, Hiszpania",
        olive: "Picual",
        flavor: "Zielona i trawiasta",
        store: "chroń przed światłem i ciepłem",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "PIEPRZNA", rating: 4 },
        { label: "OWOCOWA", rating: 3 },
        { label: "GORZKA", rating: 3 },
        { label: "ZIOŁOWA", rating: 5 },
      ],
      harvest:
        "Oliwki są zbierane na początku października, gdy są młode, zielone i pełne polifenoli, od których zależą smak i wartości zdrowotne. W ciągu kilku godzin od zbioru trafiają do tłoczenia na zimno, co chroni żywy charakter oliwy.",
      uses: "Najlepsza na wykończenie: polej nią gotowe danie, a doda mu wyrazistego smaku.",
      usesExtra:
        "Świetna do grillowanych warzyw, zup, roślin strączkowych i opiekanego chleba.",
    },
    originStory: {
      headline:
        "Picual to najbardziej wyrazista i najczęściej sadzona oliwka w Hiszpanii. Daje żywą oliwę o świeżej, zielonej nucie. Uniwersalna w kuchni, a przy tym z charakterem, który się nie nudzi.",
      quickRef: [
        { label: "ODMIANA", value: "100% Picual" },
        { label: "POCHODZENIE", value: "Jaén, Hiszpania" },
        { label: "SMAK", value: "Zielona i trawiasta" },
        { label: "UŻYCIE", value: "do polewania świeżych potraw" },
        { label: "PRZECHOWYWANIE", value: "z dala od światła i ciepła" },
      ],
      features: [
        {
          title: "Zielona i trawiasta",
          description: "Aromat liści pomidora i świeżo skoszonej trawy, czysty i zdecydowany finisz.",
          icon: "/icons/mortar.svg",
        },
        {
          title: "Wczesny zbiór",
          description: "Zbierana wcześnie, gdy oliwki są zielone i pełne polifenoli.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Picual",
          description: "Flagowa odmiana Hiszpanii, znana ze stabilności, mocnego charakteru i wysokiej zawartości polifenoli.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Tłoczona na zimno",
          description: "Tłoczona w niskiej temperaturze w ciągu kilku godzin od zbioru, żeby zachować pełnię smaku i wartości odżywczych.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Pasuje do wszystkiego",
          description: "Polej nią warzywa i sałatki, dodaj do wszystkiego z grilla, wykończ świeży ser i jogurt, spróbuj z czekoladą.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "badana w laboratorium pod kątem jakości i czystości",
      subheading:
        "Obietnice zdrowotne bez dowodów to tylko marketing. Każdą partię oddajemy do niezależnego laboratorium. Kluczowe wskaźniki jakości możesz sprawdzić samodzielnie.",
      values: [
        { label: "Polifenole", value: "389", unit: "mg/kg", standard: "śr. ~150 mg/kg", description: "Naturalne antyoksydanty, którym oliwa zawdzięcza swoje korzyści zdrowotne." },
        { label: "Oleokantal", value: "—", unit: "mg/kg", standard: "śr. ~45 mg/kg", description: "Silny związek przeciwzapalny, który występuje tylko w oliwie z oliwek." },
        { label: "Oleaceina", value: "—", unit: "mg/kg", standard: "śr. ~20 mg/kg", description: "Silny antyoksydant wiązany z ochroną serca i naczyń krwionośnych." },
        { label: "Kwasowość", value: "0.13", unit: "%", standard: "limit UE 0,8%", description: "Niższa kwasowość oznacza świeższe oliwki i wyższą jakość." },
        { label: "Liczba nadtlenkowa", value: "5.7", unit: "meq/kg", standard: "limit UE 20 meq/kg", description: "Pokazuje, jak świeża jest oliwa. Niska liczba nadtlenkowa = mniej utlenienia." },
        { label: "K270", value: "—", unit: "", standard: "limit UE 0,22", description: "Mierzy postęp utleniania. Niższa wartość oznacza świeższą, lepiej przechowaną oliwę." },
      ],
    },
    polyphenolValue: 389,
    polyphenolLabel: "Picual",
    buttonColor: "#B3E58C",
    tileBackground: "#B3E58C",
    tileAccent: "#1B4229",
    originRegion: {
      heading: "Z gaju do butelki",
      body: "ATTIMO Picual pochodzi prosto z małego rodzinnego gaju w Jaén, w sercu Andaluzji, światowej stolicy oliwy. Ta jedna prowincja produkuje więcej oliwy niż jakikolwiek kraj poza Hiszpanią.\n\nGórzysty teren, z gorącymi dniami i chłodnymi nocami, sprawia, że oliwki Picual gromadzą więcej naturalnych substancji obronnych. Dzięki temu oliwa jest wyjątkowo bogata w polifenole i stabilna. Zbierana wcześnie i tłoczona w ciągu kilku godzin, daje intensywnie zieloną oliwę o wyraźnej strukturze.",
      markerLon: -3.79,
      markerLat: 37.77,
      markerLabel: "Jaén",
      centerLon: -3.5,
      centerLat: 39.5,
      mapZoom: 18,
      markerStyle: "pill-only" as const,
    },
  },
};

// Peranzana 26/27: translated from the approved English.
productContentPlMap["attimo-extra-virgin-olive-oil-peranzana-500ml"] = {
  heroTitle: "PERANZANA D'ITALIA",
  heroSubtitle: "Ekologiczna oliwa z oliwek extra virgin klasy specialty",
  benefits: [
    "100% oliwek Peranzana, zebranych wcześnie i tłoczonych w ciągu kilku godzin",
    "Jakość i czystość potwierdzone przez niezależne laboratorium",
    "Prosto z małego rodzinnego gaju w Apulii we Włoszech",
  ],
  benefitTooltip:
    "Polifenole to naturalne związki w oliwie, które odpowiadają za korzyści zdrowotne, o których słyszysz: działanie przeciwzapalne, wsparcie serca i ochronę antyoksydacyjną.",
  labReportUrl: "/pl/certyfikaty",
  sourceLine: "Prosto z małego rodzinnego gaju w Apulii we Włoszech",
  labelDisclosure: "",
  labTiles: [
    { key: "polyphenols", label: "BIOAKTYWNE POLIFENOLE", value: "—", unit: "mg/kg", avg: "śr. ~180 mg/kg", description: "Naturalne antyoksydanty, którym oliwa zawdzięcza swoje korzyści zdrowotne." },
    { key: "oleocanthal", label: "OLEOKANTAL", value: "—", unit: "mg/kg", avg: "śr. 10–30 mg/kg", description: "Silny związek przeciwzapalny, który występuje tylko w oliwie z oliwek." },
    { key: "oleacin", label: "OLEACEINA", value: "—", unit: "mg/kg", avg: "śr. 10–30 mg/kg", description: "Silny antyoksydant wiązany z ochroną serca i naczyń krwionośnych." },
    { key: "acidity", label: "KWASOWOŚĆ", value: "—", unit: "%", avg: "limit UE 0,8%", description: "Niższa kwasowość oznacza świeższe oliwki i wyższą jakość." },
  ],
  tabs: {
    details: {
      origin: "Apulia, Włochy",
      olive: "Peranzana",
      flavor: "Łagodna i owocowa",
      store: "chroń przed światłem i ciepłem",
      volume: "500 ml",
    },
    flavorProfile: [
      { label: "OWOCOWA", rating: 5 },
      { label: "ZIOŁOWA", rating: 3 },
      { label: "PIEPRZNA", rating: 2 },
      { label: "GORZKA", rating: 2 },
    ],
    harvest:
      "Oliwki są zbierane na początku października, jeszcze zielone, i tłoczone w ciągu kilku godzin. Zielone oliwki dają mniej oliwy i więcej polifenoli.",
    uses: "Na tyle łagodna, że sprawdzi się codziennie: polej nią sałatki, ryby i warzywa albo gotuj na niej.",
  },
  originStory: {
    headline:
      "Peranzana rośnie wokół San Severo, na północy Apulii, gdzie nazywa się ją też Provenzale, od jej korzeni we francuskiej Prowansji. Daje lekką, owocową oliwę z nutami białych owoców i prażonych migdałów.",
    quickRef: [
      { label: "ODMIANA", value: "100% Peranzana" },
      { label: "POCHODZENIE", value: "Apulia, Włochy" },
      { label: "SMAK", value: "Łagodna i owocowa" },
      { label: "UŻYCIE", value: "codziennie, na surowo lub na ciepło" },
      { label: "PRZECHOWYWANIE", value: "z dala od światła i ciepła" },
    ],
    features: [
      { title: "Łagodna i owocowa", description: "Nuty białych owoców, chrupiącej sałaty i prażonych migdałów, z delikatnie pieprznym finiszem.", icon: "/icons/mortar.svg" },
      { title: "Wczesny zbiór", description: "Zbierana wcześnie, gdy oliwki mają najwięcej polifenoli, od których zależą smak i wartości zdrowotne.", icon: "/icons/basket-2.svg" },
      { title: "100% Peranzana", description: "Odmiana oliwek pochodząca z północy Apulii, z okolic Foggii.", icon: "/icons/branch-2.svg" },
      { title: "Tłoczona na zimno", description: "Tłoczona w niskiej temperaturze w ciągu kilku godzin od zbioru, żeby zachować pełnię smaku i wartości odżywczych.", icon: "/icons/olive.svg" },
      { title: "Pasuje do wszystkiego", description: "Nadaj świeżemu makaronowi jedwabistość, polej crudo z ryby i tatar, zamarynuj warzywa, wykończ pieczonego kurczaka, spróbuj z lodami.", icon: "/icons/bread-2.svg" },
    ],
  },
  labTrust: {
    heading: "badana w laboratorium pod kątem jakości i czystości",
    subheading:
      "Obietnice zdrowotne bez dowodów to tylko marketing. Każdą partię oddajemy do niezależnego laboratorium. Kluczowe wskaźniki jakości możesz sprawdzić samodzielnie.",
    values: [
      { label: "Polifenole", value: "—", unit: "mg/kg", standard: "śr. ~180 mg/kg", description: "Naturalne antyoksydanty, którym oliwa zawdzięcza swoje korzyści zdrowotne." },
      { label: "Oleokantal", value: "—", unit: "mg/kg", standard: "śr. <10 mg/kg", description: "Silny związek przeciwzapalny, który występuje tylko w oliwie z oliwek." },
      { label: "Oleaceina", value: "—", unit: "mg/kg", standard: "śr. <40 mg/kg", description: "Silny antyoksydant wiązany z ochroną serca i naczyń krwionośnych." },
      { label: "Kwasowość", value: "—", unit: "%", standard: "limit UE 0,8%", description: "Niższa kwasowość oznacza świeższe oliwki i wyższą jakość." },
    ],
  },
  polyphenolValue: 0,
  polyphenolLabel: "Peranzana",
  buttonColor: "#CDDB2D",
  tileBackground: "#5C2C3C",
  tileAccent: "#DACAC0",
  originRegion: {
    heading: "Z gaju do butelki",
    body: "ATTIMO Peranzana pochodzi prosto z małego rodzinnego gaju w Apulii we Włoszech. Odmiana wywodzi się z północy regionu, z równiny Tavoliere wokół San Severo i Foggii. Po Nizinie Padańskiej Tavoliere to największa równina Włoch.\n\nRównina leży między półwyspem Gargano na wschodzie a Górami Daunijskimi na zachodzie. Lata są tu długie, gorące i suche. Peranzanę uprawia się w tym rejonie zarówno na oliwę, jak i jako oliwkę stołową. Zbierana na początku października i tłoczona w ciągu kilku godzin, daje lekką, owocową oliwę z delikatnie pieprznym finiszem.",
    markerLon: 15.55,
    markerLat: 41.6,
    markerLabel: "Apulia",
    markerStyle: "pill-only" as const,
  },
};
