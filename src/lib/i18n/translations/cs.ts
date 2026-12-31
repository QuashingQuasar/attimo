// ─────────────────────────────────────────────────────────────────────────
// Czech dictionary — overlay for the /cz/ market (lang: "cs").
//
// Typed as `Dict` (derived from en.ts), so this object MUST cover every key —
// a missing key fails the build. Keep all factual claims/numbers identical to
// English (they live in data, not here); translate language only.
//
// Translated from the English source. Register is informal ("ty"), written
// gender-neutral where Czech past tense would force a gender on the reader.
// Czech typography: „…“ quotes, decimal comma, non-breaking space as thousands
// separator and before %.
//
// Plurals: Czech has three plural forms (1 lahev, 2–4 lahve, 5+ lahví).
// Strings the components fill with an English-style `{plural}` token
// (addForFreeShip, toastAdded) therefore avoid it and use "ks" instead.
// Cart plural strings are dict-level functions with the full Czech rule.
// ─────────────────────────────────────────────────────────────────────────
import type { Dict } from "../dictionaries";

/** Czech plural form: one (1), few (2–4), many (0, 5+). */
const csForm = (n: number, one: string, few: string, many: string) => {
  if (n === 1) return one;
  return n >= 2 && n <= 4 ? few : many;
};

export const cs: Dict = {
  nav: {
    shop: "Obchod",
    blog: "Blog",
    quiz: "Kvíz",
    merch: "Merch",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
  },

  announce: {
    waitlist: "ČEKACÍ LISTINA NA NOVOU SKLIZEŇ",
    freeShipping2: "DOPRAVA ZDARMA OD 2 LAHVÍ",
    freeShipping3: "DOPRAVA ZDARMA OD 3 LAHVÍ",
  },

  meta: {
    home: {
      title: "ATTIMO | Jednoodrůdový olivový olej z rané sklizně s vysokým obsahem polyfenolů",
      description:
        "Jednoodrůdový olivový olej s vysokým obsahem polyfenolů. Raná sklizeň, kvalita ověřená v laboratoři. Z malých rodinných hájů na tvůj stůl. Kup si ho teď.",
    },
    shipping: {
      title: "Doprava a doručení | ATTIMO",
      description:
        "Ceny dopravy, hranice pro dopravu zdarma a doby doručení olivového oleje ATTIMO v rámci Evropské unie.",
    },
    quiz: {
      title: "Kvíz: najdi olivový olej podle své chuti | ATTIMO",
      description:
        "Najdi svůj olivový olej ATTIMO. Vyplň 60sekundový kvíz a vyber jednoodrůdový extra panenský olivový olej, který sedí tvé chuti.",
    },
  },

  footer: {
    blog: "Blog",
    ambassadors: "Ambasadoři",
    privacy: "Ochrana osobních údajů",
    terms: "Obchodní podmínky",
    shipping: "Doprava",
    contact: "Kontakt",
    manageOrders: "Správa objednávek a předplatného",
    rights: "© 2026 ATTIMO. Všechna práva vyhrazena.",
    changeRegion: "Změnit měnu nebo zemi",
    shop: "Obchod",
    learn: "Znalosti",
    polyphenolMethods: "Jak se měří polyfenoly",
    polyphenolIndex: "Index polyfenolů",
    oliveVarieties: "Odrůdy oliv",
    company: "Firma",
  },

  cart: {
    ariaLabel: "Nákupní košík",
    title: "Košík",
    emptyDescription: "Tvůj košík je zatím prázdný.",
    itemsInCart: (n: number) => `${n} ${csForm(n, "položka", "položky", "položek")} v košíku`,
    emptyHeading: "Zatím tu nic není. Pustíme se do toho?",
    freeShipping: "Doprava zdarma ✓",
    freeShippingNudge: (n: number) =>
      `Přidej ještě ${n} ${csForm(n, "lahev", "lahve", "lahví")} a máš dopravu zdarma`,
    youMightAlsoLike: "Mohlo by se ti líbit",
    add: "+ Přidat",
    viewProduct: (name: string) => `Zobrazit ${name}`,
    subtotal: "Mezisoučet",
    shipping: "Doprava",
    free: "Zdarma",
    calculatedAtCheckout: "Spočítáme v pokladně",
    creatingCheckout: "Přecházíme do pokladny...",
    checkout: "Zaplatit přes Shopify",
    separateShipments: "Olivový olej a merch posíláme zvlášť",
  },

  quiz: {
    intro:
      "Odpověz na pár rychlých otázek a zjisti, který z našich tří jednoodrůdových olejů ti sedne nejvíc.",
    resultsLabel: "Výsledek",
    back: "Zpět",
    next: "Další",
    seeResults: "Zobrazit výsledek",
    yourMatchIs: "Tvůj olej je",
    why: (name: string) => `Proč ${name}?`,
    shop: (name: string) => `Koupit ${name}`,
    retake: "Zkusit kvíz znovu",
  },

  products: {
    flavour: {
      coratina: "Silný a výrazný",
      picual: "Zelený a travnatý",
      nocellara: "Jemný a ovocný",
      peranzana: "Jemný a ovocný",
    },
    tagline: {
      coratina: "Pořádná dávka zdravých polyfenolů",
      picual: "Univerzální dobrota",
      nocellara: "Chutná každému",
      peranzana: "Hodí se ke všemu",
    },
  },

  hero: {
    harvest: {
      line: "Olivový olej s vysokým obsahem polyfenolů z nové sklizně je skoro tady",
      sub: "ATTIMO je specialty olivový olej: vždy čerstvý, z rané sklizně a lisovaný do několika hodin pro maximum chuti a zdravotních přínosů. Buď mezi prvními, kdo dostanou sklizeň 26/27.",
      placeholder: "E-mail",
      button: "Chci ho čerstvý z lisu",
      success: "Jsi na seznamu. Až spustíme objednávky, pošleme ti první e-mail.",
    },
    cta: "Koupit sklizeň 25/26",
    badges: [
      "OVĚŘENO V LABORATOŘI",
      "RANÁ SKLIZEŇ",
      "JEDNOODRŮDOVÝ",
      "Z HÁJE NA STŮL",
      "VŽDY ČERSTVÝ",
      "LISOVÁNO ZA STUDENA",
    ],
  },

  upcoming: {
    eyebrow: "Sklizeň 26/27 je na cestě",
    heading: "Olivový olej z čerstvé sklizně",
    intro: "Tři odrůdy, sklizené zelené a lisované do několika hodin pro maximum chuti a zdravotních přínosů.",
    formLine: "Přihlas se a dozvíš se jako první, až spustíme objednávky.",
    button: "Chci ho čerstvý",
    polyLabel: "Polyfenoly",
    polyPending: "Čekáme na laboratorní rozbor",
    returning: "Vrací se",
    new: "Novinka",
    origins: { coratina: "Apulie", peranzana: "Apulie", picual: "Andalusie" },
    oils: {
      coratina: "Silný a výrazný",
      peranzana: "Jemný a ovocný",
      picual: "Zelený a travnatý",
    },
    steps: [
      { label: "Lisování", when: "polovina října" },
      { label: "Laboratorní rozbor", when: "polovina listopadu" },
      { label: "Plnění do lahví", when: "polovina prosince" },
      { label: "Start objednávek", when: "konec prosince" },
      { label: "Odesílání", when: "začátek ledna" },
    ],
    note: "Odhady průběžně aktualizujeme. Naposledy aktualizováno {date}.",
    pageLink: "Sleduj sklizeň 26/27 krok za krokem",
  },

  specialty: {
    title: "Specialty olivový olej",
    subtitle: "Olivy s vysokým obsahem polyfenolů, sklizené brzy a lisované za studena do několika hodin pro maximum chuti a zdravotních přínosů.",
    props: {
      fresh: {
        label: "Vždy čerstvý",
        body: "Olivový olej jen z poslední sklizně, protože na rozdíl od vína časem nezraje k lepšímu.",
        mobileBody: "Olivový olej vždy jen z poslední sklizně.",
      },
      early: {
        label: "Raná sklizeň",
        body: "Lisovaný z oliv sklizených ještě zelených, kdy mají nejvíc polyfenolů.",
        mobileBody: "Když mají olivy nejvíc zdravých polyfenolů.",
      },
      varieties: {
        label: "Odrůdy bohaté na polyfenoly",
        body: "Odrůdy jako Coratina, přirozeně bohaté na polyfenoly, tedy látky, které dávají oleji hořkost a pepřový říz.",
        mobileBody: "Odrůdy přirozeně bohaté na polyfenoly.",
      },
      lab: {
        label: "Ověřeno v laboratoři",
        body: "U každé šarže zveřejňujeme laboratorní rozbor, takže si kvalitu můžeš ověřit.",
        mobileBody: "Ověřitelný laboratorní rozbor u každé šarže.",
      },
    },
  },

  oilCollection: {
    heading: "Specialty extra panenský olivový olej",
    subtitle:
      "Jednoodrůdové olivy sklizené brzy a lisované za studena do několika hodin pro maximum chuti a zdravotních přínosů.",
    size: "500 ML",
    backSoon: "Brzy zpět",
    soldOut: "Dočasně vyprodáno",
    quizPrompt: "Nevíš, který olivový olej je pro tebe?",
    quizCta: "Najdi svou chuť →",
    bottleAlt: "Lahev olivového oleje {name}",
    bottleAltEarlyHarvest: "Lahev olivového oleje {name} z rané sklizně",
  },

  industryProblem: {
    headingPre: "Lež jménem",
    headingLie: "„extra panenský“",
    intro:
      "Extra panenský olivový olej má pověst oleje, který prospívá zdraví a dlouhověkosti. Většina extra panenských olejů ze supermarketu ale má málo polyfenolů, které za těmito přínosy i za chutí stojí.",
    stat1Value: "~80 %",
    stat1Text:
      "olivových olejů prodávaných v supermarketech jako „extra panenské“ tyto normy nesplňuje",
    stat2Value: "~90 %",
    stat2Text:
      "„extra panenských“ olivových olejů má málo polyfenolů prospěšných pro zdraví",
    arg1Title: "Míchání bere oleji chuť i zdraví",
    arg1Text:
      "Velcí výrobci rostou tak, že míchají oleje z mnoha zdrojů a ročníků do jednotné chuti. Tím zmizí to, co dělá pravý olivový olej výjimečným: svěží, osobitá chuť a polyfenoly, díky kterým je tak zdravý.",
    arg2Title: "Chuť pravého olivového oleje většina lidí nezná",
    arg2Text:
      "Pravý extra panenský olej je intenzivní: hořký, pepřový, voňavý. Každý olej má svůj otisk, který tvoří odrůda oliv, háj, sklizeň a řemeslo. Jsou to zároveň nejzdravější oleje, jenže většina lidí je nikdy neochutná.",
    arg3Title: "Velký průmysl ničí rodinné háje",
    arg3Text:
      "Finanční tlak nutí malé producenty prodávat olej velkým hráčům. Jejich skvělý olej skončí v levné směsi a prodá se za hubičku. Výroba olivového oleje je umění, podobně jako výroba vína. Když umělci nedostanou zaplaceno, umění zmizí.",
  },

  kleiaWay: {
    headingLine1: "Jak zajišťujeme,",
    headingLine2: "že dostaneš to nejlepší",
    tiles: [
      {
        title: "VŽDY ČERSTVÝ",
        text: "Olivový olej vždy z poslední sklizně. Lisovaný do několika hodin od sběru, plněný do lahví na vrcholu čerstvosti.",
      },
      {
        title: "JEDNOODRŮDOVÝ",
        text: "Každá lahev je z jediné odrůdy oliv. V chuti poznáš samotnou odrůdu a místo, odkud pochází.",
      },
      {
        title: "RANÁ SKLIZEŇ",
        text: "Olivy sklízíme na začátku sezóny, kdy mají nejvíc polyfenolů, které určují chuť i zdravotní přínosy.",
      },
      {
        title: "Z HÁJE NA STŮL",
        text: "Nakupujeme přímo od lidí, kteří olej vyrábějí. Žádní prostředníci, žádné míchání, žádné zkratky.",
      },
      {
        title: "KVALITA OVĚŘENÁ V LABORATOŘI",
        text: "Každou lahev testuje nezávislá laboratoř na klíčové ukazatele kvality, které si můžeš ověřit.",
      },
    ],
  },

  oilComparison: {
    vs: "vs",
    others: "Ostatní",
    supermarketColumn: "Extra panenský ze supermarketu",
    features: {
      fresh: "ČERSTVÝ",
      earlyHarvest: "RANÁ SKLIZEŇ",
      singleSource: "JEDEN ZDROJ",
      traceable: "DOHLEDATELNÝ PŮVOD",
      labTested: "OVĚŘENO V LABORATOŘI",
      polyphenols: "POLYFENOLY",
    },
    themFreshNo: "Ne, míchaný se starými oleji",
    themBlended: "Směs olejů ze 3+ zemí",
  },

  polyphenol: {
    heading: "rozdíl v polyfenolech",
    intro:
      "Polyfenoly rozhodují o zdravotních přínosech i chuti olivového oleje. Oleje ATTIMO lisujeme z oliv sklizených brzy, kdy je polyfenolů nejvíc.",
    barAvg: "Průměrný extra panenský ze supermarketu",
    barEu: "Zdravotní tvrzení EU",
    barBlueprint: "Blueprint Olive Oil",
    tooltips: {
      avgTitle: "Průměrný extra panenský olej",
      avgSub: "~150 mg/kg polyfenolů",
      avgDesc:
        "Průměrný extra panenský olej ze supermarketu má v testech kolem 150 mg/kg. Míchání, stáří a průmyslové zpracování obsah polyfenolů snižují.",
      euTitle: "Zdravotní tvrzení EU",
      euSub: "250 mg/kg polyfenolů",
      euDesc:
        "Evropský úřad pro bezpečnost potravin (EFSA) povoluje zdravotní tvrzení u olivového oleje, který obsahuje nejméně 250 mg/kg polyfenolů.",
      blueprintTitle: "Blueprint Olive Oil",
      blueprintSub: "400 mg/kg polyfenolů",
      blueprintDesc:
        "Bryan Johnson utrácí miliony za optimalizaci svého zdraví a dlouhověkosti. Jeho olivový olej Blueprint se 400 mg/kg polyfenolů patří k nejznámějším olejům s vysokým obsahem polyfenolů na trhu.",
      attimoTitle: "Olivový olej ATTIMO",
      attimoSub: "400–1 000+ mg/kg polyfenolů",
      attimoDesc:
        "Naše olivové oleje mají podle odrůdy od 400 do více než 1 000 mg/kg polyfenolů.",
    },
    cards: [
      {
        content: "Polyfenoly jsou druh antioxidantů, který se nachází v olivách.",
        content2:
          "Posilují obranu těla proti stárnutí buněk a dlouhodobě podporují metabolismus a zdraví srdce.",
      },
      {
        content:
          "Nejvíc polyfenolů mají olivy z rané sklizně, sklizené a vylisované do několika hodin.",
        content2: "Po naplnění do lahví jejich obsah postupně klesá.",
      },
      {
        content:
          "Velkovýrobci kombinují šarže z různých zemí a ročníků, aby udrželi plynulé dodávky.",
        content2:
          "Obsah polyfenolů se tím zředí hluboko pod úroveň čerstvě lisovaného oleje.",
      },
    ],
  },

  testimonials: {
    heading: "Co o nás říkají lidé",
    reviews: [
      { title: "Hodí se ke všemu!", text: "Dřív jsem olivový olej používala jen na vaření. Teď ho dávám na všechno. Netušila jsem, že může mít tolik chuti." },
      { title: "Jako bych zase žil ve Španělsku", text: "Nějakou dobu jsem žil ve Španělsku a zvykl jsem si, že mám skvělý olivový olej pořád po ruce. V Německu se dobrý shání těžko. ATTIMO mi vrátilo krásné vzpomínky." },
      { title: "Konečně", text: "Z dovolené vždycky přivezu spoustu olivového oleje, ale rychle dojde. Moc mě těší, že jsem konečně našla pravý olivový olej i doma." },
      { title: "Supersvěží", text: "Vyzkoušel jsem spoustu olivových olejů a tenhle je můj nejoblíbenější. Ta vůně je neskutečná, tak svěží, jako by olivy lisovali právě teď a tady." },
      { title: "Rychle mě to chytlo", text: "Koupil jsem 4 lahve a za měsíc byly pryč. V supermarketu už olej nekoupím." },
      { title: "Kvalitu je cítit", text: "Kvůli ceně jsem byl zpočátku skeptický, ale teď to chápu. Rozdíl v kvalitě je znát, v místních obchodech tady nic podobného není." },
      { title: "Čerstvá sklizeň v lahvi", text: "Chutná, jako bych olivy sama natrhala a vylisovala. Supersvěží a přírodní, zbožňuju ho!" },
    ],
  },

  blog: {
    heading: "Z lisovny",
    seeMore: "Další články",
    noArticles: "Zatím tu nejsou žádné články.",
    noImage: "Bez obrázku",
    readMore: "Číst dál",
    newsletterPrompt: "Příběhy, poznatky a novinky od ATTIMO přímo do tvé schránky",
    emailPlaceholder: "tvuj@email.cz",
    subscribe: "Přihlásit se",
    invalidEmail: "Zadej platnou e-mailovou adresu.",
    subscribed: "Jsi na seznamu!",
    error: "Něco se pokazilo. Zkus to prosím znovu.",
  },

  product: {
    loading: "Načítáme produkt...",
    notFound: "Produkt nenalezen",
    formatLabel: "Balení",
    formatBottleName: "Lahev",
    formatBottleVolume: "500 ml",
    formatBoxName: "Bag-in-box",
    formatBoxVolume: "3 l",
    formatBoxBadge: "NEJVÝHODNĚJŠÍ",
    formatServings: "{n} porcí ({price} za porci)",
    newHarvest: "Sklizeň 25/26",
    inStock: "Skladem",
    onSale: "Ve slevě",
    lastBottles: "Poslední lahve",
    lastBoxes: "Poslední balení",
    soldOut: "Vyprodáno",
    comingSoon: "Už brzy",
    backSoon: "Brzy zpět",
    newBatchHeading: "Nová sklizeň dorazí zhruba za týden",
    newBatchSubtitle:
      "Nech nám e-mail a napíšeme ti v den, kdy bude {name} 26/27 k dispozici.",
    betweenSeasonBadge: "V prodeji zhruba za týden",
    newHarvestSoon: "Nová sklizeň zhruba za týden",
    pastSeasonHeading: "Nocellara 25/26 je vyprodaná",
    pastSeasonBody: "Nocellara se v této sezóně nevrátí. Ve sklizni 26/27 jsou Coratina, Picual a Peranzana.",
    attrVariety: "Odrůda",
    attrOrigin: "Původ",
    attrHarvest: "Sklizeň",
    attrFlavour: "Chuť",
    harvestDate: "Říjen 2025",
    addToCart: "PŘIDAT DO KOŠÍKU",
    freeShipCheck: "DOPRAVA ZDARMA ✓",
    // Czech plurals don't fit the {plural} token, so "ks" is used.
    // `{more}` → moreWord ("JEŠTĚ ") when the cart already holds a bottle.
    addForFreeShip: "PŘIDEJ {more}{n} KS A MÁŠ DOPRAVU ZDARMA",
    moreWord: "JEŠTĚ ",
    trustLab: "Kvalita ověřená nezávislou laboratoří",
    shipsTomorrow: "Objednej dnes, odešleme zítra",
    viewLabResults: "Zobrazit laboratorní rozbor",
    howToReadLabValues: "Jak číst laboratorní hodnoty olivového oleje",
    whyHighPolyphenols: "Proč vysoký obsah polyfenolů?",
    polyphenolMethods: "Jak se měří polyfenoly",
    waitingResults: "(Čekáme na výsledky)",
    polyTooltipAria: "Co znamenají bioaktivní polyfenoly?",
    polyTooltipText:
      "Polyfenoly nejsou všechny stejné. Naši hodnotu {value} {unit} měří laboratoř s akreditací ISO standardní unijní metodou HPLC. Mnoho výrobců uvádí „celkové polyfenoly“ naměřené širšími metodami, které zahrnují i látky s méně doloženými účinky na zdraví. Ty dávají vyšší čísla, která nejde přímo srovnávat.",
    toastAdded: "Přidáno do košíku: {n} ks",
    toastAddedBox: "3l bag-in-box přidán do košíku",
    titleSuffix: "Specialty extra panenský olivový olej",
  },

  faq: {
    heading: "Časté otázky",
    origin: {
      coratina: "ATTIMO Coratina pochází přímo z malého rodinného háje v Apulii v Itálii. Apulie je největší italská oblast produkce olivového oleje, známá staletými stromy a výjimečnou kvalitou.",
      nocellara: "ATTIMO Nocellara pochází přímo z malého rodinného háje v údolí Belice na Sicílii, v oblasti proslulé půdou bohatou na minerály a ideálními středomořskými podmínkami.",
      picual: "ATTIMO Picual pochází přímo z malého rodinného háje v Jaénu ve Španělsku. Je to největší oblast produkce olivového oleje na světě a Picual se tu pěstuje po staletí.",
      peranzana: "ATTIMO Peranzana pochází přímo z malého rodinného háje v Apulii v Itálii. Peranzana je původem ze severu oblasti, z okolí Foggie a San Severa.",
      generic: "ATTIMO nakupuje od malých rodinných hájů ve středomořských oblastech známých výjimečným olivovým olejem. Každá lahev pochází z jednoho háje a nikdy se nemíchá, takže víš, kde tvůj olej vznikl.",
    },
    flavour: {
      coratina: "Coratina patří k olivovým odrůdám s nejintenzivnější chutí. Čekej výrazné tóny čerstvých bylinek, artyčoku a černého pepře, silný nástup polyfenolů a suchý, dlouhý dozvuk. Znalci ho pijí rovnou ze lžíce.",
      nocellara: "Nocellara dává jemný, ovocný olej s tóny čerstvých rajčat, mandlí a zeleného jablka. Je hladký a přístupný, s mírně pepřovým dozvukem: ideální pro ty, kdo mají radši jemnější chuť.",
      picual: "Picual dává plný, travnatý olej s tóny čerstvě nasekaných bylinek, fíkového listu a čistým pepřovým dozvukem. Je to univerzální olej na každý den, plný polyfenolů.",
      peranzana: "Peranzana dává lehký, ovocný olej s tóny bílého ovoce, křupavého salátu a pražených mandlí. Dozvuk je měkký a lehce pepřový, takže sedne těm, kdo mají radši jemnější olivový olej.",
      generic: "Za hořkostí a pepřovým řízem stojí polyfenoly, tedy látky, díky kterým je olivový olej zdravý. Většina lidí je zvyklá na mdlé, silně zpracované oleje. Pravý extra panenský olej má mít charakter: je intenzivní, svěží a komplexní.",
    },
    use: {
      coratina: "Coratinu nejlíp využiješ k dochucení hotových jídel, aby vynikla její výrazná chuť i zdravotní přínosy. Pokapej jí steak, grilovanou zeleninu, syté polévky, bruschettu, nebo dokonce zmrzlinu. Nejlepší je za syrova nebo přidaná po vaření, protože vysoká teplota může polyfenoly rozkládat.",
      nocellara: "Nocellara je univerzální olej na každý den. Pokapej jí saláty, ryby, těstoviny a čerstvé pečivo. Díky jemnému charakteru se hodí k lehčím jídlům, kde má olej dodat chuť, ale jídlo nepřebít. Nejlepší je za syrova nebo přidaná po vaření.",
      picual: "Picual se hodí skoro na všechno. Dochuť jím pečenou zeleninu, hummus, obiloviny a luštěniny, nebo do něj namáčej křupavé pečivo. Jeho plný charakter hodně vydrží, ale nejlepší je za syrova nebo přidaný po vaření, aby si zachoval polyfenoly.",
      peranzana: "Peranzana je dost jemná na každodenní použití. Pokapej jí saláty, ryby, těstoviny a čerstvé pečivo, nebo na ní vař. Za syrova nebo přidaná po vaření si zachová nejvíc polyfenolů.",
      generic: "Používej ATTIMO k dochucení hotových jídel, aby vynikla jeho chuť i zdravotní přínosy. Pokapej jím saláty, vařenou zeleninu, těstoviny, pečivo nebo grilované maso. Nejlepší je za syrova nebo přidaný po vaření, protože vysoká teplota může rozkládat polyfenoly, které ho dělají výjimečným.",
    },
    q: {
      different: "Čím je olivový olej ATTIMO jiný?",
      origin: "Odkud tento olivový olej pochází?",
      tasteTemplate: "Jak chutná ATTIMO {variety}?",
      tasteNoHandle: "Jak chutná?",
      polyphenols: "Co jsou polyfenoly a proč na nich záleží?",
      methodUsed: "Jakou metodou měříte polyfenoly?",
      higherNumbers: "Proč některé olivové oleje uvádějí mnohem vyšší hodnoty polyfenolů?",
      fresh: "Jak čerstvý je olivový olej?",
      lab: "Můžu se podívat na laboratorní rozbor?",
      use: "Jak tento olivový olej používat?",
      store: "Jak olivový olej skladovat?",
      cancel: "Můžu objednávku změnit nebo zrušit?",
      organic: "Je váš olivový olej v bio kvalitě?",
      wholesale: "Prodáváte velkoobchodně nebo restauracím?",
      shipping: "Kam posíláte a kolik to stojí?",
    },
    a: {
      different: "ATTIMO nakupuje přímo od jednotlivých hájů, takže každá lahev pochází z poslední sklizně, bez míchání a bez prostředníků. Každou lahev testuje laboratoř na ukazatele kvality, jako je obsah polyfenolů. Dostaneš pravý extra panenský olivový olej prospěšný pro zdraví, který většina lidí nikdy neochutnala.",
      fresh: "Každá lahev je z poslední sklizně a plníme ji rychle, aby olej zůstal čerstvý. Masově vyráběné oleje můžou čekat měsíce i roky, ATTIMO dodává olej do několika měsíců od sklizně. Díky tomu dostaneš maximum chuti i zdravotních přínosů.",
      store: "Skladuj ho v chladu a temnu, mimo dosah tepla a světla. Po otevření ho spotřebuj do několika měsíců, dokud je nejčerstvější. Látky, díky kterým je zdravý, se časem rozkládají, takže čím čerstvější, tím lepší.",
      organic: "Naše Coratina a Peranzana mají certifikát bio. U ostatních olejů pro nás certifikát bio není hlavní měřítko. Hodně nám záleží na tom, jak se olivy pěstují a zpracovávají: dáváme přednost šetrnému pěstování, rané sklizni a především kvalitě. S certifikátem i bez něj držíme u každého oleje stejně vysoké nároky.",
      polyphenolsText: "Polyfenoly jsou přírodní látky v olivovém oleji, které stojí za jeho známými zdravotními přínosy: protizánětlivými účinky, podporou srdce a antioxidační ochranou. Většina olejů z obchodu má kvůli zpracování a míchání málo polyfenolů. Oleje ATTIMO jich mají hodně, protože jsou čerstvé, nemíchané a z kvalitních zdrojů.",
      polyphenolsLink: "Zjisti víc o polyfenolech",
      methodUsedText: "HPLC, oficiální metoda Mezinárodní olivářské rady (IOC, COI/T.20/Doc. No 29), prováděná v laboratoři akreditované podle ISO/IEC 17025. Metoda olej rozdělí a zváží každou látku zvlášť, takže oleokantal a oleacein mají vlastní hodnoty a neztratí se v jednom součtu.",
      higherNumbersText: "Obvykle proto, že se měřily jinak. NMR a Folin-Ciocalteu počítají jinou sadu látek v jiných jednotkách, takže jejich součty vycházejí výš než součet z HPLC u téhož oleje. Součty z různých metod nejde srovnávat. Oleokantal a oleacein ano, protože molekula váží stejně, ať ji počítá jakýkoli přístroj.",
      methodsLink: "Jak se měří polyfenoly",
      labGeneric: "Určitě. Každou šarži oleje ATTIMO testuje nezávislá laboratoř a kompletní výsledky najdeš na stránce každého produktu. Testujeme obsah polyfenolů, kyselost, peroxidové číslo a další parametry. Stojíme o úplnou transparentnost: kvalitu toho, co máš na talíři, si můžeš vždycky ověřit.",
      labText: "Ano. Každou šarži testuje nezávislá laboratoř a ukazatele kvality si můžeš ověřit. Stojíme o úplnou transparentnost: víš, co dostáváš.",
      labLinkPrefix: "Zobrazit laboratorní rozbor oleje ",
      useLink: "Víc o vaření s olivovým olejem",
      cancelPre: "Objednávku můžeš změnit nebo zrušit, dokud ji nevyřídíme. Po odeslání už nic změnit nemůžeme. O změnu nebo zrušení požádej co nejdřív na adrese ",
      cancelPost: ". Jakmile objednávku odešleme, přijde ti e-mailem odkaz pro sledování zásilky.",
      wholesalePre: "Ano. Spolupracujeme s restauracemi, delikatesami, specializovanými obchody s potravinami, hotely a dalšími firmami, ať chceš olej podávat ke stolu, vařit s ním, nebo ho prodávat v regálu. Napiš nám přes ",
      wholesaleContactLink: "kontaktní formulář",
      wholesaleMid: " nebo rovnou na ",
      wholesalePost: " a o zbytek se postaráme.",
      // Country lists are nominative, so they follow "Patří mezi ně …".
      shippingText: "Posíláme do {total} zemí. Patří mezi ně všech {euCount} členských států EU a také {nonEuList}. Doprava stojí podle země {minCost} až {maxCost}. V {freeCount} zemích je zdarma od {freeFrom} lahví. Objednávky odesíláme další pracovní den; doručení trvá podle země {daysRangeAll}.",
      shippingLink: "Zobrazit všechny informace o dopravě",
    },
  },

  productTabs: {
    flavourProfile: "Chuťový profil",
    harvestDetails: "Detaily sklizně",
    bestUses: "Nejlepší použití",
    shippingDelivery: "Doprava a doručení",
    shippingBody:
      "Objednávky pečlivě balíme a odesíláme další pracovní den. Doručení trvá podle země {daysRangeAll}. Do {freeCount} z {total} zemí, kam posíláme, je doprava zdarma od {freeFrom} lahví.",
    shippingLink: "Všechny ceny dopravy a doby doručení →",
  },

  bundle: {
    sectionHeading: "Sady",
    sectionSubtitle: "Čím víc, tím líp.",
    stillAvailable: "Stále k dispozici",
    inTheBox: "V balení",
    save: "Ušetříš",
    polyphenols: "polyfenolů",
    whatsInside: "Co je uvnitř",
    harvestPara:
      "Každá lahev je z poslední sklizně, lisované začátkem října a prodávané čerstvé. Posíláme jen olej z aktuální sezóny. Až dojde, další bude až za rok.",
    shippingPara:
      "Doprava zdarma od 2 lahví, takže tahle sada jde vždycky zdarma. Objednej dnes a zítra už bude na cestě.",
    shippingLink: "Podrobnosti o dopravě a doručení",
    feat: {
      earlyHarvest: { title: "Raná sklizeň", desc: "Olivy sklizené brzy, kdy mají nejvíc polyfenolů, které určují chuť i zdravotní přínosy." },
      singleVariety: { title: "Jednoodrůdový" },
      coldPressed: { title: "Lisováno za studena", desc: "Lisovaný při nízké teplotě do několika hodin od sklizně, aby si zachoval všechnu chuť i výživu." },
      labTested: { title: "Ověřeno v laboratoři", desc: "Každou šarži testuje nezávislá laboratoř na ukazatele, na kterých záleží: polyfenoly, kyselost a čerstvost. Kvalitu si můžeš ověřit." },
      alwaysFresh: { title: "Vždy čerstvý", desc: "Olivový olej jen z poslední sklizně, protože na rozdíl od vína časem nezraje k lepšímu." },
    },
  },

  purchase: {
    oneTime: "Jednorázový nákup",
    perBottle: " / lahev",
    subscribe: "Předplatné se slevou",
    deliveryFrequency: "Četnost doručení",
    everyMonth: "Každý měsíc",
    every2Months: "Každé 2 měsíce",
    every3Months: "Každé 3 měsíce",
  },

  quantity: {
    // Presets are 1, 2, 3, 4, 6, 8: "lahve" would be wrong for 6 and 8,
    // so both forms use "ks" (1 ks, 6 ks).
    bottleSingular: "ks",
    bottlePlural: "ks",
    freeShipping: "Doprava zdarma",
    onlyInStock: "{label}: skladem jen {available}",
    percentOff: "{label}, sleva {pct} %",
  },

  notify: {
    comingSoon: "Už brzy",
    subtitle: "Dáme ti vědět, až bude {name} zase skladem.",
    onList: "✓ Jsi na seznamu",
    emailWhenStock: "Napíšeme ti, až bude {name} zase skladem.",
    placeholder: "Tvoje e-mailová adresa",
    notifyMe: "Dej mi vědět",
    success: "Dáme ti vědět, až bude zase skladem!",
    error: "Něco se pokazilo. Zkus to prosím znovu.",
  },

  moreVarieties: "Další odrůdy",

  firstOrderPopup: {
    heading: "Získej 10% slevu na první objednávku",
    subtitle: "Slevový kód ti pošleme e-mailem.",
    emailPlaceholder: "Tvoje e-mailová adresa",
    consent: "Souhlasím se zasíláním e-mailů od ATTIMO",
    submitting: "Odesílám…",
    submit: "Chci kód",
    successApply: "Zadej kód v pokladně a získej 10% slevu",
    successInbox: "Najdeš ho i ve své schránce",
    closeAria: "Zavřít",
    copyAria: "Kopírovat kód",
  },

  contactPage: {
    title: "Kontakt | ATTIMO specialty extra panenský olivový olej",
    description: "Ozvi se ATTIMO. Máš otázku k našemu extra panenskému olivovému oleji, dopravě nebo velkoobchodu? Rádi pomůžeme.",
    heading: "Ozvi se nám",
    intro: "Máš otázku, nápad, chuť spolupracovat, nebo si chceš jen popovídat o olivovém oleji? Rádi od tebe uslyšíme.",
    thanks: "Díky!",
    thanksBody: "Brzy se ti ozveme.",
    name: "Jméno",
    namePlaceholder: "Tvoje jméno",
    email: "E-mail",
    emailPlaceholder: "tvuj@email.cz",
    message: "Zpráva",
    messagePlaceholder: "Co máš na srdci?",
    send: "ODESLAT ZPRÁVU",
    sending: "ODESÍLÁM...",
    error: "Něco se pokazilo. Zkus to prosím znovu.",
  },

  shippingPage: {
    title: "Kam posíláme: doručení olivového oleje po Evropě a do Spojeného království | ATTIMO",
    heading: "Kam posíláme",
    intro: "Do všech zemí EU, Spojeného království, Norska, Švýcarska a Lichtenštejnska. Níže najdeš ceny, hranice pro dopravu zdarma a doby doručení pro každou zemi. Čím víc lahví objednáš, tím míň za dopravu zaplatíš, nebo nezaplatíš nic.",
    factShipsTomorrow: "Objednej dnes, odešleme zítra",
    factFreeMulti: "Doprava zdarma při objednávce více lahví",
    factPacked: "Pečlivě zabaleno, aby vše dorazilo v pořádku",
    ratesHeading: "Ceny dopravy a hranice pro dopravu zdarma",
    standardLabel: "Standardně:",
    freeFromLabel: "ZDARMA od",
    estLabel: "Cca",
    autoCalcNote:
      "Cenu dopravy spočítáme automaticky v pokladně podle země doručení.",
    processingHeading: "Vyřízení a doručení",
    processingP1:
      "Objednávky přijaté do konce dne balíme a odesíláme další pracovní den. Jakmile zásilka opustí náš sklad, přijde ti e-mailem odkaz pro sledování.",
    processingP2:
      "Doba doručení závisí na cílové zemi a najdeš ji výše. Olivový olej se do Spojeného království dováží bez cla a DPH, takže při doručení nic nedoplácíš.",
    returnsHeading: "Vrácení a poškození",
    returnsP1:
      "Olivový olej je potravina, takže se na něj nevztahuje standardní unijní 14denní lhůta pro odstoupení od smlouvy.",
    returnsP2:
      "Olivový olej zpět nebereme. Každá lahev čeká na odeslání v temném skladu s řízenou teplotou. Jakmile ho opustí, nemůže se na sklad vrátit.",
    damagedStrong: "Poškozeno při přepravě?",
    damagedPre: " Pokud objednávka dorazí poškozená nebo vadná, napiš nám do 14 dnů na adresu ",
    damagedPost: " a přilož fotku poškození. Zařídíme výměnu nebo vrácení celé částky, bez komplikací.",
    contactHeading: "Otázky k objednávce?",
    contactSub: "Rádi pomůžeme. Napiš nám kdykoli.",
    countriesHeading: "Všechny země, kam posíláme",
    countriesSub: "Ceny a doby doručení pro každou zemi, od A do Z.",
    colCountry: "Země", colRate: "Doprava", colFree: "Zdarma od", colDelivery: "Doručení",
    faqHeading: "Otázky k dopravě",
    // Delivery tokens ({standard}, {free}, {delivery}, {total}…) are filled from src/lib/shippingData.ts at render time.
    faq: [
      { q: "Posíláte do Česka?", a: "Ano. Doprava do Česka stojí {standard} a od {free} je zdarma. Doručení trvá {delivery}. Posíláme také do všech 27 zemí EU, do Spojeného království, Norska, Švýcarska a Lichtenštejnska." },
      { q: "Kolik stojí doprava?", a: "Do Česka {standard}, od {free} zdarma. Cenu dopravy spočítáme automaticky v pokladně podle země doručení." },
      { q: "Jak dlouho trvá doručení?", a: "Do Česka {delivery}. Objednávky odesíláme další pracovní den a odkaz pro sledování ti přijde e-mailem." },
      { q: "Platí se clo nebo DPH při dovozu?", a: "V rámci EU ne. Cena v pokladně je konečná." },
    ],
    // Genitive plural: reads after "od" ("ZDARMA od 2 lahví", "zdarma od {free}").
    freeFromBottles: "{n} lahví",
    tierNames: { tier1: "Zóna 1", tier2: "Zóna 2", tier3: "Zóna 3", tier4: "Zóna 4", tier5: "Zóna 5", tier6: "Zóna 6", tier7: "Zóna 7" },
    daysRange: "{min}–{max} pracovních dnů",
    daysText: "{min} až {max} pracovních dnů",
    // Czech has no articles, so prose uses the plain country names.
    proseNames: {},
    countries: {
      Belgium: "Belgie", Germany: "Německo", Luxembourg: "Lucembursko", Netherlands: "Nizozemsko",
      Austria: "Rakousko", Bulgaria: "Bulharsko", Croatia: "Chorvatsko", Czechia: "Česko", Denmark: "Dánsko",
      France: "Francie", Hungary: "Maďarsko", Liechtenstein: "Lichtenštejnsko", Malta: "Malta", Poland: "Polsko",
      Slovakia: "Slovensko", Slovenia: "Slovinsko", Estonia: "Estonsko", Ireland: "Irsko", Italy: "Itálie",
      Latvia: "Lotyšsko", Lithuania: "Litva", Spain: "Španělsko", Sweden: "Švédsko", Finland: "Finsko",
      Greece: "Řecko", Portugal: "Portugalsko", Romania: "Rumunsko", Cyprus: "Kypr", Norway: "Norsko", Switzerland: "Švýcarsko", UnitedKingdom: "Spojené království",
    },
  },

  productMeta: {
    coratina: {
      title: "Coratina | Jednoodrůdový olivový olej z rané sklizně s vysokým obsahem polyfenolů",
      description: "Extra panenský olivový olej Coratina s 1 094 mg/kg polyfenolů (metoda IOC 2), naše nejvyšší hodnota. Certifikované bio, jednoodrůdový, z rané sklizně, lisovaný za studena. 500 ml.",
      productName: "ATTIMO Coratina extra panenský olivový olej 500 ml",
    },
    nocellara: {
      title: "Nocellara | Jednoodrůdový olivový olej z rané sklizně s vysokým obsahem polyfenolů",
      description: "Extra panenský olivový olej Nocellara ze Sicílie. Jednoodrůdový, z rané sklizně, lisovaný za studena. 400 mg/kg polyfenolů, ověřeno v laboratoři. 500 ml.",
      productName: "ATTIMO Nocellara extra panenský olivový olej 500 ml",
    },
    picual: {
      title: "Picual | Jednoodrůdový olivový olej z rané sklizně s vysokým obsahem polyfenolů",
      description: "Extra panenský olivový olej Picual z Andalusie. Jednoodrůdový, z rané sklizně, lisovaný za studena. 389 mg/kg polyfenolů (metoda IOC 1), ověřeno v laboratoři. 500 ml.",
      productName: "ATTIMO Picual extra panenský olivový olej 500 ml",
    },
    peranzana: {
      title: "Peranzana | Jednoodrůdový olivový olej z rané sklizně s vysokým obsahem polyfenolů",
      description: "Extra panenský olivový olej Peranzana z Apulie, sklizeň 2026/27: 598 mg/kg polyfenolů podle metody IOC 2. Certifikované bio, jednoodrůdový, z rané sklizně, lisovaný za studena. Jemný a ovocný. 500 ml.",
      productName: "ATTIMO Peranzana extra panenský olivový olej 500 ml",
    },
  },

  originRegionFallback: {
    heading: "Z háje do lahve",
    body: "ATTIMO Nocellara pochází přímo z malé farmy v údolí Belice na západním pobřeží Sicílie, kde se olivový olej vyrábí už od doby před Římany.\n\nVápenitá půda a suchá léta tu olivovníky vystavují stresu, takže plody zůstávají malé a mají koncentrovanou chuť. Díky moři jsou noci chladné, což zpomaluje hromadění agresivnějších fenolických látek. Z rané sklizně tak vzniká olej s vysokým obsahem polyfenolů, ale jemného charakteru: měkčí a kulatější než cokoli z vnitrozemí.",
  },
};
