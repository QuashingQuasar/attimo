// ─────────────────────────────────────────────────────────────────────────
// Dutch dictionary — overlay for the /nl/ market (lang: "nl").
//
// Typed as `Dict` (derived from en.ts), so this object MUST cover every key —
// a missing key fails the build. Keep all factual claims/numbers identical to
// English (they live in data, not here); translate language only.
//
// Persuasion / brand-voice strings are marked `// REVIEW` so a native Dutch
// reviewer can find and polish them quickly. Plain UI/functional strings are
// left unmarked. Register is informal ("je"), Netherlands/Flanders neutral.
// ─────────────────────────────────────────────────────────────────────────
import type { Dict } from "../dictionaries";

export const nl: Dict = {
  nav: {
    shop: "Shop",
    blog: "Blog",
    quiz: "Quiz",
    merch: "Merch",
  },

  announce: {
    nocellaraSale: "WACHTLIJST NIEUWE OOGST  ·  UITVERKOOP VORIG SEIZOEN",
    waitlist: "WACHTLIJST NIEUWE OOGST",
    lastSeasonSale: "UITVERKOOP VORIG SEIZOEN",
    freeShipping2: "GRATIS VERZENDING VANAF 2 FLESSEN",
    freeShipping3: "GRATIS VERZENDING VANAF 3 FLESSEN",
  },

  meta: {
    home: {
      title: "ATTIMO Monocultivar olijfolie, rijk aan polyfenolen, vroege oogst", // REVIEW
      description:
        "Monocultivar olijfolie, rijk aan polyfenolen. Vroege oogst, in het lab getest op kwaliteit. Van kleine familiegaarden tot op je tafel. Shop nu.", // REVIEW
    },
    shipping: {
      title: "Verzending & levering | ATTIMO", // REVIEW
      description:
        "Verzendtarieven, drempels voor gratis verzending en levertijden voor ATTIMO olijfolie in de hele Europese Unie.", // REVIEW
    },
    quiz: {
      title: "Olijfolie-smaakquiz | ATTIMO", // REVIEW
      description:
        "Vind jouw perfecte ATTIMO olijfolie. Doe de smaakquiz van 60 seconden en ontdek welke monocultivar extra vierge olijfolie bij jouw smaak past.", // REVIEW
    },
  },

  footer: {
    blog: "Blog",
    ambassadors: "Ambassadeurs",
    privacy: "Privacybeleid",
    terms: "Algemene voorwaarden",
    shipping: "Verzending",
    contact: "Contact",
    manageOrders: "Beheer bestellingen & abonnement",
    rights: "© 2026 ATTIMO. Alle rechten voorbehouden.",
    changeRegion: "Wijzig valuta of land",
    shop: "Shop", // REVIEW
    learn: "Ontdek",
    polyphenolMethods: "Hoe polyfenolen gemeten worden", // REVIEW
    polyphenolIndex: "Polyfenolindex",
    company: "Bedrijf", // REVIEW
  },

  cart: {
    ariaLabel: "Winkelwagen",
    title: "Winkelwagen",
    emptyDescription: "Je winkelwagen is momenteel leeg.",
    itemsInCart: (n: number) => `${n} artikel${n !== 1 ? "en" : ""} in je winkelwagen`,
    emptyHeading:
      "Het lijkt erop dat je nog niets hebt toegevoegd. Laten we beginnen.", // REVIEW
    freeShipping: "Gratis verzending ✓",
    freeShippingNudge: (n: number) =>
      `Voeg nog ${n} fles${n > 1 ? "sen" : ""} toe voor gratis verzending`, // REVIEW
    youMightAlsoLike: "Misschien vind je dit ook leuk",
    add: "+ Toevoegen",
    viewProduct: (name: string) => `Bekijk ${name}`,
    subtotal: "Subtotaal",
    shipping: "Verzending",
    free: "Gratis",
    calculatedAtCheckout: "Berekend bij het afrekenen",
    creatingCheckout: "Checkout aanmaken...",
    checkout: "Afrekenen met Shopify",
    separateShipments:
      "Olijfolie en merch worden apart verzonden", // REVIEW
  },

  quiz: {
    intro:
      "Beantwoord een paar korte vragen en ontdek welke van onze drie monocultivar oliën het best bij je past.", // REVIEW
    backToAttimo: "← Terug naar ATTIMO",
    resultsLabel: "Resultaten",
    back: "Terug",
    next: "Volgende",
    seeResults: "Bekijk resultaten",
    yourMatchIs: "Jouw match is",
    why: (name: string) => `Waarom ${name}?`,
    shop: (name: string) => `Shop ${name}`,
    retake: "Doe de quiz opnieuw",
  },

  products: {
    flavour: {
      coratina: "Krachtig & Pittig", // REVIEW
      picual: "Groen & Grassig", // REVIEW
      nocellara: "Zacht & Fruitig", // REVIEW
    },
    tagline: {
      coratina: "Een shot gezonde polyfenolen", // REVIEW
      picual: "Veelzijdig lekker", // REVIEW
      nocellara: "Moeiteloos geliefd", // REVIEW
    },
  },

  hero: {
    // New-harvest signup shown in the hero between seasons.
    harvest: {
      line: "Polyfenolrijke olijfolie van de nieuwe oogst is er bijna",
      sub: "ATTIMO is specialiteitsolijfolie: altijd vers, vroeg geoogst en binnen enkele uren geperst voor maximale smaak en gezondheidsvoordelen. Wees als eerste bij de oogst 26/27.",
      placeholder: "E-mail",
      button: "Haal ze vers van de pers",
      secondary: "Uitverkoop vorig seizoen",
      success: "Je staat op de lijst. Eerste mail zodra de bestellingen openen.",
    },
    cta: "Shop de 25/26-oogst", // REVIEW
    badges: [
      "LAB-GETEST", // REVIEW
      "VROEGE OOGST", // REVIEW
      "MONOCULTIVAR", // REVIEW
      "VAN OLIJFGAARD TOT TAFEL", // REVIEW
      "ALTIJD VERS", // REVIEW
      "KOUDGEPERST", // REVIEW
    ],
  },

  // Homepage pre-launch section for the next harvest (between seasons).
  upcoming: {
    eyebrow: "Oogst 26/27 is onderweg",
    heading: "Olijfolie van de verse oogst",
    intro: "Drie cultivars, groen geplukt en binnen enkele uren geperst voor maximale smaak en gezondheidsvoordelen.",
    formLine: "Schrijf je in en hoor als eerste wanneer de bestellingen openen.",
    button: "Vers binnenhalen",
    polyLabel: "Polyfenolen",
    polyPending: "Labresultaten volgen",
    returning: "Terug",
    new: "Nieuw",
    origins: { coratina: "Apulië", peranzana: "Apulië", picual: "Andalusië" },
    oils: { coratina: "Krachtig & peperig. 847 mg/kg polyfenolen bij de vorige oogst.", peranzana: "De zachte van de drie. Neemt de plaats van Nocellara in.", picual: "Groen & grassig. Vroege oogst uit Jaén." },
    steps: [
      { label: "Persen", when: "half oktober" },
      { label: "Labanalyse", when: "half november" },
      { label: "Bottelen", when: "half december" },
      { label: "Bestellingen open", when: "eind december" },
      { label: "Verzending", when: "begin januari" },
    ],
    note: "Schattingen worden bijgewerkt naarmate de olie vordert. Laatst bijgewerkt: {date}.",
    pageLink: "Volg de oogst 26/27 stap voor stap",
  },

  // "What is specialty olive oil" band after the homepage hero (from the
  // June redesign). Three of the four props keep the June copy.
  specialty: { // TRANSLATE (English placeholder until the translation pass)
    title: "Specialty olive oil",
    subtitle: "High-polyphenol olives harvested early and cold-pressed within hours for maximum flavour and health benefits.",
    props: {
      fresh: {
        label: "Always Fresh",
        body: "Olive oil only from the latest harvest because, unlike wine, it doesn't get better with age.",
        mobileBody: "Olive oil only ever from the last harvest.",
      },
      early: {
        label: "Early Harvest",
        body: "Pressed from olives that were picked when they're still green and peaking in polyphenols.",
        mobileBody: "When olives are highest in healthy polyphenols.",
      },
      varieties: {
        label: "High-Polyphenol Varieties",
        body: "Cultivars like Coratina that are naturally rich in polyphenols, the compounds behind the bitter, peppery bite.",
        mobileBody: "Cultivars naturally rich in polyphenols.",
      },
      lab: {
        label: "Lab Tested",
        body: "We publish lab analyses for every batch so you can verify quality yourself.",
        mobileBody: "Verifiable lab analysis for every batch.",
      },
    },
  },

  oilCollection: {
    lastHarvestEyebrow: "Oogst 25/26",
    lastHarvestHeading: "Uitverkoop vorig seizoen",
    lastHarvestSubtitle: "Iets om te schenken terwijl je op de nieuwe oogst wacht. Olie van een vroege oogst is rijk aan polyfenolen, die haar beschermen tegen oxidatie, zodat ze lang na het bottelen fris en smaakvol blijft.",
    endOfSeason: "Eindeseizoensactie",
    heading: "Specialty extra vierge olijfolie", // REVIEW
    subtitle:
      "Olijven van één variëteit, vroeg geoogst en binnen enkele uren koudgeperst voor maximale smaak en gezondheidsvoordelen.", // REVIEW
    size: "500ML",
    backSoon: "Binnenkort terug",
    soldOut: "Tijdelijk uitverkocht",
    quizPrompt: "Weet je niet welke olijfolie bij je past?",
    quizCta: "Vind jouw smaak →",
  },

  industryProblem: {
    headingPre: "De", // REVIEW
    headingLie: '"extra vierge"-leugen', // REVIEW
    intro:
      "Extra vierge olijfolie wordt geprezen om haar voordelen voor gezondheid en een lang leven, maar de meeste EVOO's in supermarkten zijn arm aan de polyfenolen die juist die voordelen — en de smaak — leveren.", // REVIEW
    stat1Value: "~80%",
    stat1Text:
      'van de olijfoliën die in supermarkten als "extra vierge" worden verkocht, voldoet niet aan die normen', // REVIEW
    stat2Value: "~90%",
    stat2Text:
      'van de "extra vierge" olijfoliën is arm aan gezondheidsbevorderende polyfenolen', // REVIEW
    arg1Title: "Smaak en gezondheid worden weggemengd", // REVIEW
    arg1Text:
      "Grote producenten schalen op door oliën uit meerdere bronnen en jaren te mengen tot een gestandaardiseerde smaak. Die praktijk doodt wat echte olijfolie bijzonder maakt: frisse, onderscheidende smaak en polyfenolen die haar zo gezond maken.", // REVIEW
    arg2Title: "Je hebt de echte nog nooit geproefd", // REVIEW
    arg2Text:
      "Echte extra vierge is intens: bitter, peperig, geurig. Elke olie heeft een vingerafdruk: olijfvariëteit, gaard, oogst, vakmanschap. Dit zijn ook de gezondste oliën, maar de meeste mensen krijgen ze nooit te proeven.", // REVIEW
    arg3Title: "De grote industrie doodt familiegaarden", // REVIEW
    arg3Text:
      "Financiële druk dwingt kleine producenten te verkopen aan industriële spelers. Hun sublieme olie wordt vermengd met goedkoop spul en verkocht voor een habbekrats. Olijfolie maken is een kunst, net als wijn, maar als de kunstenaars niet betaald worden, verdwijnt de kunst.", // REVIEW
  },

  kleiaWay: {
    headingLine1: "Zo zorgen we ervoor", // REVIEW
    headingLine2: "dat jij het echte werk krijgt", // REVIEW
    tiles: [
      {
        title: "ALTIJD VERS", // REVIEW
        text: "Olijfolie altijd van de laatste oogst. Geperst binnen enkele uren na de pluk, gebotteld op het toppunt van versheid.", // REVIEW
      },
      {
        title: "MONOCULTIVAR", // REVIEW
        text: "Elke fles komt van één olijfvariëteit. Je krijgt de pure expressie van de cultivar en zijn herkomst.", // REVIEW
      },
      {
        title: "VROEGE OOGST", // REVIEW
        text: "De olijven worden vroeg in het seizoen geoogst, wanneer ze het rijkst zijn aan polyfenolen, die smaak en gezondheid geven", // REVIEW
      },
      {
        title: "VAN OLIJFGAARD TOT TAFEL", // REVIEW
        text: "We kopen rechtstreeks in bij de mensen die de olie maken. Geen tussenpersonen, geen menging, geen shortcuts.", // REVIEW
      },
      {
        title: "LAB-GETESTE KWALITEIT", // REVIEW
        text: "Elke fles wordt door onafhankelijke labs getest op belangrijke kwaliteitsmarkers die je zelf kunt controleren.", // REVIEW
      },
    ],
  },

  oilComparison: {
    vs: "vs",
    others: "Supermarkt",
    supermarketColumn: "Supermarkt-EVOO", // REVIEW
    features: {
      fresh: "VERS", // REVIEW
      earlyHarvest: "VROEGE OOGST", // REVIEW
      singleSource: "ÉÉN BRON", // REVIEW
      traceable: "TRACEERBAAR", // REVIEW
      labTested: "LAB-GETEST", // REVIEW
      polyphenols: "POLYFENOLEN", // REVIEW
    },
    themFreshNo: "Nee, gemengd met oude oliën", // REVIEW
    themBlended: "Olie gemengd uit 3+ landen", // REVIEW
  },

  polyphenol: {
    heading: "het polyfenolverschil", // REVIEW
    intro:
      "Polyfenolen maken hét verschil voor de gezondheidsvoordelen en de smaak van olijfolie. ATTIMO-oliën worden geperst uit olijven die vroeg worden geoogst, wanneer de polyfenolen op hun hoogst zijn.", // REVIEW
    barAvg: "Gem. supermarkt-EVOO", // REVIEW
    barEu: "EU-gezondheidsclaim", // REVIEW
    barBlueprint: "Blueprint Olive Oil",
    tooltips: {
      avgTitle: "Gemiddelde extra vierge", // REVIEW
      avgSub: "~150 mg/kg polyfenolen",
      avgDesc:
        "De gemiddelde supermarkt-EVOO test op ongeveer 150 mg/kg. Menging, veroudering en industriële verwerking verlagen allemaal het polyfenolgehalte.", // REVIEW
      euTitle: "EU-gezondheidsclaim", // REVIEW
      euSub: "250 mg/kg polyfenolen",
      euDesc:
        "De Europese Autoriteit voor Voedselveiligheid (EFSA) staat een gezondheidsclaim toe voor olijfolie die minstens 250 mg/kg polyfenolen bevat.", // REVIEW
      blueprintTitle: "Blueprint Olive Oil",
      blueprintSub: "400 mg/kg polyfenolen",
      blueprintDesc:
        "Bryan Johnson geeft miljoenen uit aan het optimaliseren van zijn gezondheid voor een lang leven. Zijn Blueprint-olijfolie, met 400 mg/kg polyfenolen, is een van de bekendste polyfenolrijke oliën op de markt.", // REVIEW
      attimoTitle: "ATTIMO olijfolie",
      attimoSub: "400–1.000+ mg/kg polyfenolen",
      attimoDesc:
        "Onze olijfoliën bevatten 400 tot ruim 1.000 mg/kg polyfenolen, afhankelijk van de variëteit.", // REVIEW
    },
    cards: [
      {
        content: "Polyfenolen zijn een type antioxidant dat in olijven voorkomt.", // REVIEW
        content2:
          "Ze versterken de afweer van het lichaam tegen celveroudering en dragen bij aan de metabole gezondheid en de gezondheid van het hart op lange termijn.", // REVIEW
      },
      {
        content:
          "De hoogste polyfenolwaarden komen van vroeg geoogste olijven, geplukt en binnen enkele uren geperst.", // REVIEW
        content2: "Eenmaal gebotteld nemen de waarden gestaag af met de tijd.", // REVIEW
      },
      {
        content:
          "Commerciële oliën combineren partijen uit verschillende landen en jaren om de aanvoer op peil te houden.", // REVIEW
        content2:
          "Dat proces verdunt het polyfenolgehalte tot ver onder het niveau van versgeperste olie.", // REVIEW
      },
    ],
  },

  testimonials: {
    heading: "Wat klanten zeggen",
    reviews: [
      { title: "Lekker op alles!", text: "Vroeger kookte ik gewoon met olijfolie. Nu doe ik het overal op. Ik wist niet dat het zoveel smaak kon hebben." }, // REVIEW
      { title: "Alsof ik weer in Spanje woon", text: "Toen ik een tijd in Spanje woonde, raakte ik gewend aan geweldige olijfolie om me heen. In Duitsland is het moeilijk om goede te vinden; Attimo bracht prachtige herinneringen terug." }, // REVIEW
      { title: "Eindelijk", text: "Ik neem altijd bergen olijfolie mee terug van vakantie, maar die is snel op. Heel blij dat ik eindelijk echte olijfolie in eigen land heb gevonden." }, // REVIEW
      { title: "Supervers", text: "Ik heb veel olijfoliën geprobeerd en deze is mijn favoriet. De geur is echt ongelooflijk, zo vers dat het lijkt alsof de olijven ter plekke worden geperst." }, // REVIEW
      { title: "Ik was snel verkocht", text: "Ik kocht 4 flessen en ze waren binnen een maand op. Ik koop nooit meer in de supermarkt." }, // REVIEW
      { title: "Je proeft de kwaliteit", text: "Ik was sceptisch over de prijs, maar nu snap ik het. Je proeft echt het verschil in kwaliteit; zoiets vind je hier in de winkels niet." }, // REVIEW
      { title: "Verse oogst in een fles", text: "Het smaakt alsof ik de olijven net zelf heb geplukt en geperst. Supervers en natuurlijk, ik ben er dol op!" }, // REVIEW
    ],
  },

  blog: {
    heading: "De Oliepers", // REVIEW
    seeMore: "Bekijk meer artikelen",
    noArticles: "Nog geen artikelen gevonden.",
    noImage: "Geen afbeelding",
    readMore: "Lees meer",
    newsletterPrompt: "Ontvang ATTIMO-verhalen, inzichten en updates in je inbox", // REVIEW
    emailPlaceholder: "jouw@email.com",
    subscribe: "Inschrijven",
    invalidEmail: "Vul een geldig e-mailadres in.",
    subscribed: "Je staat op de lijst!",
    error: "Er ging iets mis. Probeer het opnieuw.",
  },

  product: {
    loading: "Product laden...",
    notFound: "Product niet gevonden",
    // 3L bag-in-box purchase-option toggle (Coratina PDP).
    formatLabel: "Formaat",
    formatBottleName: "Fles",
    formatBottleVolume: "500 ml",
    formatBoxName: "Bag-in-Box",
    formatBoxVolume: "3 L",
    formatBoxBadge: "VOORDELIGST", // Value badge on the 3L box option card
    // {n} = serving count, {price} = per-serving cost (locale currency)
    formatServings: "{n} porties ({price} per portie)",
    newHarvest: "Oogst 25/26",
    inStock: "Op voorraad",
    onSale: "In de aanbieding",
    lastBottles: "Laatste flessen",
    lastBoxes: "Laatste dozen",
    soldOut: "Uitverkocht",
    comingSoon: "Binnenkort beschikbaar",
    backSoon: "Binnenkort terug",
    newBatchHeading: "Nieuwe oogst onderweg",
    newBatchSubtitle: "We sturen je een e-mail zodra {name} van de nieuwe oogst beschikbaar is.",
    betweenSeasonBadge: "Uitverkocht", // TRANSLATE once the English is approved
    pastSeasonHeading: "Nocellara 25/26 has sold out", // TRANSLATE once the English is approved
    pastSeasonBody: "Nocellara does not return this season. The 26/27 harvest brings Coratina, Picual and Peranzana.", // TRANSLATE once the English is approved
    attrVariety: "Variëteit",
    attrOrigin: "Herkomst",
    attrHarvest: "Oogst",
    attrFlavour: "Smaak",
    harvestDate: "Oktober 2025",
    addToCart: "IN WINKELWAGEN", // REVIEW
    freeShipCheck: "GRATIS VERZENDING ✓",
    // NOTE: the component appends a literal "S" for {plural}, which cannot
    // build the Dutch plural ("fles" → "flessen"). This phrasing ("voeg er
    // nog {n} toe") sidesteps the noun so no plural token is needed.
    addForFreeShip: "VOEG ER {more}{n} TOE VOOR GRATIS VERZENDING",
    moreWord: "NOG ",
    trustLab: "Kwaliteit getest door onafhankelijk lab", // REVIEW
    shipsTomorrow: "Vandaag besteld, morgen verzonden", // REVIEW
    viewLabResults: "Bekijk labresultaten",
    howToReadLabValues: "Zo lees je de labwaarden van olijfolie",
    polyphenolMethods: "Hoe polyfenolen gemeten worden",
    waitingResults: "(In afwachting van resultaten)",
    polyTooltipAria: "Wat betekent Bioactieve polyfenolen?",
    polyTooltipText:
      'Niet alle polyfenolen zijn gelijk. Onze {value} {unit} wordt gemeten met de EU-standaard HPLC-methode in een ISO-geaccrediteerd lab. Veel producenten rapporteren "totale polyfenolen" via bredere methodes die ook stoffen meetellen met minder gedocumenteerde gezondheidsactiviteit, wat hoger klinkende cijfers oplevert die niet direct vergelijkbaar zijn.', // REVIEW
    // Same {plural}="s" constraint as above: "stuks" pluralizes with -s.
    toastAdded: "{n} stuk{plural} toegevoegd aan winkelwagen",
    toastAddedBox: "3L Bag-in-Box toegevoegd aan winkelwagen",
    titleSuffix: "Specialty extra vierge olijfolie", // REVIEW
  },

  faq: {
    heading: "Veelgestelde vragen",
    origin: {
      coratina: "ATTIMO Coratina komt rechtstreeks van een kleine familie-olijfgaard in Puglia, Italië — de grootste olijfolieregio van het land, bekend om haar eeuwenoude bomen en uitzonderlijke kwaliteit.", // REVIEW
      nocellara: "ATTIMO Nocellara komt rechtstreeks van een kleine familie-olijfgaard in de Belice-vallei op Sicilië — een regio die bekendstaat om haar mineraalrijke bodems en ideale mediterrane groeiomstandigheden.", // REVIEW
      picual: "ATTIMO Picual komt rechtstreeks van een kleine familie-olijfgaard in Jaén, Spanje — de grootste olijfolieregio ter wereld, waar Picual al eeuwenlang wordt geteeld.", // REVIEW
      peranzana: "ATTIMO Peranzana is directly sourced from a small family grove in Puglia, Italy. Peranzana is native to the north of the region, around Foggia and San Severo.", // TRANSLATE once the English is approved
      generic: "ATTIMO koopt in bij kleine familie-olijfgaarden in mediterrane regio's die bekendstaan om uitzonderlijke olijfolie. Elke fles komt van één gaard en wordt nooit gemengd, dus je kunt precies traceren waar je olie is geproduceerd.", // REVIEW
    },
    flavour: {
      coratina: "Coratina is een van de meest intens smakende olijfvariëteiten. Verwacht uitgesproken tonen van verse kruiden, artisjok en zwarte peper, met een ultrahoge dosis polyfenolen en een droge, lang aanhoudende afdronk. Het is de olijfolie die liefhebbers per lepel nemen.", // REVIEW
      nocellara: "Nocellara geeft een zachte, fruitige olie met tonen van verse tomaat, amandel en groene appel. Soepel en toegankelijk, met een milde peperige afdronk — perfect voor wie een zachter smaakprofiel verkiest.", // REVIEW
      picual: "Picual levert een robuuste, grassige olie met tonen van versgesneden kruiden, vijgenblad en een zuivere peperige afdronk. Een veelzijdige allrounder, boordevol polyfenolen en perfect voor dagelijks gebruik.", // REVIEW
      peranzana: "Peranzana produces a light, fruity oil with notes of white fruit, crisp lettuce and toasted almond. The finish is soft and lightly peppery, so it suits people who prefer a milder olive oil.", // TRANSLATE once the English is approved
      generic: "Die bitterheid en peperige kick komen van polyfenolen; de stoffen die olijfolie gezond maken. De meeste mensen zijn gewend aan flauwe, oververwerkte oliën. Echte extra vierge hoort karakter te hebben: intens, vers en complex.", // REVIEW
    },
    use: {
      coratina: "Coratina gebruik je het best als afwerkingsolie om het meeste uit de krachtige smaak en gezondheidsvoordelen te halen. Sprenkel de olie over steak, gegrilde groenten, stevige soepen, bruschetta of zelfs ijs. Het lekkerst rauw of toegevoegd na het koken, want hoge hitte kan de polyfenolen afbreken.", // REVIEW
      nocellara: "Nocellara is een veelzijdige olie voor elke dag. Sprenkel de olie over salades, vis, pasta en vers brood. Het zachte karakter maakt deze olie ideaal voor lichtere gerechten waar je smaak wilt zonder het eten te overheersen. Het lekkerst rauw of toegevoegd na het koken.", // REVIEW
      picual: "Picual is een geweldige allrounder. Werk er geroosterde groenten mee af, sprenkel de olie over hummus, breng er granen en peulvruchten mee op smaak, of dip er knapperig brood in. Het robuuste karakter houdt goed stand, maar de olie is het lekkerst rauw of toegevoegd na het koken om de polyfenolen te behouden.", // REVIEW
      peranzana: "Peranzana is gentle enough to use every day. Drizzle it over salads, fish, pasta and fresh bread, or cook with it. Raw or added after cooking, it keeps the most polyphenols.", // TRANSLATE once the English is approved
      generic: "Gebruik ATTIMO als afwerkingsolie om het meeste uit de smaak en gezondheidsvoordelen te halen. Sprenkel de olie over salades, gekookte groenten, pasta, brood of gegrild vlees. Het lekkerst rauw of toegevoegd na het koken, want hoge hitte kan de polyfenolen afbreken die de olie zo bijzonder maken.", // REVIEW
    },
    q: {
      different: "Wat maakt ATTIMO olijfolie anders?",
      origin: "Waar komt deze olijfolie vandaan?",
      tasteTemplate: "Hoe smaakt ATTIMO {variety}?", // {variety} is a proper name, kept verbatim
      tasteNoHandle: "Hoe smaakt het?",
      polyphenols: "Wat zijn polyfenolen en waarom zijn ze belangrijk?",
      methodUsed: "Welke methode gebruiken jullie om polyfenolen te meten?",
      higherNumbers: "Waarom tonen sommige olijfoliën veel hogere polyfenolcijfers?",
      fresh: "Hoe vers is de olijfolie?",
      lab: "Kan ik de labresultaten inzien?",
      use: "Hoe gebruik ik deze olijfolie?",
      store: "Hoe bewaar ik mijn olijfolie?",
      cancel: "Kan ik mijn bestelling wijzigen of annuleren?",
      organic: "Is jullie olijfolie biologisch?",
      wholesale: "Verkopen jullie in het groot of aan restaurants?",
      shipping: "Waar leveren jullie en wat kost het?",
    },
    a: {
      different: "ATTIMO koopt rechtstreeks in bij individuele gaarden, zodat elke fles van de laatste oogst komt, zonder menging of tussenpersonen. Elke fles wordt in het lab getest op kwaliteitsmarkers zoals het polyfenolgehalte, zodat je de echte, gezondheidsbevorderende extra vierge olijfolie krijgt die de meeste mensen nooit hebben geproefd.", // REVIEW
      fresh: "Elke fles komt van de laatste oogst en wordt snel gebotteld om de versheid te bewaren. In tegenstelling tot massaproductie-oliën die maanden of jaren kunnen blijven liggen, levert ATTIMO olie binnen enkele maanden na de oogst. Zo krijg je maximale smaak en gezondheidsvoordelen.", // REVIEW
      store: "Bewaar de olie op een koele, donkere plek, weg van hitte en licht. Eenmaal geopend gebruik je de olie het best binnen enkele maanden voor optimale versheid. De stoffen die de olie gezond maken breken af met de tijd, dus verser is altijd beter.", // REVIEW
      organic: "Onze Coratina is biologisch gecertificeerd. Voor onze andere oliën is een biocertificaat niet onze belangrijkste maatstaf — we hechten veel waarde aan hoe olijven worden geteeld en verwerkt, met prioriteit voor landbouw met weinig interventie, vroege oogst en kwaliteit boven alles. Gecertificeerd of niet, we houden elke olie aan dezelfde hoge standaarden.", // REVIEW
      // Q: polyphenols — text, then a link, then a literal period.
      polyphenolsText: "Polyfenolen zijn natuurlijke stoffen in olijfolie die zorgen voor de gezondheidsvoordelen waar je over hebt gehoord — ontstekingsremmende eigenschappen, ondersteuning van de gezondheid van het hart en bescherming door antioxidanten. De meeste oliën uit de winkel hebben lage polyfenolwaarden door verwerking en menging. ATTIMO-oliën zijn rijk aan polyfenolen omdat ze vers en ongemengd zijn en van kwaliteitsbronnen komen.", // REVIEW
      polyphenolsLink: "Lees meer over polyfenolen",
      // Q: which method — text, then a link to the methods page, then a period.
      methodUsedText: "HPLC, de officiële methode van de Internationale Olijfolieraad (COI/T.20/Doc. No 29), uitgevoerd in een ISO/IEC 17025-geaccrediteerd lab. Ze splitst de olie op en weegt elke verbinding apart, zodat oleocanthal en oleaceïne als eigen cijfers verschijnen in plaats van op te gaan in één totaal.",
      // Q: why others read higher — same shape.
      higherNumbersText: "Meestal omdat ze anders gemeten zijn. NMR en Folin-Ciocalteu tellen andere verbindingen in andere eenheden, waardoor hun totalen hoger uitvallen dan een HPLC-cijfer op dezelfde olie. Totalen uit verschillende methodes kun je niet vergelijken. Oleocanthal en oleaceïne wel, want een molecuul weegt hetzelfde, welk instrument het ook telt.",
      methodsLink: "Hoe polyfenolen gemeten worden",
      labGeneric: "Absoluut. Elke partij ATTIMO-olie wordt onafhankelijk getest door een extern laboratorium, en de volledige resultaten staan op elke productpagina. We testen op polyfenolgehalte, zuurgraad, peroxidewaarden en meer. We geloven in volledige transparantie — je moet altijd kunnen controleren wat de kwaliteit is van wat je op je bord legt.", // REVIEW
      labText: "Ja. Elke partij wordt getest door een extern laboratorium, en je kunt de kwaliteitsmarkers zelf controleren. We geloven in volledige transparantie — je hoort precies te weten wat je krijgt.", // REVIEW
      labLinkPrefix: "Bekijk de labresultaten voor ",
      useLink: "Lees meer over koken met olijfolie",
      cancelPre: "Bestellingen kunnen worden gewijzigd of geannuleerd voordat ze zijn verwerkt. Zodra je bestelling is verzonden, kunnen we geen wijzigingen meer doorvoeren. Neem voor een wijziging of annulering zo snel mogelijk contact met ons op via ", // REVIEW
      cancelPost: ". Zodra je bestelling wordt verzonden, ontvang je per e-mail een track & trace-link zodat je je levering kunt volgen.", // REVIEW
      wholesalePre: "Ja — we werken met restaurants, delicatessenzaken, speciaalzaken, hotels en andere bedrijven, of je de olie nu aan tafel wilt serveren, in de keuken wilt gebruiken of in je schappen wilt leggen. Neem contact op via ons ", // REVIEW
      wholesaleContactLink: "contactformulier",
      wholesaleMid: " of schrijf rechtstreeks naar ",
      wholesalePost: " en wij regelen de rest.", // REVIEW
      // Delivery tokens ({standard}, {free}, {deliveryText}, {total}…) are filled from src/lib/shippingData.ts.
      shippingText: "Verzending naar Nederland kost {standard}, vanaf {free} is ze gratis. Bestellingen gaan de volgende werkdag de deur uit; de levering duurt {deliveryText}. We leveren in {total} landen, waaronder alle {euCount} EU-landen.", // REVIEW
      shippingLink: "Bekijk alle verzenddetails",
    },
  },

  productTabs: {
    flavourProfile: "Smaakprofiel",
    harvestDetails: "Oogstdetails",
    bestUses: "Beste toepassingen",
    shippingDelivery: "Verzending & levering",
    // Delivery tokens are filled from src/lib/shippingData.ts.
    shippingBody:
      "Bestellingen worden zorgvuldig verpakt en de volgende werkdag verzonden. Levering naar Nederland duurt {deliveryText}. Verzending kost {standard}, vanaf {free} is ze gratis.", // REVIEW
    shippingLink: "Bekijk alle verzendtarieven & levertijden →",
  },

  // Machine-translated, needs native review before broad launch.
  bundle: {
    sectionHeading: "Sets",
    sectionSubtitle: "Hoe meer, hoe beter.",
    stillAvailable: "Nog verkrijgbaar",
    inTheBox: "In de doos",
    save: "Bespaar",
    polyphenols: "polyfenolen",
    whatsInside: "Inhoud",
    harvestPara:
      "Elke fles komt uit de nieuwste oogst, begin oktober geperst en vers verkocht. We verkopen alleen het huidige seizoen. Is het op, dan is het weg tot volgend jaar.",
    shippingPara:
      "Gratis verzending vanaf twee flessen, dus dit pakket wordt altijd gratis verzonden. Vandaag besteld, morgen onderweg.",
    shippingLink: "Verzending en levering",
    feat: {
      earlyHarvest: { title: "Vroege oogst", desc: "Vroeg geplukt, wanneer de olijven het rijkst zijn aan de polyfenolen die zowel smaak als gezondheid bepalen." },
      singleVariety: { title: "Eén variëteit" },
      coldPressed: { title: "Koudgeperst", desc: "Binnen enkele uren na de oogst op lage temperatuur geperst, om elke druppel smaak en voeding te behouden." },
      labTested: { title: "Labgetest", desc: "Elke batch onafhankelijk getest op de markers die ertoe doen: polyfenolen, zuurgraad, versheid. Controleer de kwaliteit zelf." },
      alwaysFresh: { title: "Altijd vers", desc: "Olijfolie alleen uit de nieuwste oogst, want anders dan wijn wordt ze niet beter met de jaren." },
    },
  },

  purchase: {
    oneTime: "Eenmalige aankoop",
    perBottle: " / fles",
    subscribe: "Abonneer & bespaar",
    deliveryFrequency: "Leverfrequentie",
    everyMonth: "Elke maand",
    every2Months: "Elke 2 maanden",
    every3Months: "Elke 3 maanden",
  },

  quantity: {
    bottleSingular: "Fles",
    bottlePlural: "Flessen",
    freeShipping: "Gratis verzending",
    onlyInStock: "{label} — nog maar {available} op voorraad",
    percentOff: "{label}, {pct}% korting",
  },

  notify: {
    comingSoon: "Binnenkort beschikbaar",
    subtitle: "Ontvang een melding zodra {name} op voorraad is.",
    onList: "✓ Je staat op de lijst",
    emailWhenStock: "We mailen je zodra {name} op voorraad is.",
    placeholder: "Je e-mailadres",
    notifyMe: "Houd me op de hoogte",
    success: "Je krijgt bericht zodra het weer op voorraad is!",
    error: "Er ging iets mis. Probeer het opnieuw.",
  },

  moreVarieties: "Meer variëteiten", // REVIEW

  firstOrderPopup: {
    heading: "Krijg 10% korting op je eerste bestelling",
    subtitle: "We mailen je je kortingscode.",
    emailPlaceholder: "Je e-mailadres",
    consent: "Ik ga akkoord met e-mails van ATTIMO",
    submitting: "Versturen…",
    submit: "Ontvang mijn code",
    successApply: "Gebruik je code bij het afrekenen voor 10% korting",
    successInbox: "Je vindt hem ook in je inbox",
    closeAria: "Sluiten",
    copyAria: "Code kopiëren",
  },

  contactPage: {
    title: "Contact | ATTIMO Extra vierge olijfolie",
    description: "Neem contact op met ATTIMO. Vragen over onze extra vierge olijfolie, verzending of groothandel, we helpen je graag.",
    heading: "Neem contact op",
    intro: "Een vraag, een idee, een samenwerking in gedachten, of gewoon zin om over olijfolie te praten? We horen graag van je.",
    thanks: "Bedankt!",
    thanksBody: "We nemen snel contact met je op.",
    name: "Naam",
    namePlaceholder: "Je naam",
    email: "E-mail",
    emailPlaceholder: "jouw@email.com",
    message: "Bericht",
    messagePlaceholder: "Wat wil je kwijt?",
    send: "BERICHT VERSTUREN",
    sending: "VERSTUREN...",
    error: "Er ging iets mis. Probeer het opnieuw.",
  },

  shippingPage: {
    title: "Waar we leveren: olijfolie bezorgd in Nederland en Europa | ATTIMO",
    heading: "Waar we leveren",
    intro: "In Nederland, in elk EU-land, het Verenigd Koninkrijk, Noorwegen, Zwitserland en Liechtenstein. Verzendkosten, drempel voor gratis verzending en levertijd voor Nederland staan hieronder; hoe meer flessen je bestelt, hoe minder je betaalt voor verzending, of helemaal niets.",
    factShipsTomorrow: "Vandaag besteld, morgen verzonden", // REVIEW
    factFreeMulti: "Gratis verzending bij bestellingen van meerdere flessen", // REVIEW
    factPacked: "Zorgvuldig verpakt voor een veilige levering", // REVIEW
    ratesHeading: "Verzendtarieven & drempels voor gratis verzending",
    standardLabel: "Standaard:",
    freeFromLabel: "GRATIS vanaf",
    estLabel: "Ca.",
    autoCalcNote:
      "Verzendkosten worden bij het afrekenen automatisch berekend op basis van je bezorgland.", // REVIEW
    processingHeading: "Verwerking & levering",
    processingP1:
      "Bestellingen die voor het einde van de dag worden geplaatst, worden de volgende werkdag ingepakt en verzonden. Je ontvangt per e-mail een track & trace-link zodra je bestelling ons pand verlaat.", // REVIEW
    processingP2:
      "De levertijd hangt af van het bestemmingsland en staat hierboven. Olijfolie is bij invoer in het VK vrijgesteld van invoerrechten en btw, dus je betaalt niets extra bij levering.", // REVIEW
    returnsHeading: "Retouren & schade",
    returnsP1:
      "Olijfolie is een levensmiddel; het standaard Europese herroepingsrecht van 14 dagen geldt er dus niet voor.", // REVIEW
    returnsP2:
      "We nemen olijfolie niet retour. Elke fles wordt donker en op gecontroleerde temperatuur bewaard tot de verzending; een fles die deze opslag heeft verlaten, kan niet terug in de voorraad.", // REVIEW
    damagedStrong: "Beschadigd tijdens transport?",
    damagedPre: " Als je bestelling beschadigd of defect aankomt, neem dan binnen 14 dagen contact met ons op via ",
    damagedPost: " met een foto van de schade. We regelen een vervanging of volledige terugbetaling — zonder gedoe.", // REVIEW
    contactHeading: "Vragen over je bestelling?",
    contactSub: "We helpen je graag. Neem gerust contact op.", // REVIEW
    countriesHeading: "Alle landen waar we leveren",
    countriesSub: "Verzendkosten en levertijden per land, van A tot Z.",
    colCountry: "Land", colRate: "Verzending", colFree: "Gratis vanaf", colDelivery: "Levering",
    faqHeading: "Vragen over verzending",
    // Delivery tokens ({standard}, {free}, {delivery}, {total}…) are filled from src/lib/shippingData.ts at render time.
    faq: [
      { q: "Leveren jullie in Nederland?", a: "Ja. Verzending naar Nederland kost {standard}, vanaf {free} is het gratis. Levertijd {delivery}. We leveren ook in alle 27 EU-landen, het Verenigd Koninkrijk, Noorwegen, Zwitserland en Liechtenstein." },
      { q: "Wat kost verzending?", a: "{standard} naar Nederland, gratis vanaf {free}. Verzendkosten worden bij het afrekenen automatisch berekend op basis van het leverland." },
      { q: "Hoe lang duurt de levering?", a: "{delivery} naar Nederland. Bestellingen gaan de volgende werkdag de deur uit, met een track-and-tracelink per e-mail." },
      { q: "Zijn er douanekosten of invoer-btw?", a: "Binnen de EU niet. De prijs bij het afrekenen is de eindprijs." },
    ],
    freeFromBottles: "{n} flessen",
    tierNames: { core: "Kern", tier1: "Zone 1", tier2: "Zone 2", tier3: "Zone 3", tier4: "Zone 4", tier5: "Zone 5" },
    // Delivery windows, filled from src/lib/shippingData.ts: tables and pills, then prose.
    daysRange: "{min}–{max} werkdagen",
    daysText: "{min} tot {max} werkdagen",
    // Country names inside a sentence, where the language needs an article.
    proseNames: {},
    countries: {
      Belgium: "België", Germany: "Duitsland", Luxembourg: "Luxemburg", Netherlands: "Nederland",
      Austria: "Oostenrijk", Bulgaria: "Bulgarije", Croatia: "Kroatië", Czechia: "Tsjechië", Denmark: "Denemarken",
      France: "Frankrijk", Hungary: "Hongarije", Liechtenstein: "Liechtenstein", Malta: "Malta", Poland: "Polen",
      Slovakia: "Slowakije", Slovenia: "Slovenië", Estonia: "Estland", Ireland: "Ierland", Italy: "Italië",
      Latvia: "Letland", Lithuania: "Litouwen", Spain: "Spanje", Sweden: "Zweden", Finland: "Finland",
      Greece: "Griekenland", Portugal: "Portugal", Romania: "Roemenië", Cyprus: "Cyprus", Norway: "Noorwegen", Switzerland: "Zwitserland", UnitedKingdom: "Verenigd Koninkrijk",
    },
  },

  productMeta: {
    coratina: {
      title: "Coratina | Monocultivar olijfolie, rijk aan polyfenolen, vroege oogst", // REVIEW
      description: "Coratina extra vierge olijfolie met 1.094 mg/kg polyfenolen (IOC Method 2) — onze hoogste. Biologisch gecertificeerd, monocultivar, vroege oogst, koudgeperst. 500ml.", // REVIEW
      productName: "Attimo Coratina extra vierge olijfolie 500ml",
    },
    nocellara: {
      title: "Nocellara | Monocultivar olijfolie, rijk aan polyfenolen, vroege oogst", // REVIEW
      description: "Nocellara extra vierge olijfolie uit Sicilië. Monocultivar, vroege oogst, koudgeperst. 400mg/kg polyfenolen, lab-getest. 500ml.", // REVIEW
      productName: "Attimo Nocellara extra vierge olijfolie 500ml",
    },
    picual: {
      title: "Picual | Monocultivar olijfolie, rijk aan polyfenolen, vroege oogst", // REVIEW
      description: "Picual extra vierge olijfolie uit Andalusië. Monocultivar, vroege oogst, koudgeperst. 389 mg/kg polyfenolen (IOC Method 1), lab-getest. 500ml.", // REVIEW
      productName: "Attimo Picual extra vierge olijfolie 500ml",
    },
    peranzana: {
      title: "Peranzana | Single-Variety, High-Polyphenol, Early Harvest Olive Oil", // TRANSLATE once the English is approved
      description: "Peranzana extra virgin olive oil from Puglia, 2026/27 harvest: 598 mg/kg polyphenols on IOC Method 2. Organically certified, single-variety, early harvest, cold-pressed. Gentle and fruity. 500ml.", // TRANSLATE once the English is approved
      productName: "Attimo Peranzana Extra Virgin Olive Oil 500ml",
    },
  },

  originRegionFallback: {
    heading: "Van olijfgaard tot fles", // REVIEW
    body: "ATTIMO Nocellara komt rechtstreeks van een kleine boerderij in de Belice-vallei aan de westkust van Sicilië, waar al sinds vóór de Romeinen olijfolie wordt gemaakt.\n\nHier zetten kalkrijke bodems en droge zomers de olijfbomen onder stress, waardoor de vruchten klein blijven en hun smaak geconcentreerd. De kust houdt de nachten koel, wat de opbouw van de agressievere fenolische verbindingen vertraagt. Vroeg geoogst is het resultaat een olie die rijk is aan polyfenolen maar zacht van karakter — zachter en ronder dan alles wat verder landinwaarts wordt geproduceerd.", // REVIEW
  },
};
