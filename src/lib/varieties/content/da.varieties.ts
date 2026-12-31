// Per-variety Danish text for the olive variety atlas, translated from
// en.varieties.ts. `source` keys are those of SOURCES in ../data.ts. ATTIMO lab
// values in prose change every harvest: see ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Coratina-olivenolie: polyfenoler, smag og oprindelse",
    description: "Coratina, Puglias oliven: smagen, polyfenolintervallet fra offentliggjorte studier og alle Coratina-olier i Polyfenolindekset med deres laboratorietal.",
    h1: "Coratina, den bitre og peberagtige oliven fra Puglia",
    lead: "Coratina er en olivensort fra Murgia-plateauet i Puglia i Syditalien. Olien er blandt de bitreste og mest peberagtige af alle sorter, fordi den indeholder flere polyfenoler end de fleste: i Italiens nationale database over enkeltsortsolier har Coratina det højeste gennemsnit af de italienske sorter i dette atlas.",
    region: "Murgia-plateauet, Puglia",
    flavour: "Bitter og peberagtig, med grøn tomat, artiskok og nyslået græs",
    notes: ["Grøn tomat", "Artiskok", "Nyslået græs"],
    facts: [
      { label: "Dyrket areal", text: "Omkring 70.000 ha i Puglia, det meste i provinsen Bari", source: "ioc-coratina" },
      { label: "Modning", text: "Sen, spredt over flere uger", source: "ioc-coratina" },
      { label: "Olieudbytte", text: "20–23 % af frugtens vægt, afhængigt af høsttidspunktet", source: "ioc-coratina" },
      { label: "Træ", text: "Svag til middel vækstkraft, lav selvfertilitet", source: "ioc-coratina" },
      { label: "Skadedyr og klima", text: "Tåler kulde; meget modtagelig for olivenfluen", source: "ioc-coratina" },
      { label: "Også kaldt", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Coratina smager bittert og peberagtigt på grund af sine polyfenoler",
        blocks: [
          { p: "Coratina har navn efter Corato, en by på Murgia-plateauet nordvest for Bari. Olien smager af grøn tomat, artiskok og nyslået græs, med en kraftig bitterhed og et peberagtigt stik bagest i halsen." },
          { p: "Begge fornemmelser kommer fra polyfenoler. Oleocanthal giver sviet i halsen. Oleacein og beslægtede forbindelser giver bitterheden." },
          { p: "Dyrket side om side i én spansk plantage over tre sæsoner dannede Coratina flere polyfenoler end [Koroneiki](/dk/olivensorter/koroneiki), [Chétoui](/dk/olivensorter/chetoui), [Frantoio](/dk/olivensorter/frantoio), [Arbequina](/dk/olivensorter/arbequina) og [Picual](/dk/olivensorter/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Brug Coratina rå, til mad, der kan bære bitterheden",
        blocks: [
          { ul: [
            { k: "Dryp over", t: "grillede grøntsager, bruschetta, bønne- og linsesupper, en bøf." },
            { k: "Madlavning", t: "du kan lave mad med den. Varme nedbryder en del af polyfenolerne, så den rå olie bevarer mest." },
            { k: "Friskhed", t: "bitterheden og peberet topper i de første måneder efter høsten i oktober. De bliver blødere, efterhånden som olien ældes." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina er en Coratina fra tidlig høst i Puglia",
        blocks: [
          { p: "[ATTIMO Coratina](/dk/product/coratina) plukkes grøn i oktober og presses inden for få timer. Høsten 2026/27 målte 1.094 mg/kg samlede polyfenoler med IOC-metode 2 ([laboratorierapport](/dk/certifikater/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Peranzana-olivenolie: polyfenoler, smag og oprindelse",
    description: "Peranzana, oliven fra det nordlige Puglia: smagen, oprindelsen og Peranzana-olierne i Polyfenolindekset med deres laboratorietal.",
    h1: "Peranzana, den lette og frugtige oliven fra det nordlige Puglia",
    lead: "Peranzana er en olivensort fra Tavoliere-sletten omkring San Severo og Foggia i det nordlige Puglia. Den giver en let, frugtig olie med noter af hvid frugt og ristede mandler.",
    region: "Tavoliere-sletten, det nordlige Puglia",
    flavour: "Let og frugtig: hvid frugt, sprød salat og ristede mandler, med en blød, peberagtig afslutning",
    notes: ["Hvid frugt", "Sprød salat", "Ristede mandler"],
    facts: [
      { label: "Dyrket areal", text: "5.000–6.000 ha i Puglia, mest i den nordvestlige del af provinsen Foggia", source: "ioc-peranzana" },
      { label: "Også kaldt", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "Andre steder", text: "På Sardinien vokser den samme genotype som Bosana, øens vigtigste sort", source: "ioc-peranzana" },
      { label: "Olieudbytte", text: "Omkring 15 % af frugtens vægt", source: "ioc-peranzana" },
      { label: "Træ", text: "Middel vækstkraft, sent i gang med at bære frugt, næsten ikke selvfertil", source: "ioc-peranzana" },
      { label: "Spiseoliven", text: "Konserveres også som spiseoliven, solgt som Peranzana Alta Daunia", source: "speranza2022" },
    ],
    sections: [
      {
        h2: "Peranzana kaldes også Provenzale efter sin oprindelse i Provence",
        blocks: [
          { p: "Peranzana vokser omkring San Severo i det nordlige Puglia, hvor den også kaldes Provenzale efter sin oprindelse i det franske Provence. Den dyrkes både som olieoliven og som spiseoliven." },
          { p: "Tavoliere-sletten ligger mellem Gargano-halvøen mod øst og Daunia-bjergene mod vest. Somrene er lange, varme og tørre." },
        ],
      },
      {
        h2: "Brug Peranzana hver dag, rå eller tilberedt",
        blocks: [
          { ul: [
            { k: "Rå", t: "salater, rå fisk som crudo og tatar, frisk pasta." },
            { k: "Tilberedt", t: "marinerede grøntsager, ovnstegt kylling, fisk fra ovnen." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana kommer fra en lille familielund i det nordlige Puglia",
        blocks: [
          { p: "[ATTIMO Peranzana](/dk/product/peranzana) plukkes grøn i begyndelsen af oktober og presses inden for få timer. Høsten 2026/27 målte 598 mg/kg samlede polyfenoler med IOC-metode 2 ([laboratorierapport](/dk/certifikater/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Frantoio-olivenolie: polyfenoler, smag og oprindelse",
    description: "Frantoio, Toscanas klassiske oliven: smagen, polyfenolintervallet fra offentliggjorte studier og hvor den dyrkes i dag.",
    h1: "Frantoio, Toscanas klassiske oliven",
    lead: "Frantoio er Toscanas vigtigste olieoliven. Avlere har siden plantet den overalt, hvor der dyrkes oliven. Olien er urteagtig og afbalanceret, med nyslået græs, grønt æble og en let peberagtig afslutning.",
    region: "Toscana",
    flavour: "Urteagtig og afbalanceret, med nyslået græs, grønt æble og en let peberagtig afslutning",
    notes: ["Nyslået græs", "Grønt æble", "Let peber"],
    facts: [
      { label: "Dyrkes i", text: "Toscana, Umbrien, Ligurien og Puglia under lokale navne som Correggiolo; også i olivenregioner verden over", source: "ioc-frantoio" },
      { label: "Modning", text: "Middel til sen, spredt over flere uger", source: "ioc-frantoio" },
      { label: "Olieudbytte", text: "Omkring 18 % af frugtens vægt", source: "ioc-frantoio" },
      { label: "Træ", text: "Stærk vækstkraft, store og regelmæssige høster, høj selvfertilitet", source: "ioc-frantoio" },
      { label: "Skadedyr og klima", text: "Modtagelig for påfugleøjesyge, olivenknude og olivenfluen; middel modtagelighed for kulde", source: "ioc-frantoio" },
    ],
    sections: [
      {
        h2: "Frantoio giver en afbalanceret olie, der passer til det meste mad",
        blocks: [
          { p: "Frantoio-olie er urteagtig og let frugtig, med en bitterhed og en peberagtig afslutning, der holder sig i balance. Den egner sig både rå og til madlavning: salater, grillet fisk, grøntsager, supper og brød." },
        ],
      },
      {
        h2: "Klassisk toscansk olie blander Frantoio med Leccino og Moraiolo",
        blocks: [
          { p: "Toscanske lunde blander ofte tre sorter, der plukkes og presses sammen. Hver bidrager med noget til blandingen:" },
          { ul: [
            { k: "Frantoio", t: "den urteagtige, afbalancerede kerne." },
            { k: "[Leccino](/dk/olivensorter/leccino)", t: "en mildere, blødere olie." },
            { k: "[Moraiolo](/dk/olivensorter/moraiolo)", t: "bitterhed og peber." },
          ] },
          { p: "Som enkeltsort viser Frantoio sin egen græsagtige profil med grønt æble, uden den blødhed, Leccino giver." },
        ],
      },
    ],
  },

  leccino: {
    title: "Leccino-olivenolie: polyfenoler, smag og oprindelse",
    description: "Leccino, Toscanas milde oliven: smagen, polyfenolintervallet fra offentliggjorte studier og hvorfor avlere planter den verden over.",
    h1: "Leccino, Toscanas milde og tilpasningsdygtige oliven",
    lead: "Leccino er en olivensort fra Toscana, der giver en mild, blød olie med frisk mandel og let frugtighed. Avlere planter den langt uden for Toscana, fordi træet giver stor høst hvert år. Den er også resistent over for Xylella, bakterien bag olivendøden i det sydlige Puglia.",
    region: "Toscana",
    flavour: "Mild og blød, med frisk mandel, let frugt og en diskret sødme",
    notes: ["Frisk mandel", "Let frugt", "Diskret sødme"],
    facts: [
      { label: "Dyrkes i", text: "Toscana og store dele af Mellemitalien; plantet i nyere tid i Umbrien, Puglia og nyere olivenlande", source: "ioc-leccino" },
      { label: "Modning", text: "Tidlig", source: "ioc-leccino" },
      { label: "Olieudbytte", text: "Omkring 18 % af frugtens vægt", source: "ioc-leccino" },
      { label: "Træ", text: "Stærk vækstkraft, store og regelmæssige høster; selvsteril, så den har brug for en anden sort i nærheden til bestøvning", source: "ioc-leccino" },
      { label: "Skadedyr og klima", text: "Moderat tolerant over for kulde og verticillium-visnesyge; moderat modtagelig for olivenfluen", source: "ioc-leccino" },
      { label: "Xylella", text: "Resistent over for Xylella fastidiosa, bakterien bag olivendøden i det sydlige Puglia", source: "surano2023" },
    ],
    sections: [
      {
        h2: "Leccino-olie er mild: blid bitterhed, afdæmpet peber",
        blocks: [
          { p: "Leccino giver en blød olie med frisk mandel og let frugt. Bitterheden er blid og peberet afdæmpet, så olien støtter en ret uden at tage over." },
          { ul: [
            { k: "Godt til", t: "fisk, dampede grøntsager, lette saucer, bagning." },
            { k: "Polyfenoler", t: "lavere end Frantoio eller Coratina, medmindre olivenerne plukkes tidligt." },
          ] },
        ],
      },
      {
        h2: "Leccino gør den klassiske toscanske blanding blødere",
        blocks: [
          { p: "I Toscana presses Leccino som regel sammen med [Frantoio](/dk/olivensorter/frantoio) og [Moraiolo](/dk/olivensorter/moraiolo). Den bidrager med blandingens milde, runde side." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Moraiolo-olivenolie: polyfenoler, smag og oprindelse",
    description: "Moraiolo, oliven fra Toscana og Umbrien: den bitre, peberagtige smag, polyfenolintervallet fra offentliggjorte studier og dens plads i regionens olier.",
    h1: "Moraiolo, den bitre og peberagtige oliven fra Toscana og Umbrien",
    lead: "Moraiolo er en olivensort fra bakkerne i Toscana og Umbrien. Olien er kraftigt peberagtig og bitter, med frisk artiskok og grønne blade.",
    region: "Umbrien og de toscanske bakker",
    flavour: "Peberagtig og bitter, med frisk artiskok, grønne blade og en lang, bitter afslutning",
    notes: ["Frisk artiskok", "Grønne blade", "Lang bitterhed"],
    facts: [
      { label: "Oprindelse", text: "Toscana", source: "muzzalupo2012" },
      { label: "Træ", text: "Middel vækstkraft, dyrket til olie", source: "muzzalupo2012" },
      { label: "Også kaldt", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Moraiolo giver bitterheden og peberet i mellemitalienske olier",
        blocks: [
          { p: "I Mellemitalien vokser Moraiolo sammen med [Frantoio](/dk/olivensorter/frantoio) og [Leccino](/dk/olivensorter/leccino). Hvor Leccino er mild og Frantoio afbalanceret, er Moraiolo den bitre, peberagtige. Den giver mange umbriske og toscanske olier deres intensitet." },
          { p: "I en plantage i Marche, hvor 11 sorter voksede og blev presset under samme forhold, indeholdt Moraiolo-olien mest oleocanthal, forbindelsen bag det peberagtige stik i halsen ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "Som enkeltsort er Moraiolo en intens olie til at dryppe over",
        blocks: [
          { ul: [
            { k: "Dryp over", t: "bønnesupper, grillet kød, bruschetta, bitre grøntsager." },
            { k: "Friskhed", t: "som alle intense olier er den kraftigst i månederne efter efterårets høst." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Nocellara del Belice-olivenolie: polyfenoler, smag og oprindelse",
    description: "Nocellara del Belice, oliven fra det vestlige Sicilien: smagen, polyfenoltallene og dens dobbeltliv som spiseoliven.",
    h1: "Nocellara del Belice, den frugtige oliven fra det vestlige Sicilien",
    lead: "Nocellara del Belice er en olivensort fra Belice-dalen på det vestlige Sicilien. Olien er frugtig og rund, med grøn mandel, friske urter og moden tomat.",
    region: "Belice-dalen, det vestlige Sicilien",
    flavour: "Frugtig og rund, med grøn mandel, friske urter og moden tomat",
    notes: ["Grøn mandel", "Friske urter", "Moden tomat"],
    facts: [
      { label: "Dyrkes i", text: "Hovedsagelig Belice-dalen på det vestlige Sicilien", source: "ioc-nocellara" },
      { label: "Modning", text: "Sen", source: "ioc-nocellara" },
      { label: "Olieudbytte", text: "18–19 % af frugtens vægt", source: "ioc-nocellara" },
      { label: "Træ", text: "Middel vækstkraft, selvsteril", source: "ioc-nocellara" },
      { label: "Skadedyr og klima", text: "Modtagelig for tørke; meget modtagelig for olivenfluen, påfugleøjesyge og olivenknude", source: "ioc-nocellara" },
      { label: "Spiseoliven", text: "Fast, sprødt frugtkød, velegnet til grønne spiseoliven", source: "ioc-nocellara" },
    ],
    sections: [
      {
        h2: "Nocellara er både olieoliven og en af Siciliens bedst kendte spiseoliven",
        blocks: [
          { p: "De store, klargrønne oliven, der sælges i delikatesseforretninger som sicilianske oliven, er ofte Nocellara del Belice. Olien har samme karakter: generøs og frugtig, med nok bitterhed til at vise, at det er en seriøs olie." },
        ],
      },
      {
        h2: "Brug Nocellara, hvor olien skal passe til maden",
        blocks: [
          { ul: [
            { k: "Rå", t: "fisk, salater, frisk pasta, mozzarella." },
            { k: "Tilberedt", t: "ovnbagte grøntsager, fisk, tomatsaucer." },
          ] },
        ],
      },
      {
        h2: "ATTIMO solgte en Nocellara del Belice fra høsten 2025/26",
        blocks: [
          { p: "ATTIMO Nocellara 2025/26 målte 400 mg/kg samlede polyfenoler med IOC-metode 1. Laboratoriets egen metode målte 137 mg/kg oleocanthal og 209 mg/kg oleacein ([laboratorierapport](/dk/certifikater/nocellara-2526-hplc-2025-11)). Den er udsolgt og kommer ikke tilbage." },
        ],
      },
    ],
  },

  picholine: {
    title: "Picholine-olivenolie: polyfenoler, smag og oprindelse",
    description: "Picholine, oliven fra Nîmes og Sydfrankrig: smagen, oleocanthal-tallene fra offentliggjorte studier og Picholine-olierne i Polyfenolindekset.",
    h1: "Picholine, den friske og græsagtige oliven fra Sydfrankrig",
    lead: "Picholine er en olivensort fra Gard omkring Nîmes i Languedoc. Den er hovedsorten i den beskyttede olie fra Nîmes. Olien er frisk og græsagtig, med grønt æble, artiskok og en ren, peberagtig afslutning.",
    region: "Gard, Languedoc og Provence",
    flavour: "Frisk og græsagtig, med grønt æble, artiskok og en ren, peberagtig afslutning",
    notes: ["Græs", "Grønt æble", "Artiskok"],
    facts: [
      { label: "Hjemegn", text: "Gard omkring Nîmes, hvor den først hed Collias", source: "culture2020" },
      { label: "Navn", text: "Muligvis efter brødrene Picholini, der udviklede en konserveringsmetode nær Collias i 1700-tallet", source: "culture2020" },
      { label: "Beskyttet olie", text: "Huile d'olive de Nîmes AOP skal indeholde mindst 70 % Picholine", source: "culture2020" },
      { label: "Modning", text: "December til januar i Gard", source: "grab2013" },
      { label: "Også kaldt", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "Picholine er både spiseoliven og olieoliven",
        blocks: [
          { p: "De slanke, grønne oliven, der serveres til aperitif i Frankrig, er som regel Picholine. Presset til olie giver den samme frugt en frisk, urteagtig olie med afmålt bitterhed og peber." },
          { p: "Intet studie, vi har fundet, giver et interval for samlede polyfenoler i fransk Picholine. Et toårigt studie af Picholine du Languedoc dyrket i Marokko målte 70–156 mg/kg oleocanthal og 82–139 mg/kg oleacein ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
        ],
      },
      {
        h2: "Picholine passer til det sydfranske køkken",
        blocks: [
          { ul: [
            { k: "Rå", t: "salade niçoise, frisk gedeost, grillet fisk." },
            { k: "Tilberedt", t: "ratatouille, grøntsager, fisk." },
          ] },
          { p: "Picholine marocaine, Marokkos vigtigste oliven, er trods navnet en anden sort." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Koroneiki-olivenolie: polyfenoler, smag og oprindelse",
    description: "Koroneiki, Grækenlands vigtigste oliven: smagen, polyfenolerne i 2.649 græske olier og alle Koroneiki-olier i Polyfenolindekset med deres laboratorietal.",
    h1: "Koroneiki, den lille oliven bag det meste græske olivenolie",
    lead: "Koroneiki er Grækenlands vigtigste olivensort, dyrket over hele Peloponnes og Kreta på halvdelen eller mere af landets olivenareal. Den lille frugt giver en intens olie: frugtig, bitter og peberagtig, med grønne urter.",
    region: "Messinien (Peloponnes) og Kreta",
    flavour: "Intenst frugtig, bitter og peberagtig, med grønne urter og nogle gange et strejf af tropisk frugt",
    notes: ["Grønne urter", "Tropisk frugt", "Peber"],
    facts: [
      { label: "Dyrket areal", text: "50–60 % af Grækenlands olivenareal, mest på Kreta og Peloponnes", source: "ioc-koroneiki" },
      { label: "Andel af græsk olie", text: "Omkring 70 % af græsk olivenolie ifølge et skøn i det største studie af græske olier", source: "diamantakos2021" },
      { label: "Modning", text: "Tidlig til middel", source: "ioc-koroneiki" },
      { label: "Træ", text: "Middel vækstkraft, små frugter, store og regelmæssige høster; plantes også i hækplantager", source: "ioc-koroneiki" },
      { label: "Skadedyr og klima", text: "Tåler tørke; følsom over for kulde; resistent over for påfugleøjesyge; meget modtagelig for olivenknude", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "Koroneiki afbalancerer sin bitterhed med frugt",
        blocks: [
          { p: "Koroneiki-oliven er små. Olien er bitter og peberagtig, med en underliggende frugtighed, der giver den rundhed: grønne urter og i nogle høster et strejf af tropisk frugt." },
          { p: "Dyrket side om side med 43 andre sorter i én spansk plantage dannede Koroneiki mere oleocanthal og oleacein, de to bedst undersøgte polyfenoler i olivenolie, end Coratina, Frantoio eller Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Koroneiki-olier spænder fra næsten ingen polyfenoler til over 2.600 mg/kg",
        blocks: [
          { p: "I 2.649 græske Koroneiki-olier målt med NMR var gennemsnittet 434 mg/kg, og enkelte olier lå fra tæt på nul til 2.637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Høsttidspunktet forklarer meget af den spredning, fordi polyfenolerne falder, efterhånden som olivenerne modner." },
          { ul: [
            { k: "Dryp over", t: "græsk salat, grillet fisk, lam, bønner." },
            { k: "Se efter", t: "en høstdato og en laboratorierapport med polyfenolerne." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Manaki-olivenolie: polyfenoler, smag og oprindelse",
    description: "Manaki, oliven fra Korinthia, Argolis og Arkadien: den delikate, blomstrede olie og polyfenolerne i 261 græske olier.",
    h1: "Manaki, den delikate og blomstrede oliven fra Peloponnes",
    lead: "Manaki er en olivensort fra Peloponnes i Grækenland, dyrket hovedsagelig i Korinthia, Argolis og Arkadien. Olien er delikat og blomstret, med kamille, friske urter og mandel.",
    region: "Korinthia, Argolis og Arkadien, Peloponnes",
    flavour: "Delikat og blomstret, med kamille, friske urter, mandel og blød frugt",
    notes: ["Kamille", "Friske urter", "Mandel"],
    facts: [
      { label: "Dyrkes i", text: "Peloponnes, hovedsagelig Korinthia, Argolis og Arkadien", source: "revelou2021" },
      { label: "Polyfenoler", text: "Det laveste gennemsnit af 13 græske sorter i et studie af næsten 5.000 græske olier", source: "diamantakos2021" },
    ],
    sections: [
      {
        h2: "Manaki smager af blomster, hvilket er sjældent i olivenolie",
        blocks: [
          { p: "De fleste olivenolier beskrives ud fra bitterhed, peber og frugt. Manaki dufter og smager af kamille og engurter, med en blød afslutning af mandel." },
          { ul: [
            { k: "Godt til", t: "fisk, frisk ost, lette salater." },
          ] },
        ],
      },
      {
        h2: "Manaki har færrest polyfenoler af de græske sorter",
        blocks: [
          { p: "I det største studie af græske olivenolier havde 261 Manaki-olier et gennemsnit på 260 mg/kg polyfenoler målt med NMR, det laveste af 13 græske sorter ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Det passer med den milde smag: polyfenoler er det, der gør olivenolie bitter og peberagtig." },
          { p: "[Koroneiki](/dk/olivensorter/koroneiki) dominerer de græske plantninger, så enkeltsorts Manaki er svær at finde uden for Grækenland." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Kalamon-olivenolie (Kalamata): polyfenoler, smag og oprindelse",
    description: "Kalamon, Kalamata-oliven: den græske sort med mest oleocanthal, polyfenolerne fra offentliggjorte studier og alle Kalamon-olier i Polyfenolindekset.",
    h1: "Kalamon, Kalamata-oliven, med mest oleocanthal af alle græske sorter",
    lead: "Kalamon er sorten bag den mørke, mandelformede Kalamata-oliven fra Peloponnes i Grækenland. Den dyrkes mest som spiseoliven, men giver også en olie, der er rigere på oleocanthal end nogen anden græsk sort.",
    region: "Messinien og Lakonien, Peloponnes",
    flavour: "Fyldig og frugtig, med moden frugt, tomat og en kraftig, peberagtig afslutning",
    notes: ["Moden frugt", "Tomat", "Kraftig peber"],
    facts: [
      { label: "Dyrkes i", text: "Messinien, Lakonien, Arkadien, Ilia, Aitolien-Akarnanien og Fthiotida", source: "ioc-kalamon" },
      { label: "Spiseoliven", text: "Omkring 24 % af Grækenlands areal med spiseoliven, dyrket hovedsagelig til sorte oliven på græsk vis", source: "ioc-kalamon" },
      { label: "Modning", text: "Sen", source: "ioc-kalamon" },
      { label: "Træ", text: "Stærk vækstkraft, store frugter, middel olieudbytte", source: "ioc-kalamon" },
      { label: "Skadedyr og klima", text: "Resistent over for saltholdighed; moderat resistent over for kulde; følsom over for ekstrem varme", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "Kalamon-olie indeholder mere oleocanthal end nogen anden græsk sort",
        blocks: [
          { p: "Oleocanthal er polyfenolen bag det peberagtige stik i halsen. I 59 græske Kalamon-olier var gennemsnittet 483 mg/kg målt med NMR, det højeste af 13 græske sorter ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Den højeste enkelte græske olie i studiet, med 4.003 mg/kg samlede polyfenoler, var en Kalamon." },
          { p: "Dyrket i én spansk plantage ved siden af 43 andre sorter dannede Kalamon igen mest oleocanthal af alle 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Enkeltsorts Kalamon-olie er sjælden, fordi det meste af frugten konserveres",
        blocks: [
          { p: "Kalamon dyrkes primært til sorte spiseoliven, der sælges som Kalamata-oliven. Kalamon-olie er undtagelsen, og derfor sælger få producenter den." },
          { ul: [
            { k: "Dryp over", t: "grillet kød og fisk, tomater, bønner, brød." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Picual-olivenolie: polyfenoler, smag og oprindelse",
    description: "Picual, oliven fra Jaén og Spaniens vigtigste sort: smagen, polyfenolerne fra offentliggjorte studier og alle Picual-olier i Polyfenolindekset med deres laboratorietal.",
    h1: "Picual, Spaniens vigtigste oliven, intens når den plukkes tidligt",
    lead: "Picual er Spaniens vigtigste olivensort, dyrket på over 850.000 hektar i Andalusien og i næsten alle lunde i Jaén. Plukket tidligt giver den en intens olie med grøn figen, tomatblad og en bitter afslutning.",
    region: "Jaén, Andalusien",
    flavour: "Intens og let træagtig, med grøn figen, tomatblad og en bitter, let peberagtig afslutning",
    notes: ["Grøn figen", "Tomatblad", "Træ"],
    facts: [
      { label: "Dyrket areal", text: "Over 850.000 ha i Andalusien: 97 % af olivenarealet i Jaén, omkring 40 % i Córdoba og Granada", source: "ioc-picual" },
      { label: "På verdensplan", text: "Verdens mest plantede olivensort, omkring en femtedel af alle olivenlunde", source: "olivaterm" },
      { label: "Modning", text: "Tidlig; frugten slipper let træet, hvilket passer til maskinhøst", source: "ioc-picual" },
      { label: "Træ", text: "Middel vækstkraft, bærer tidligt, store og regelmæssige høster", source: "ioc-picual" },
      { label: "Skadedyr og klima", text: "Tåler kulde, saltholdighed og våd jord; meget modtagelig for påfugleøjesyge og verticillium-visnesyge", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "Picual er kendt som madlavningsolie, fordi det meste plukkes sent",
        blocks: [
          { p: "Den Picual, de fleste kender, plukkes moden, når frugten giver mest olie. Picual fra sen høst er mild og har færre polyfenoler. Den er god til madlavning." },
          { p: "Plukket grøn giver samme sort en intens olie. Bitterheden bliver dybere; smagen bliver fyldig og let træagtig." },
        ],
      },
      {
        h2: "Picual er mere bitter end peberagtig",
        blocks: [
          { p: "De fleste af Picuals polyfenoler er bitre forbindelser beslægtet med oleuropein. Oleocanthal, forbindelsen bag det peberagtige stik, er lav: i én spansk plantage med 44 sorter var Picual blandt dem med mindst ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "ATTIMO Picual er en Picual fra tidlig høst i Jaén",
        blocks: [
          { p: "[ATTIMO Picual](/dk/product/picual) kommer fra en lille familielund i Jaén og plukkes tidligt for at bevare intensiteten. Høsten 2026/27 målte 389 mg/kg samlede polyfenoler med IOC-metode 1 ([laboratorierapport](/dk/certifikater/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Arbequina-olivenolie: polyfenoler, smag og oprindelse",
    description: "Arbequina, Cataloniens oliven: den milde, smøragtige olie, polyfenolerne fra offentliggjorte studier og hvorfor hækplantager planter den.",
    h1: "Arbequina, Cataloniens milde oliven, plantet i hækplantager verden over",
    lead: "Arbequina er en olivensort fra Arbeca i Catalonien. Olien er mild og smøragtig, med grøn banan, æble og frisk mandel. Den har næsten ingen bitterhed.",
    region: "Arbeca, Catalonien",
    flavour: "Mild og smøragtig, med grøn banan, æble og frisk mandel",
    notes: ["Grøn banan", "Æble", "Frisk mandel"],
    facts: [
      { label: "Dyrket areal", text: "Cataloniens vigtigste sort; grundlaget for de beskyttede olier Les Garrigues og Siurana", source: "ioc-arbequina" },
      { label: "Træ", text: "Lav vækstkraft, bærer tidligt, store og regelmæssige høster", source: "ioc-arbequina" },
      { label: "Hækplantager", text: "Hovedsorten i superintensive hækplantager, der høstes med maskine", source: "diez2016" },
      { label: "Olie", text: "Højt olieudbytte; olien holder sig dårligere end de fleste", source: "ioc-arbequina" },
      { label: "Skadedyr og klima", text: "Modstår kulde; tåler saltholdighed og påfugleøjesyge; følsom over for olivenfluen og verticillium-visnesyge", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "Arbequina er den olivenolie, der er nemmest at kunne lide",
        blocks: [
          { p: "Arbequina er blød og let sødlig, med næsten ingen bitterhed. Peberet er en svag kildren. Folk, der tror, de ikke kan lide olivenolie, kan ofte lide Arbequina." },
          { p: "Prisen er polyfenolerne. I et studie fra 2023/24 i Extremadura faldt Arbequina-olien fra 323 mg/kg fra grønne oliven til 150 mg/kg fra modne, under Picual fra samme område på alle stadier ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "Små træer gjorde Arbequina til sorten i moderne hækplantager",
        blocks: [
          { p: "Arbequina-træer vokser langsomt og forbliver kompakte, så de kan plantes tæt i rækker, som en maskine høster. Den er hovedsorten i disse superintensive plantager ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Godt til", t: "bagning, let stegning, mayonnaise, retter, hvor olien skal blive i baggrunden." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Hojiblanca-olivenolie: polyfenoler, smag og oprindelse",
    description: "Hojiblanca, oliven fra Córdoba og Málaga: den afbalancerede olie, polyfenolerne fra offentliggjorte studier og dens brug som spiseoliven.",
    h1: "Hojiblanca, Andalusiens alsidige oliven",
    lead: "Hojiblanca er en olivensort fra provinserne Córdoba og Málaga i Andalusien. Målt på dyrket areal er den Spaniens tredjestørste sort. Olien er afbalanceret, med friske urter, grøn mandel og en let sødlig afslutning.",
    region: "Córdoba og Málaga, Andalusien",
    flavour: "Afbalanceret, med friske urter, grøn mandel og en let sødlig afslutning",
    notes: ["Friske urter", "Grøn mandel", "Sødme"],
    facts: [
      { label: "Dyrket areal", text: "Over 265.000 ha: Córdoba 43 %, Málaga 30 %, Sevilla 17 %, Granada 10 %", source: "ioc-hojiblanca" },
      { label: "Navn", text: "Hoja blanca, hvidt blad, efter den lyse underside af bladene", source: "olivaterm" },
      { label: "Modning", text: "Sen; frugten sidder fast på træet, hvilket gør maskinhøst vanskelig", source: "ioc-hojiblanca" },
      { label: "Spiseoliven", text: "Dyrkes til olie og som sort spiseoliven", source: "ioc-hojiblanca" },
      { label: "Skadedyr og klima", text: "Modstår tørke, kalkholdig jord og vinterkulde; modtagelig for påfugleøjesyge, olivenknude og verticillium-visnesyge", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "Hojiblanca klarer de fleste opgaver i køkkenet godt",
        blocks: [
          { p: "Hojiblanca-olie er urteagtig og let frugtig, med et strejf af sødme og en blid, peberagtig afslutning. Den ligger mellem den milde Arbequina og den intense Picual." },
          { ul: [
            { k: "Rå", t: "salater, tomater, brød." },
            { k: "Tilberedt", t: "grøntsager, fisk, kød, bagning." },
          ] },
        ],
      },
      {
        h2: "Hojiblanca har flere polyfenoler end Arbequina",
        blocks: [
          { p: "I olier fra de samme møller nær Estepa over to høster målte Hojiblanca 367–405 mg/kg polyfenoler mod 222–231 mg/kg for Arbequina ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Chétoui-olivenolie: polyfenoler, smag og oprindelse",
    description: "Chétoui, oliven fra det nordlige Tunesien: den intense, bitre olie og polyfenolerne fra offentliggjorte studier.",
    h1: "Chétoui, den bitre oliven fra det nordlige Tunesien",
    lead: "Chétoui er en olivensort fra Manouba i det nordlige Tunesien og landets næstvigtigste oliesort efter Chemlali. Olien er bitter, peberagtig og urteagtig, med grønne urter og vild rucola.",
    region: "Det nordlige Tunesien",
    flavour: "Bitter, peberagtig og urteagtig, med friske grønne urter og vild rucola",
    notes: ["Grønne urter", "Vild rucola", "Peber"],
    facts: [
      { label: "Oprindelse", text: "Manouba, nord for Tunis", source: "ioc-chetoui" },
      { label: "Dyrket areal", text: "Omkring 12 % af Tunesiens olivenareal og 30 % af landets oliventræer; Tunesiens næstvigtigste oliesort", source: "ioc-chetoui" },
      { label: "Modning", text: "Middel", source: "ioc-chetoui" },
      { label: "Klima", text: "Egnet til de kolde vintre i nord; giver dårlig høst i det varme centrum og syd", source: "ioc-chetoui" },
      { label: "Skadedyr", text: "Ekstremt modtagelig for verticillium-visnesyge", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "Chétoui giver en af Middelhavets mest bitre olier",
        blocks: [
          { p: "Bitterhed i olivenolie kommer hovedsagelig fra forbindelser beslægtet med oleuropein. Dyrket i én spansk plantage ved siden af 43 andre sorter dannede Chétoui mest af dem af alle 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "I et tunesisk studie af lokale og importerede sorter havde Chétoui fra Zaghouan flest polyfenoler, 446 mg/kg, foran Koroneiki med 403 mg/kg. Chétoui fra Béja havde 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "Dryp over", t: "grillet kød, couscous, kikærter, bitre grøntsager." },
          ] },
        ],
      },
      {
        h2: "Det meste tunesiske olie sælges i bulk uden sortsnavn",
        blocks: [
          { p: "Tunesien er en af verdens største producenter af olivenolie. Meget af olien forlader landet i bulk for at blive blandet og tappet andre steder. Sorten kommer sjældent med på etiketten, så enkeltsorts Chétoui er usædvanlig i europæiske butikker." },
        ],
      },
    ],
  },

  galega: {
    title: "Galega-olivenolie: smag og oprindelse",
    description: "Galega, Portugals traditionelle oliven: den milde, sødlige olie, hvor den vokser, og hvorfor den bliver sjældnere.",
    h1: "Galega, Portugals traditionelle oliven",
    lead: "Galega er Portugals traditionelle olivensort med omkring 60 % af landets oliventræer. Fem af Portugals seks beskyttede olier nævner den blandt deres sorter. Olien er mild og sødlig, med modent æble og frisk mandel.",
    region: "Det centrale og sydlige Portugal",
    flavour: "Mild og frugtig, med modent æble, frisk mandel og en blid sødme",
    notes: ["Modent æble", "Frisk mandel", "Sødme"],
    facts: [
      { label: "Andel", text: "Omkring 60 % af Portugals oliventræer; knyttet til 5 af landets 6 beskyttede olier", source: "sales2020" },
      { label: "Modning", text: "Tidlig, blandt de tidligste portugisiske sorter", source: "sales2020" },
      { label: "Olieudbytte", text: "Lavt, under 18 % af frugtens vægt", source: "sales2020" },
      { label: "Skadedyr og klima", text: "Modstår tørke; meget følsom over for antraknose, olivenknude og olivenfluen", source: "sales2020" },
      { label: "Spiseoliven", text: "Dyrkes til olie og til spiseoliven", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "Galega giver en blød, sødlig olie",
        blocks: [
          { p: "Galega-olie er blød og frugtig, med en blid bitterhed og et diskret peber. Den hører til det portugisiske køkken: grillet fisk, klipfisk, kartofler, grøntsager." },
          { p: "Ekstra jomfru Galega-olier fra Beira Baixa, plukket før fuld modenhed, indeholdt 352 til 681 mg/kg polyfenoler ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). I olier fra Castelo Branco var fenolerne højest i oliven plukket tidligt og faldt, efterhånden som frugten modnede ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "Nye portugisiske lunde planter andre sorter, så Galega bliver sjældnere",
        blocks: [
          { p: "Galega-træer i traditionelle, uvandede lunde giver 3 til 5 tons oliven pr. hektar. Højintensive lunde med importerede sorter som [Arbequina](/dk/olivensorter/arbequina) giver 8 til 13, så de fleste nye plantninger bruger dem ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },

  bjelica: {
    title: "Istarska Bjelica-olivenolie: polyfenoler, smag og oprindelse",
    description: "Istarska Bjelica, Istriens kuldehårdføre oliven: den bitre, peberagtige olie, polyfenolerne og den beskyttede olie, der kræver den.",
    h1: "Istarska Bjelica, Istriens kuldehårdføre oliven",
    lead: "Istarska Bjelica er hovedsorten i Istrien, halvøen, som Kroatien og Slovenien deler. Den vokser nær den nordlige grænse for olivendyrkning og tåler kulde bedre end de fleste sorter. Olien dufter af friske oliven og slået græs, med en bitter smag og en peberagtig afslutning.",
    region: "Istrien",
    flavour: "Frisk grøn oliven og slået græs, med en bitter smag og en peberagtig afslutning",
    notes: ["Slået græs", "Grøn tomat", "Artiskok"],
    facts: [
      { label: "Oprindelse", text: "Istrien; ifølge traditionen fra Dolina nær Trieste", source: "ioc-bjelica" },
      { label: "Andel", text: "Omkring 70 % af Sloveniens olivenplantninger", source: "govsi" },
      { label: "Modning", text: "Sen; plukkes nu fra midten af oktober", source: "ioc-bjelica" },
      { label: "Klima", text: "Tåler kulde godt", source: "ioc-bjelica" },
      { label: "Skadedyr", text: "Meget følsom over for olivenfluen", source: "ioc-bjelica" },
    ],
    sections: [
      {
        h2: "Olie fra slovensk Istrien skal være mindst 30 % Istarska Bjelica",
        blocks: [
          { p: "Den beskyttede olie fra slovensk Istrien skal indeholde mindst 30 % Istrska belica, som sorten hedder i Slovenien. Reglerne giver begrundelsen: dens olier indeholder langt flere polyfenoler end de andre lokale sorter ([Slovenian Istria PDO, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))." },
          { p: "Plukket samme dag i oktober i Istrien indeholdt dens olie 642 mg/kg polyfenoler. [Leccino](/dk/olivensorter/leccino) fra samme høst indeholdt 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))." },
          { ul: [
            { k: "Dryp over", t: "grillet fisk, bønner, bitre grøntsager, rå grøntsager." },
          ] },
        ],
      },
      {
        h2: "Istarska Bjelica bredte sig over Istrien efter frosten i 1956",
        blocks: [
          { p: "Efter den hårde frost i 1956 bredte Istarska Bjelica sig hurtigt over Istrien, fordi den tåler lave temperaturer godt ([IOC-kataloget](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Klimaforandringerne har siden flyttet høsten fra midten af november til midten af oktober." },
        ],
      },
    ],
  },

  oblica: {
    title: "Oblica-olivenolie: polyfenoler, smag og oprindelse",
    description: "Oblica, Kroatiens vigtigste oliven: den frugtige olie med noter af banan og tomat, polyfenolerne og øerne Brač og Šolta.",
    h1: "Oblica, Kroatiens vigtigste oliven",
    lead: "Oblica er Kroatiens mest plantede olivensort og vokser i 60 til 75 % af landets olivenlunde. Den kommer fra Mellemdalmatien og dens øer. Olien er frugtig, med banan, tomat og grønt æble. Bitterheden er afbalanceret.",
    region: "Mellemdalmatien",
    flavour: "Frugtig, med banan, tomat og grønt æble; afbalanceret bitterhed og peber",
    notes: ["Banan", "Tomat", "Grønt æble"],
    facts: [
      { label: "Andel", text: "60–75 % af Kroatiens olivenlunde", source: "ioc-oblica" },
      { label: "Modning", text: "Tidlig; plukkes fra slutningen af september", source: "pdo-brac" },
      { label: "Frugt", text: "Omkring 5 g, bruges til olie og spiseoliven", source: "zanetic2021" },
      { label: "Bestøvning", text: "Kan ikke bestøve sig selv", source: "vuletin2021" },
      { label: "Klima", text: "Tåler tørke; følsom over for forårskulde", source: "ioc-oblica" },
    ],
    sections: [
      {
        h2: "Oblica-olie dufter af banan, tomat og grønt æble",
        blocks: [
          { p: "I en sammenligning af fire dalmatiske enkeltsortsolier var Oblica den eneste, der duftede af banan, ved siden af tomat og æble. Den var også den mindst snerpende ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))." },
          { p: "Polyfenolerne afhænger af, hvor og hvornår olivenerne plukkes. Over tre høster i Dalmatien lå olierne fra 185 til 760 mg/kg. Lunde inde i landet gav omkring dobbelt så meget som lunde ved kysten, hvor tallet faldt til det halve, efterhånden som frugten modnede ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))." },
        ],
      },
      {
        h2: "Avlere på Šolta poder en anden sort på Oblica-træerne",
        blocks: [
          { p: "Oblica kan ikke sætte frugt med sit eget pollen: i en dalmatisk plantage kom ingen af dens frø fra selvbestøvning ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))." },
          { p: "På øen Šolta poder avlerne en gren af Levantinka på Oblica-træerne. Den podede gren forbedrer træets frugtbarhed og udbytte ([Šolta PDO, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))." },
        ],
      },
    ],
  },

  memecik: {
    title: "Memecik-olivenolie: polyfenoler, smag og oprindelse",
    description: "Memecik, oliven fra Tyrkiets ægæiske kyst: den intense olie, hvorfor polyfenolerne afhænger af høstdatoen, og dens spiseoliven.",
    h1: "Memecik, oliven fra Tyrkiets ægæiske kyst",
    lead: "Memecik er hovedsorten på Tyrkiets sydlige ægæiske kyst omkring Aydın, İzmir og Muğla. Den udgør omkring 19 % af landets oliventræer. Olien fra tidlig høst er intens: grøn mandel, grønt æble og slået græs, med kraftig bitterhed og peber.",
    region: "Aydın og Muğla",
    flavour: "Grøn mandel, grønt æble og slået græs, med udtalt bitterhed og peber",
    notes: ["Grøn mandel", "Grønt æble", "Slået græs"],
    facts: [
      { label: "Oprindelse", text: "Provinsen Muğla", source: "ioc-memecik" },
      { label: "Andel", text: "Omkring 19 % af Tyrkiets oliventræer", source: "ioc-memecik" },
      { label: "Modning", text: "Frugten modner fra midten af november til midten af december", source: "ioc-memecik" },
      { label: "Klima", text: "Meget tørketolerant; egnet til uvandede lunde", source: "ioc-memecik" },
      { label: "Spiseoliven", text: "Beskyttet som Aydın Memecik-oliven, solgt grønne, lyserøde og sorte", source: "pdo-aydin-table" },
    ],
    sections: [
      {
        h2: "Memeciks polyfenoler falder med over 90 % fra oktober til januar",
        blocks: [
          { p: "I en lund nær İzmir indeholdt olie fra grønne Memecik-oliven plukket i midten af oktober 615 mg/kg polyfenoler. Olie fra de samme træer i januar, fra fuldt modne frugter, indeholdt 53 mg/kg. Bitterheden faldt med dem ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))." },
          { p: "De beskyttede olier fra Milas og Aydın laves af Memecik alene eller med mindst 95 % af den ([Milas PDO, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))." },
        ],
      },
      {
        h2: "Memecik er opkaldt efter den lille spids på frugten",
        blocks: [
          { p: "Memecik har navn efter den lille, brystvortelignende spids på frugtens ende, det træk, der adskiller den fra andre sorter ([Aydın Memecik table olive PDO, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))." },
          { p: "Blandt dens andre navne er Aşı Yeli, Tekir og Yağlık. Yağlık betyder olieagtig og bruges også om andre tyrkiske sorter." },
        ],
      },
    ],
  },

  cornicabra: {
    title: "Cornicabra-olivenolie: polyfenoler, smag og oprindelse",
    description: "Cornicabra, oliven fra det centrale Spanien: den mandelduftende, bitre olie og et af de højeste polyfenolniveauer blandt alle sorter.",
    h1: "Cornicabra, oliven fra det centrale Spanien",
    lead: "Cornicabra er hovedsorten i Castilla-La Mancha omkring Toledo og Ciudad Real. Den er Spaniens fjerdemest plantede sort, på 225.799 ha. Olien er frugtig, med mandel og grønne urter. Den slutter på en bitter tone.",
    region: "Toledo og Ciudad Real",
    flavour: "Middel til intens frugt, med mandel og grønne urter og en bitter afslutning",
    notes: ["Mandel", "Grønne urter", "Bitter afslutning"],
    facts: [
      { label: "Oprindelse", text: "Mora i provinsen Toledo", source: "pdo-montes-de-toledo" },
      { label: "Dyrket areal", text: "225.799 ha, 8 % af Spaniens olivenlunde (2024)", source: "esyrce2024" },
      { label: "Modning", text: "Sen", source: "ioc-cornicabra" },
      { label: "Klima", text: "Tåler tørke, frost og mager jord", source: "ioc-cornicabra" },
      { label: "Skadedyr", text: "Ekstremt modtagelig for verticillium-visnesyge", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Cornicabra dannede næstflest polyfenoler af 44 sorter dyrket side om side",
        blocks: [
          { p: "I en plantage i Córdoba, hvor 44 sorter voksede under samme forhold, havde Cornicabra-olien det næsthøjeste indhold af polyfenoler over tre høster ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "I en marokkansk plantage med 13 sorter indeholdt den mest af de polyfenoler, der står bag bitterhed og peber, i begge sæsoner ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
          { ul: [
            { k: "Dryp over", t: "ovnstegt lam, vildt, bælgfrugter, tomatsalater." },
          ] },
        ],
      },
      {
        h2: "Montes de Toledo-olie er ren Cornicabra",
        blocks: [
          { p: "Den beskyttede olie fra Montes de Toledo må kun laves af Cornicabra. I 1977 dækkede sorten 99,6 % af olivenlundene i provinsen Toledo ([Montes de Toledo PDO](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))." },
          { p: "Navnet betyder gedehorn, efter den krumme, hornformede frugt." },
        ],
      },
    ],
  },

  arbosana: {
    title: "Arbosana-olivenolie: polyfenoler, smag og oprindelse",
    description: "Arbosana, den catalanske oliven fra hækplantager: polyfenolerne, hvorfor den plantes ved siden af Arbequina, og dens forældre.",
    h1: "Arbosana, hækplantagernes oliven fra Catalonien",
    lead: "Arbosana er en olivensort fra Penedès i Catalonien. Det er et lille træ, der bærer tidligt og hvert år. Avlere planter den i hækplantager, tætte rækker, der plukkes med maskine, i Spanien, Californien og andre steder.",
    region: "Penedès, Catalonien",
    flavour: "",
    notes: [],
    facts: [
      { label: "Oprindelse", text: "Penedès, Catalonien", source: "ioc-arbosana" },
      { label: "Dyrket areal", text: "16.681 ha i Spanien (2024)", source: "esyrce2024" },
      { label: "Modning", text: "Sen", source: "ioc-arbosana" },
      { label: "Træ", text: "Lille og tæt; bærer meget tidligt, rigeligt og hvert år", source: "ioc-arbosana" },
      { label: "Skadedyr", text: "Meget resistent over for påfugleøjesyge", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Arbosana plantes sammen med Arbequina i hækplantager",
        blocks: [
          { p: "Arbequina og Arbosana er de to traditionelle sorter, der plantes mest i hækplantager ([IOC-kataloget](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). De to hører til modsatte bestøvningsgrupper, så de bestøver hinanden ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))." },
          { p: "[Arbequina](/dk/olivensorter/arbequina) er også Arbosanas mor. Dens far er sandsynligvis Vaneta, en lokal sort fra samme område ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Arbosana-olie har flest polyfenoler, når den plukkes tidligt",
        blocks: [
          { p: "I en californisk hækplantage indeholdt Arbosana-olien op til 420 mg/kg polyfenoler ved de tidligste høster og omkring 110 mg/kg i begyndelsen af december ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))." },
          { p: "I plantagen i Córdoba med 44 sorter, alle plukket ved samme modenhed, endte den som nr. 41 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
    ],
  },

  "picholine-marocaine": {
    title: "Picholine marocaine-olivenolie: polyfenoler, smag og oprindelse",
    description: "Picholine marocaine, oliven i de fleste af Marokkos lunde: olien, spiseolivenerne og hvordan den adskiller sig fra fransk Picholine.",
    h1: "Picholine marocaine, Marokkos oliven",
    lead: "Picholine marocaine er Marokkos vigtigste olivensort og udgør de fleste af landets oliventræer. Den vokser fra bjergene til det tørre syd og giver både olie og spiseoliven. Olien er middel frugtig og afbalanceret, med tomat og kardon.",
    region: "Hele Marokko",
    flavour: "Middel frugtig og afbalanceret, med tomat og kardon og en blød tekstur",
    notes: ["Tomat", "Kardon", "Blød tekstur"],
    facts: [
      { label: "Andel", text: "Omkring 80 % af Marokkos olivenlunde ifølge IOC-kataloget; over 96 % af træerne ifølge IOC's gennemgang fra 2012", source: "ioc-picholine-marocaine" },
      { label: "Klima", text: "Tåler tørke og varme", source: "ioc-drought" },
      { label: "Spiseoliven", text: "Bruges grønne, halvmodne og sorte", source: "ioc-picholine-marocaine" },
      { label: "Bestøvning", text: "Afgiver rigeligt pollen; en god bestøver", source: "ioc-picholine-marocaine" },
      { label: "Skadedyr", text: "Meget modtagelig for påfugleøjesyge", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Picholine marocaine og fransk Picholine er forskellige sorter",
        blocks: [
          { p: "Picholine marocaine deler navn med [Picholine](/dk/olivensorter/picholine) fra Languedoc i Frankrig. DNA skelner de to fra hinanden; de hører også til modsatte bestøvningsgrupper ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Et DNA-studie fra 2026 angiver dens forældre som to andalusiske sorter, Gordal Sevillana og Lechín de Granada. [Cornicabra](/dk/olivensorter/cornicabra) har de samme to forældre ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Ouezzane-olie er ren Picholine marocaine",
        blocks: [
          { p: "Den beskyttede olie fra Ouezzane i det nordlige Marokko må kun laves af Picholine marocaine. Den skal indeholde mindst 200 mg/kg polyfenoler ([Ouezzane IG, 2013](https://www.wipo.int/wipolex/fr/text/580719))." },
          { p: "Olien forbliver flydende ned til −12 °C ([IOC-kataloget](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))." },
        ],
      },
    ],
  },

  cobrancosa: {
    title: "Cobrançosa-olivenolie: polyfenoler, smag og oprindelse",
    description: "Cobrançosa, oliven fra Trás-os-Montes: den grønne, peberagtige olie og polyfenolerne, blandt de højeste af Portugals sorter.",
    h1: "Cobrançosa, oliven fra det nordlige Portugal",
    lead: "Cobrançosa er en olivensort fra Trás-os-Montes i det nordøstlige Portugal og dyrkes nu over hele landet. Olien er grøn og frugtig, med tomat, kål og grønt æble. Bitterheden er middel og peberet tydeligt.",
    region: "Trás-os-Montes",
    flavour: "Grøn frugt med tomat, kål og grønt æble; middel bitterhed og peber",
    notes: ["Tomat", "Kål", "Grønt æble"],
    facts: [
      { label: "Oprindelse", text: "Trás-os-Montes, det nordøstlige Portugal", source: "oliveira2025" },
      { label: "Modning", text: "Middel; omkring to uger efter Galega", source: "ferro2020" },
      { label: "Olieudbytte", text: "18–22 % af frugtens vægt", source: "oliveira2025" },
      { label: "Klima", text: "Tåler varme og kulde; følsom over for tørke og salt", source: "ioc-portugal2012" },
      { label: "Træ", text: "Giver store høster og bestøver sig selv", source: "ioc-portugal2012" },
    ],
    sections: [
      {
        h2: "Cobrançosa havde flest polyfenoler af 7 portugisiske sorter",
        blocks: [
          { p: "I laboratoriepressede olier fra Trás-os-Montes og Beira Interior indeholdt Cobrançosa omkring 700 mg/kg polyfenoler, det højeste af 7 testede portugisiske sorter. Den havde også den kraftigste grønne frugt ([Oliveira, kandidatspeciale](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))." },
          { ul: [
            { k: "Dryp over", t: "grillet fisk, klipfisk, tomatsalater, grønt." },
          ] },
        ],
      },
      {
        h2: "Cobrançosa blandes med Galega i Portugals beskyttede olier",
        blocks: [
          { p: "Ribatejo-olie skal være mindst 55 % [Galega](/dk/olivensorter/galega) med højst 45 % Cobrançosa ([Ribatejo PDO](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))." },
          { p: "På en gård i Alentejo blev Cobrançosa plukket to uger efter Galega, med frugter næsten dobbelt så store ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))." },
        ],
      },
    ],
  },

  chemlali: {
    title: "Chemlali-olivenolie: polyfenoler, smag og oprindelse",
    description: "Chemlali, oliven fra Sfax og det meste af Tunesien: den milde olie, den bittesmå frugt og olivenskoven ved Sfax.",
    h1: "Chemlali, oliven fra Sfax",
    lead: "Chemlali er Tunesiens vigtigste olivensort, på 56 % af landets olivenareal. Den stammer fra Sfax. Den vokser i det centrale og sydlige Tunesien, hvor den tåler tørke, varme og salt. Frugten vejer omkring 1 g. Olien er frugtig og mild, med grøn mandel.",
    region: "Sfax, det centrale Tunesien",
    flavour: "Frugtig og mild, med grøn mandel og nogle gange tomat",
    notes: ["Grøn mandel", "Tomat"],
    facts: [
      { label: "Andel", text: "56 % af Tunesiens olivenareal og 69 % af landets oliventræer", source: "ioc-chemlali" },
      { label: "Modning", text: "Tidlig; plukkes fra oktober", source: "ioc-chemlali" },
      { label: "Frugt", text: "Omkring 1 g, blandt de mindste af alle sorter", source: "zarrouk2009" },
      { label: "Klima", text: "Tåler tørke, varme og salt", source: "ioc-chemlali" },
      { label: "Skadedyr", text: "Ekstremt modtagelig for verticillium-visnesyge", source: "ioc-chemlali" },
    ],
    sections: [
      {
        h2: "Chemlali vokser i olivenskoven ved Sfax med 17 træer pr. hektar",
        blocks: [
          { p: "Omkring Sfax vokser Chemlali-træerne uden vanding med 24 m imellem, omkring 17 træer pr. hektar. Denne beplantning kaldes olivenskoven ved Sfax ([IOC-kataloget](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))." },
          { p: "Sorten er forælder til andre sorter: et DNA-studie fra 2026 angiver den som forælder til israelske Barnea og til seks egyptiske sorter ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Chemlali-olie fra en høst i oktober indeholdt 730 til 890 mg/kg polyfenoler",
        blocks: [
          { p: "I en plantage i det centrale Tunesien, plukket i oktober, indeholdt Chemlali-olien 730 til 890 mg/kg polyfenoler ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))." },
          { p: "Den beskyttede olie fra Monastir på Tunesiens østkyst skal være mindst 98 % Chemlali ([Monastir IP, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))." },
        ],
      },
    ],
  },

  tsounati: {
    title: "Tsounati-olivenolie: polyfenoler, smag og oprindelse",
    description: "Tsounati, bjergoliven fra det vestlige Kreta: den sene høst, kuldehårdførheden og olien.",
    h1: "Tsounati, Kretas bjergoliven",
    lead: "Tsounati er en olivensort fra det vestlige Kreta og det sydlige Peloponnes, også kaldt Mastoidis og i Lakonien Athinolia. Den tåler kulde, så på Kreta vokser den højere oppe end Koroneiki. Olivenerne plukkes sent, fra slutningen af december.",
    region: "Det vestlige Kreta",
    flavour: "Frugtig, med en frugtig olivenaroma og mild bitterhed og peber",
    notes: [],
    facts: [
      { label: "Andel", text: "15–20 % af Grækenlands olivenlunde ifølge IOC's skøn", source: "ioc-tsounati" },
      { label: "Modning", text: "Sen; plukkes fra slutningen af december, i bjergene indtil april", source: "pdo-selino" },
      { label: "Klima", text: "Tåler kulde; følsom over for varme", source: "ioc-tsounati" },
      { label: "Spiseoliven", text: "Bruges grønne og som saltede sorte oliven", source: "ioc-tsounati" },
      { label: "Skadedyr", text: "Ekstremt modtagelig for verticillium-visnesyge", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Tsounati vokser over 500 m på Kreta, hvor Koroneiki holder op",
        blocks: [
          { p: "I Selino på det vestlige Kreta dyrkes [Koroneiki](/dk/olivensorter/koroneiki) op til omkring 500 m. Højere oppe planter avlerne Tsounati, fordi den tåler kulden ([Selino PDO, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))." },
          { p: "Høsten begynder i slutningen af december, holder pause i de koldeste uger og slutter i april. Selinos beskyttede olie er mindst 60 % Tsounati med højst 40 % Koroneiki." },
        ],
      },
      {
        h2: "Græske olier solgt som Athinolia har i gennemsnit flere polyfenoler end Koroneiki",
        blocks: [
          { p: "Målt med NMR, en metode, der tæller bestemte polyfenoler, havde græske olier solgt som Athinolia et gennemsnit på 585 mg/kg. Koroneiki-olier havde et gennemsnit på 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))." },
          { p: "IOC's opslag om Tsounati nævner, at Kreta har mange tusind år gamle oliventræer, der stadig bærer frugt ([IOC-kataloget](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))." },
        ],
      },
    ],
  },

  taggiasca: {
    title: "Taggiasca-olivenolie: polyfenoler, smag og oprindelse",
    description: "Taggiasca, Liguriens oliven: den milde olie med mandelsmag, polyfenolerne fra offentliggjorte studier og det DNA, den deler med Frantoio.",
    h1: "Taggiasca, Liguriens oliven",
    lead: "Taggiasca er den vigtigste olivensort i det vestlige Ligurien, kysten mellem Savona og den franske grænse. Den giver både olie og spiseoliven. Olien smager af frisk mandel, med lidt græs og artiskok. Bitterheden og peberet er lette.",
    region: "Det vestlige Ligurien",
    flavour: "Frisk mandel, med lidt græs og artiskok; let bitterhed og peber",
    notes: ["Frisk mandel", "Græs", "Artiskok"],
    facts: [
      { label: "Andel", text: "Omkring 90 % af oliventræerne i provinsen Imperia", source: "rellini2022" },
      { label: "Modning", text: "Sen og langsom; plukkes fra november til februar", source: "italia-taggiasca" },
      { label: "Træ", text: "Store, regelmæssige høster; bestøver delvis sig selv", source: "oleadb-taggiasca" },
      { label: "Klima", text: "Følsom over for frost", source: "pgi-taggiasche" },
      { label: "Skadedyr", text: "Modtagelig for olivenfluen, påfugleøjesyge og olivenknude", source: "liguria2006" },
    ],
    sections: [
      {
        h2: "Næsten al Riviera Ligure-olie kommer fra Taggiasca",
        blocks: [
          { p: "Riviera Ligure er Liguriens beskyttede olie. I et gennemsnitligt år presses næsten al olien af Taggiasca ([Riviera Ligure PDO, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). Avlerne dér høster traditionelt til sent på sæsonen, hvilket gør olien mildere." },
          { ul: [{ k: "Rå", t: "pesto, salater, dampet fisk." }, { k: "Madlavning og bagning", t: "grøntsager, marinader, kager." }] },
        ],
      },
      {
        h2: "Taggiasca og Frantoio har samme DNA",
        blocks: [
          { p: "2 DNA-studier af italienske oliven kunne ikke skelne Taggiasca fra [Frantoio](/dk/olivensorter/frantoio), Toscanas vigtigste olieoliven ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283); [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). I Ligurien er olivenen opkaldt efter byen Taggia, hvor benediktinermunke plantede de første træer i 900-tallet ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
      {
        h2: "Taggiascas spiseoliven har haft deres eget beskyttede navn siden 2025",
        blocks: [
          { p: "Olive taggiasche liguri er Taggiasca-oliven, der dyrkes i Ligurien og lagres i saltlage i mindst 45 dage. De smager sødt med en let bitterhed, og frugtkødet slipper let stenen ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
    ],
  },
  carolea: {
    title: "Carolea-olivenolie: polyfenoler, smag og oprindelse",
    description: "Carolea, Calabriens vigtigste oliven: den græsagtige olie, spiseolivenerne og Lametia-olien, der næsten udelukkende laves af den.",
    h1: "Carolea, Calabriens oliven",
    lead: "Carolea er Calabriens vigtigste olivensort, på over 50.000 ha, mest omkring Catanzaro. Den giver både olie og spiseoliven. Olien er middel frugtig og græsagtig, med artiskok og frisk mandel. Bitterheden og peberet er blide.",
    region: "Lamezia-sletten, Calabrien",
    flavour: "Græsagtig, med artiskok og frisk mandel; blid bitterhed og peber",
    notes: ["Græs", "Artiskok", "Frisk mandel"],
    facts: [
      { label: "Dyrket areal", text: "Over 50.000 ha", source: "ioc-carolea" },
      { label: "Modning", text: "Sen; plukkes i november og december", source: "pdo-lametia" },
      { label: "Olieudbytte", text: "18–22 % af frugtens vægt", source: "ioc-carolea" },
      { label: "Klima", text: "Tåler kulde og tørke", source: "ioc-carolea" },
      { label: "Skadedyr", text: "Modtagelig for olivenfluen", source: "ioc-carolea" },
    ],
    sections: [
      {
        h2: "Lametia-olie skal være mindst 90 % Carolea",
        blocks: [
          { p: "Den beskyttede olie fra Lametia, fra sletten omkring Lamezia Terme, skal være mindst 90 % Carolea. Resten kommer fra træer, der er plantet mellem Carolea-træerne for at bestøve dem ([Lametia PDO, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))." },
          { p: "Ifølge de samme regler opstod sorten nær Nicastro, i dag en del af Lamezia Terme. Derfra kommer et af dens andre navne, Nicastrese." },
        ],
      },
      {
        h2: "Caroleas polyfenoler er højest tidligt i sæsonen",
        blocks: [
          { p: "Calabrisk Carolea-olie fra en høst i november indeholdt 716 mg/kg polyfenoler. Høsten i december gav 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))." },
          { p: "Kommercielle Carolea-olier i den italienske database over enkeltsortsolier lå fra 218 til 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))." },
        ],
      },
    ],
  },

  maurino: {
    title: "Maurino-olivenolie: polyfenoler, smag og oprindelse",
    description: "Maurino, Toscanas bestøver: hvorfor den plantes mellem Frantoio, Leccino og Moraiolo, dens olie og dens polyfenoler.",
    h1: "Maurino, Toscanas bestøver",
    lead: "Maurino er en olivensort fra Toscana og en af regionens fem mest plantede. Avlere planter den mellem Frantoio, Leccino og Moraiolo, fordi den bestøver alle tre. Olien er grøn og frugtig, med frisk mandel, græs og artiskok. Bitterheden og peberet er middel.",
    region: "Toscana",
    flavour: "Grøn frugt med frisk mandel, græs og artiskok; middel bitterhed og peber",
    notes: ["Frisk mandel", "Græs", "Artiskok"],
    facts: [
      { label: "Modning", text: "Tidlig", source: "ioc-maurino" },
      { label: "Olieudbytte", text: "Lavt, 13–16 % af frugtens vægt", source: "ioc-maurino" },
      { label: "Træ", text: "Lav vækstkraft; bærer tidligt, rigeligt og hvert år", source: "ioc-maurino" },
      { label: "Bestøvning", text: "Har brug for andre sorter; bestøver Frantoio, Leccino og Moraiolo", source: "saumitou2017" },
      { label: "Skadedyr", text: "Modstår påfugleøjesyge og olivenknude", source: "ioc-maurino" },
    ],
    sections: [
      {
        h2: "Maurino bestøver Frantoio, Leccino og Moraiolo",
        blocks: [
          { p: "Olivensorter falder i to bestøvningsgrupper: en blomst sætter kun frugt med pollen fra den anden gruppe. [Frantoio](/dk/olivensorter/frantoio), [Leccino](/dk/olivensorter/leccino) og [Moraiolo](/dk/olivensorter/moraiolo) hører alle til den første gruppe. Maurino hører til den anden, så den kan bestøve alle tre ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "IOC nævner den først blandt bestøverne af Moraiolo og af Leccino ([IOC, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))." },
        ],
      },
      {
        h2: "Maurino er en af de få gamle italienske sorter, der egner sig til hækplantager",
        blocks: [
          { p: "Maurino bærer tidligt og giver høst hvert år på et træ med lav vækstkraft. I en hækplantage i Umbrien, plantet med omkring 1.480 træer pr. hektar, gav den flere oliven pr. træ i sit fjerde år end Leccino og [Arbequina](/dk/olivensorter/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))." },
        ],
      },
    ],
  },
};
