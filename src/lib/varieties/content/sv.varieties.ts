// Per-variety Swedish text for the olive variety atlas, translated from the
// approved English (en.varieties.ts). Sources are keys of SOURCES in ../data.ts.
// ATTIMO lab values in prose change every harvest: see
// ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Coratina-olivolja: polyfenoler, smak och ursprung",
    description: "Coratina, olivsorten från Apulien: smaken, polyfenolintervallet enligt publicerade studier och varje Coratina-olja i Polyfenolindex med sina laboratorievärden.",
    h1: "Coratina, den beska och peppriga olivsorten från Apulien",
    lead: "Coratina är en olivsort från Murgiaplatån i Apulien, södra Italien. Oljan hör till de beskaste och mest peppriga av alla sorter eftersom den innehåller mer polyfenoler än de flesta: i Italiens nationella databas över sortrena oljor har Coratina det högsta genomsnittet av de italienska sorterna i den här atlasen.",
    region: "Murgiaplatån, Apulien",
    flavour: "Besk och pepprig, med grön tomat, kronärtskocka och nyklippt gräs",
    notes: ["Grön tomat", "Kronärtskocka", "Nyklippt gräs"],
    facts: [
      { label: "Odlad areal", text: "Omkring 70 000 ha i Apulien, största delen i provinsen Bari", source: "ioc-coratina" },
      { label: "Mognad", text: "Sen, utdragen över flera veckor", source: "ioc-coratina" },
      { label: "Oljeutbyte", text: "20–23 % av fruktens vikt, beroende på skördetidpunkt", source: "ioc-coratina" },
      { label: "Träd", text: "Svag till medelstark växtkraft, låg självfertilitet", source: "ioc-coratina" },
      { label: "Skadegörare och klimat", text: "Tål kyla; mycket mottaglig för olivflugan", source: "ioc-coratina" },
      { label: "Även kallad", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Coratina smakar beskt och pepprigt på grund av sina polyfenoler",
        blocks: [
          { p: "Coratina har fått sitt namn efter Corato, en stad på Murgiaplatån nordväst om Bari. Oljan smakar grön tomat, kronärtskocka och nyklippt gräs, med en kraftig beska och ett pepprigt stick längst bak i halsen." },
          { p: "Båda förnimmelserna kommer från polyfenoler. Oleocanthal ger sticket i halsen. Oleacein och besläktade föreningar ger beskan." },
          { p: "Odlad sida vid sida i en spansk olivodling under tre säsonger bildade Coratina mer polyfenoler än [Koroneiki](/se/olivsorter/koroneiki), [Chétoui](/se/olivsorter/chetoui), [Frantoio](/se/olivsorter/frantoio), [Arbequina](/se/olivsorter/arbequina) och [Picual](/se/olivsorter/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Använd Coratina rå, till mat som klarar dess beska",
        blocks: [
          { ul: [
            { k: "Ringla över", t: "grillade grönsaker, bruschetta, bön- och linssoppor, en biff." },
            { k: "Matlagning", t: "du kan laga mat med den. Värme bryter ner en del av polyfenolerna, så den råa oljan behåller mest." },
            { k: "Färskhet", t: "beskan och pepparn är som starkast de första månaderna efter skörden i oktober. De mjuknar när oljan åldras." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina är en Coratina från tidig skörd i Apulien",
        blocks: [
          { p: "[ATTIMO Coratina](/se/product/coratina) plockas grön i oktober och pressas inom några timmar. Skörden 2026/27 uppmätte 1 094 mg/kg totala polyfenoler enligt IOC Method 2 ([laboratorierapport](/se/certifikat/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Peranzana-olivolja: polyfenoler, smak och ursprung",
    description: "Peranzana, olivsorten från norra Apulien: smaken, var den kommer ifrån och Peranzana-oljorna i Polyfenolindex med sina laboratorievärden.",
    h1: "Peranzana, den lätta och fruktiga olivsorten från norra Apulien",
    lead: "Peranzana är en olivsort från Tavoliere-slätten kring San Severo och Foggia, i norra Apulien. Den ger en lätt, fruktig olja med toner av vit frukt och rostad mandel.",
    region: "Tavoliere-slätten, norra Apulien",
    flavour: "Lätt och fruktig: vit frukt, krispig sallad och rostad mandel, med en mjuk, pepprig eftersmak",
    notes: ["Vit frukt", "Krispig sallad", "Rostad mandel"],
    facts: [
      { label: "Odlad areal", text: "5 000–6 000 ha i Apulien, mest i nordvästra delen av provinsen Foggia", source: "ioc-peranzana" },
      { label: "Även kallad", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "På andra håll", text: "På Sardinien växer samma genotyp som Bosana, öns viktigaste sort", source: "ioc-peranzana" },
      { label: "Oljeutbyte", text: "Omkring 15 % av fruktens vikt", source: "ioc-peranzana" },
      { label: "Träd", text: "Medelstark växtkraft, sen att börja bära, knappt självfertil", source: "ioc-peranzana" },
      { label: "Bordsoliv", text: "Läggs även in som bordsoliv och säljs som Peranzana Alta Daunia", source: "speranza2022" },
    ],
    sections: [
      {
        h2: "Peranzana kallas även Provenzale, efter sitt ursprung i Provence",
        blocks: [
          { p: "Peranzana växer kring San Severo i norra Apulien, där den även kallas Provenzale, efter sitt ursprung i franska Provence. Den odlas både som oljeoliv och som bordsoliv." },
          { p: "Tavoliere-slätten ligger mellan Garganohalvön i öster och bergen Monti Dauni i väster. Somrarna är långa, heta och torra." },
        ],
      },
      {
        h2: "Använd Peranzana till vardags, rå eller tillagad",
        blocks: [
          { ul: [
            { k: "Rå", t: "sallader, crudo och tartar på fisk, färsk pasta." },
            { k: "Tillagad", t: "marinerade grönsaker, ugnsstekt kyckling, ugnsbakad fisk." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana kommer från en liten familjeodling i norra Apulien",
        blocks: [
          { p: "[ATTIMO Peranzana](/se/product/peranzana) plockas grön i början av oktober och pressas inom några timmar. Skörden 2026/27 uppmätte 598 mg/kg totala polyfenoler enligt IOC Method 2 ([laboratorierapport](/se/certifikat/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Frantoio-olivolja: polyfenoler, smak och ursprung",
    description: "Frantoio, Toscanas klassiska olivsort: smaken, polyfenolintervallet enligt publicerade studier och var den odlas i dag.",
    h1: "Frantoio, Toscanas klassiska olivsort",
    lead: "Frantoio är Toscanas viktigaste oljeoliv. Odlare har sedan dess planterat den i hela olivodlingsvärlden. Oljan är örtig och balanserad, med nyklippt gräs, grönt äpple och en lätt pepprig eftersmak.",
    region: "Toscana",
    flavour: "Örtig och balanserad, med nyklippt gräs, grönt äpple och en lätt pepprig eftersmak",
    notes: ["Nyklippt gräs", "Grönt äpple", "Lätt peppar"],
    facts: [
      { label: "Odlas i", text: "Toscana, Umbrien, Ligurien och Apulien, under lokala namn som Correggiolo; även i olivregioner världen över", source: "ioc-frantoio" },
      { label: "Mognad", text: "Medeltidig till sen, utdragen över flera veckor", source: "ioc-frantoio" },
      { label: "Oljeutbyte", text: "Omkring 18 % av fruktens vikt", source: "ioc-frantoio" },
      { label: "Träd", text: "Stark växtkraft, höga och jämna skördar, hög självfertilitet", source: "ioc-frantoio" },
      { label: "Skadegörare och klimat", text: "Mottaglig för påfågelsöga, olivknöl och olivflugan; medelhög känslighet för kyla", source: "ioc-frantoio" },
    ],
    sections: [
      {
        h2: "Frantoio ger en balanserad olja som passar till det mesta",
        blocks: [
          { p: "Frantoio-olja är örtig och lätt fruktig, med en beska och en pepprig eftersmak som håller sig i proportion. Den passar lika bra rå som i matlagning: sallader, grillad fisk, grönsaker, soppor och bröd." },
        ],
      },
      {
        h2: "Klassisk toskansk olja blandar Frantoio med Leccino och Moraiolo",
        blocks: [
          { p: "Toskanska olivodlingar blandar ofta tre sorter, som plockas och pressas tillsammans. Var och en tillför något till blandningen:" },
          { ul: [
            { k: "Frantoio", t: "den örtiga, balanserade kärnan." },
            { k: "[Leccino](/se/olivsorter/leccino)", t: "en mildare, mjukare olja." },
            { k: "[Moraiolo](/se/olivsorter/moraiolo)", t: "beska och peppar." },
          ] },
          { p: "Som sortren olja visar Frantoio sin egen gräsiga profil med grönt äpple, utan Leccinos mildrande inverkan." },
        ],
      },
    ],
  },

  leccino: {
    title: "Leccino-olivolja: polyfenoler, smak och ursprung",
    description: "Leccino, den milda olivsorten från Toscana: smaken, polyfenolintervallet enligt publicerade studier och varför odlare planterar den världen över.",
    h1: "Leccino, den milda och anpassningsbara olivsorten från Toscana",
    lead: "Leccino är en olivsort från Toscana som ger en mild, len olja med färsk mandel och lätt fruktighet. Odlare planterar den långt utanför Toscana eftersom trädet ger stora skördar varje år. Den står också emot Xylella, bakterien bakom olivdöden i södra Apulien.",
    region: "Toscana",
    flavour: "Mild och len, med färsk mandel, lätt frukt och en subtil sötma",
    notes: ["Färsk mandel", "Lätt frukt", "Subtil sötma"],
    facts: [
      { label: "Odlas i", text: "Toscana och stora delar av centrala Italien; på senare tid planterad i Umbrien, Apulien och nyare olivländer", source: "ioc-leccino" },
      { label: "Mognad", text: "Tidig", source: "ioc-leccino" },
      { label: "Oljeutbyte", text: "Omkring 18 % av fruktens vikt", source: "ioc-leccino" },
      { label: "Träd", text: "Stark växtkraft, höga och jämna skördar; självsteril, så den behöver en annan sort i närheten som pollinerar den", source: "ioc-leccino" },
      { label: "Skadegörare och klimat", text: "Måttligt tålig mot kyla och verticilliumvissne; måttligt mottaglig för olivflugan", source: "ioc-leccino" },
      { label: "Xylella", text: "Resistent mot Xylella fastidiosa, bakterien bakom olivdöden i södra Apulien", source: "surano2023" },
    ],
    sections: [
      {
        h2: "Leccino-olja är mild: lätt beska, återhållsam peppar",
        blocks: [
          { p: "Leccino ger en mjuk olja med färsk mandel och lätt frukt. Beskan är lätt och pepparn återhållsam, så oljan stöder en rätt utan att ta över den." },
          { ul: [
            { k: "Passar till", t: "fisk, ångade grönsaker, lätta såser, bakning." },
            { k: "Polyfenoler", t: "lägre än i Frantoio eller Coratina, om inte oliverna plockas tidigt." },
          ] },
        ],
      },
      {
        h2: "Leccino mildrar den klassiska toskanska blandningen",
        blocks: [
          { p: "I Toscana pressas Leccino oftast tillsammans med [Frantoio](/se/olivsorter/frantoio) och [Moraiolo](/se/olivsorter/moraiolo). Den står för blandningens milda, runda sida." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Moraiolo-olivolja: polyfenoler, smak och ursprung",
    description: "Moraiolo, olivsorten från Toscana och Umbrien: den beska, peppriga smaken, polyfenolintervallet enligt publicerade studier och dess plats i regionens oljor.",
    h1: "Moraiolo, den beska och peppriga olivsorten från Toscana och Umbrien",
    lead: "Moraiolo är en olivsort från kullarna i Toscana och Umbrien. Oljan är kraftigt pepprig och besk, med färsk kronärtskocka och gröna blad.",
    region: "Umbrien och de toskanska kullarna",
    flavour: "Pepprig och besk, med färsk kronärtskocka, gröna blad och en lång, besk eftersmak",
    notes: ["Färsk kronärtskocka", "Gröna blad", "Lång beska"],
    facts: [
      { label: "Ursprung", text: "Toscana", source: "muzzalupo2012" },
      { label: "Träd", text: "Medelstark växtkraft, odlas för olja", source: "muzzalupo2012" },
      { label: "Även kallad", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Moraiolo står för beskan och pepparn i centralitalienska oljor",
        blocks: [
          { p: "I centrala Italien växer Moraiolo tillsammans med [Frantoio](/se/olivsorter/frantoio) och [Leccino](/se/olivsorter/leccino). Leccino är mild och Frantoio balanserad; Moraiolo är den beska, peppriga sorten. Den ger många umbriska och toskanska oljor deras intensitet." },
          { p: "I en olivodling i Marche där 11 sorter växte och pressades under samma förhållanden innehöll Moraiolo-oljan mest oleocanthal, föreningen bakom det peppriga sticket i halsen ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "Som sortren olja är Moraiolo en intensiv olja att ringla över maten",
        blocks: [
          { ul: [
            { k: "Ringla över", t: "bönsoppor, grillat kött, bruschetta, beska bladgrönsaker." },
            { k: "Färskhet", t: "som alla intensiva oljor är den som starkast under månaderna efter höstskörden." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Nocellara del Belice-olivolja: polyfenoler, smak och ursprung",
    description: "Nocellara del Belice, olivsorten från västra Sicilien: smaken, polyfenolvärdena och dess dubbelliv som bordsoliv.",
    h1: "Nocellara del Belice, den fruktiga olivsorten från västra Sicilien",
    lead: "Nocellara del Belice är en olivsort från Belicedalen på västra Sicilien. Oljan är fruktig och rund, med grön mandel, färska örter och mogen tomat.",
    region: "Belicedalen, västra Sicilien",
    flavour: "Fruktig och rund, med grön mandel, färska örter och mogen tomat",
    notes: ["Grön mandel", "Färska örter", "Mogen tomat"],
    facts: [
      { label: "Odlas i", text: "Främst Belicedalen på västra Sicilien", source: "ioc-nocellara" },
      { label: "Mognad", text: "Sen", source: "ioc-nocellara" },
      { label: "Oljeutbyte", text: "18–19 % av fruktens vikt", source: "ioc-nocellara" },
      { label: "Träd", text: "Medelstark växtkraft, självsteril", source: "ioc-nocellara" },
      { label: "Skadegörare och klimat", text: "Känslig för torka; mycket mottaglig för olivflugan, påfågelsöga och olivknöl", source: "ioc-nocellara" },
      { label: "Bordsoliv", text: "Fast, krispigt fruktkött, väl lämpat för gröna bordsoliver", source: "ioc-nocellara" },
    ],
    sections: [
      {
        h2: "Nocellara är både en oljeoliv och en av Siciliens mest kända bordsoliver",
        blocks: [
          { p: "De stora, klargröna oliver som säljs i delikatessbutiker som sicilianska oliver är ofta Nocellara del Belice. Oljan delar deras karaktär: generös och fruktig, med tillräckligt med beska för att visa att den är en seriös olja." },
        ],
      },
      {
        h2: "Använd Nocellara där oljan ska följa maten",
        blocks: [
          { ul: [
            { k: "Rå", t: "fisk, sallader, färsk pasta, mozzarella." },
            { k: "Tillagad", t: "ugnsrostade grönsaker, fisk, tomatsåser." },
          ] },
        ],
      },
      {
        h2: "ATTIMO sålde en Nocellara del Belice från skörden 2025/26",
        blocks: [
          { p: "ATTIMO Nocellara 2025/26 uppmätte 400 mg/kg totala polyfenoler enligt IOC Method 1. Laboratoriets egen metod uppmätte 137 mg/kg oleocanthal och 209 mg/kg oleacein ([laboratorierapport](/se/certifikat/nocellara-2526-hplc-2025-11)). Den är slutsåld och kommer inte tillbaka." },
        ],
      },
    ],
  },

  picholine: {
    title: "Picholine-olivolja: polyfenoler, smak och ursprung",
    description: "Picholine, olivsorten från Nîmes och södra Frankrike: smaken, oleocanthalvärdena enligt publicerade studier och Picholine-oljorna i Polyfenolindex.",
    h1: "Picholine, den friska och gräsiga olivsorten från södra Frankrike",
    lead: "Picholine är en olivsort från Gard, kring Nîmes i Languedoc. Den är huvudsorten i den skyddade oljan från Nîmes. Oljan är frisk och gräsig, med grönt äpple, kronärtskocka och en ren, pepprig eftersmak.",
    region: "Gard, Languedoc och Provence",
    flavour: "Frisk och gräsig, med grönt äpple, kronärtskocka och en ren, pepprig eftersmak",
    notes: ["Gräs", "Grönt äpple", "Kronärtskocka"],
    facts: [
      { label: "Hemvist", text: "Gard, kring Nîmes, där den först kallades Collias", source: "culture2020" },
      { label: "Namn", text: "Möjligen efter bröderna Picholini, som utvecklade en inläggningsmetod nära Collias på 1700-talet", source: "culture2020" },
      { label: "Skyddad olja", text: "Huile d'olive de Nîmes AOP måste innehålla minst 70 % Picholine", source: "culture2020" },
      { label: "Mognad", text: "December till januari i Gard", source: "grab2013" },
      { label: "Även kallad", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "Picholine är både bordsoliv och oljeoliv",
        blocks: [
          { p: "De smala gröna oliver som serveras till aperitifen i Frankrike är oftast Picholine. Pressad till olja ger samma frukt en frisk, örtig olja med avvägd beska och peppar." },
          { p: "Ingen studie vi hittat anger ett intervall för totala polyfenoler i fransk Picholine. En tvåårig studie av Picholine du Languedoc odlad i Marocko uppmätte 70–156 mg/kg oleocanthal och 82–139 mg/kg oleacein ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
        ],
      },
      {
        h2: "Picholine passar till maten i södra Frankrike",
        blocks: [
          { ul: [
            { k: "Rå", t: "salade niçoise, färsk getost, grillad fisk." },
            { k: "Tillagad", t: "ratatouille, grönsaker, fisk." },
          ] },
          { p: "Picholine marocaine, Marockos viktigaste olivsort, är trots namnet en annan sort." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Koroneiki-olivolja: polyfenoler, smak och ursprung",
    description: "Koroneiki, Greklands viktigaste olivsort: smaken, polyfenolerna i 2 649 grekiska oljor och varje Koroneiki-olja i Polyfenolindex med sina laboratorievärden.",
    h1: "Koroneiki, den lilla oliven bakom det mesta av Greklands olivolja",
    lead: "Koroneiki är Greklands viktigaste olivsort, odlad på Peloponnesos och Kreta på hälften eller mer av landets olivmark. Den lilla frukten ger en intensiv olja: fruktig, besk och pepprig, med gröna örter.",
    region: "Messinien (Peloponnesos) och Kreta",
    flavour: "Intensivt fruktig, besk och pepprig, med gröna örter och ibland en ton av tropisk frukt",
    notes: ["Gröna örter", "Tropisk frukt", "Peppar"],
    facts: [
      { label: "Odlad areal", text: "50–60 % av Greklands olivmark, mest på Kreta och Peloponnesos", source: "ioc-koroneiki" },
      { label: "Andel av grekisk olja", text: "Omkring 70 % av Greklands olivolja, enligt en uppskattning i den största studien av grekiska oljor", source: "diamantakos2021" },
      { label: "Mognad", text: "Tidig till medeltidig", source: "ioc-koroneiki" },
      { label: "Träd", text: "Medelstark växtkraft, små frukter, höga och jämna skördar; planteras även i häckodlingar", source: "ioc-koroneiki" },
      { label: "Skadegörare och klimat", text: "Tål torka; känslig för kyla; resistent mot påfågelsöga; mycket mottaglig för olivknöl", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "Koroneiki balanserar sin beska med frukt",
        blocks: [
          { p: "Koroneiki-oliver är små. Oljan är besk och pepprig, med en underliggande fruktighet som ger den rundhet: gröna örter och, vissa år, en ton av tropisk frukt." },
          { p: "Odlad sida vid sida med 43 andra sorter i en spansk olivodling bildade Koroneiki mer oleocanthal och oleacein, olivoljans två mest studerade polyfenoler, än Coratina, Frantoio eller Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Koroneiki-oljor sträcker sig från nästan inga polyfenoler till mer än 2 600 mg/kg",
        blocks: [
          { p: "Bland 2 649 grekiska Koroneiki-oljor som mätts med NMR låg genomsnittet på 434 mg/kg. Enskilda oljor sträckte sig från nära noll till 2 637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Skördetidpunkten förklarar mycket av spridningen, eftersom polyfenolerna sjunker när oliverna mognar." },
          { ul: [
            { k: "Ringla över", t: "grekisk sallad, grillad fisk, lamm, bönor." },
            { k: "Leta efter", t: "ett skördedatum och en laboratorierapport med polyfenolerna." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Manaki-olivolja: polyfenoler, smak och ursprung",
    description: "Manaki, olivsorten från Korinthia, Argolis och Arkadien: den delikata, blommiga oljan och polyfenolerna i 261 grekiska oljor.",
    h1: "Manaki, den delikata och blommiga olivsorten från Peloponnesos",
    lead: "Manaki är en olivsort från Peloponnesos i Grekland, odlad främst i Korinthia, Argolis och Arkadien. Oljan är delikat och blommig, med kamomill, färska örter och mandel.",
    region: "Korinthia, Argolis och Arkadien, Peloponnesos",
    flavour: "Delikat och blommig, med kamomill, färska örter, mandel och mjuk frukt",
    notes: ["Kamomill", "Färska örter", "Mandel"],
    facts: [
      { label: "Odlas i", text: "Peloponnesos, främst Korinthia, Argolis och Arkadien", source: "revelou2021" },
      { label: "Polyfenoler", text: "Det lägsta genomsnittet av 13 grekiska sorter i en studie av nästan 5 000 grekiska oljor", source: "diamantakos2021" },
    ],
    sections: [
      {
        h2: "Manaki smakar blommor, vilket är ovanligt i olivolja",
        blocks: [
          { p: "De flesta olivoljor beskrivs efter sin beska, peppar och frukt. Manaki doftar och smakar kamomill och ängsörter, med en mjuk eftersmak av mandel." },
          { ul: [
            { k: "Passar till", t: "fisk, färskost, lätta sallader." },
          ] },
        ],
      },
      {
        h2: "Manaki har minst polyfenoler av de grekiska sorterna",
        blocks: [
          { p: "I den största studien av grekiska olivoljor innehöll 261 Manaki-oljor i genomsnitt 260 mg/kg polyfenoler mätt med NMR, det lägsta av 13 grekiska sorter ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Det stämmer med den milda smaken: polyfenolerna är det som gör olivolja besk och pepprig." },
          { p: "[Koroneiki](/se/olivsorter/koroneiki) dominerar de grekiska planteringarna, så sortren Manaki är svår att hitta utanför Grekland." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Kalamon-olivolja (Kalamata): polyfenoler, smak och ursprung",
    description: "Kalamon, Kalamataoliven: den grekiska sorten med mest oleocanthal, polyfenolerna enligt publicerade studier och varje Kalamon-olja i Polyfenolindex.",
    h1: "Kalamon, Kalamataoliven, med mest oleocanthal av alla grekiska sorter",
    lead: "Kalamon är sorten bakom den mörka, mandelformade Kalamataoliven från Peloponnesos i Grekland. Den odlas mest som bordsoliv men ger också en olja som är rikare på oleocanthal än någon annan grekisk sort.",
    region: "Messinien och Lakonien, Peloponnesos",
    flavour: "Fyllig och fruktig, med mogen frukt, tomat och en kraftig pepprig eftersmak",
    notes: ["Mogen frukt", "Tomat", "Kraftig peppar"],
    facts: [
      { label: "Odlas i", text: "Messinien, Lakonien, Arkadien, Ilia, Aitolien-Akarnanien och Fthiotis", source: "ioc-kalamon" },
      { label: "Bordsoliv", text: "Omkring 24 % av Greklands mark för bordsoliver, främst för svarta oliver på grekiskt vis", source: "ioc-kalamon" },
      { label: "Mognad", text: "Sen", source: "ioc-kalamon" },
      { label: "Träd", text: "Stark växtkraft, stora frukter, medelhögt oljeutbyte", source: "ioc-kalamon" },
      { label: "Skadegörare och klimat", text: "Resistent mot salthalt; måttligt resistent mot kyla; känslig för extrem värme", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "Kalamon-olja innehåller mer oleocanthal än någon annan grekisk sort",
        blocks: [
          { p: "Oleocanthal är polyfenolen bakom det peppriga sticket i halsen. I 59 grekiska Kalamon-oljor låg genomsnittet på 483 mg/kg mätt med NMR, det högsta av 13 grekiska sorter ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Den högsta enskilda grekiska oljan i studien, 4 003 mg/kg totala polyfenoler, var en Kalamon." },
          { p: "Odlad i en spansk olivodling bredvid 43 andra sorter bildade Kalamon återigen mest oleocanthal av alla 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Sortren Kalamon-olja är ovanlig eftersom det mesta av frukten läggs in",
        blocks: [
          { p: "Kalamon odlas främst för svarta bordsoliver, som säljs som Kalamataoliver. Kalamon-olja är undantaget. Därför säljer få producenter den." },
          { ul: [
            { k: "Ringla över", t: "grillat kött och grillad fisk, tomater, bönor, bröd." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Picual-olivolja: polyfenoler, smak och ursprung",
    description: "Picual, olivsorten från Jaén och Spaniens viktigaste sort: smaken, polyfenolerna enligt publicerade studier och varje Picual-olja i Polyfenolindex med sina laboratorievärden.",
    h1: "Picual, Spaniens viktigaste olivsort, intensiv när den plockas tidigt",
    lead: "Picual är Spaniens viktigaste olivsort, odlad på mer än 850 000 hektar i Andalusien och i nästan varje olivodling i Jaén. Plockad tidigt ger den en intensiv olja med grönt fikon, tomatblad och en besk eftersmak.",
    region: "Jaén, Andalusien",
    flavour: "Intensiv och lätt träig, med grönt fikon, tomatblad och en besk, lätt pepprig eftersmak",
    notes: ["Grönt fikon", "Tomatblad", "Trä"],
    facts: [
      { label: "Odlad areal", text: "Mer än 850 000 ha i Andalusien: 97 % av olivmarken i Jaén, omkring 40 % i Córdoba och Granada", source: "ioc-picual" },
      { label: "I världen", text: "Världens mest planterade olivsort, omkring en femtedel av alla olivodlingar", source: "olivaterm" },
      { label: "Mognad", text: "Tidig; frukten lossnar lätt från trädet, vilket passar maskinskörd", source: "ioc-picual" },
      { label: "Träd", text: "Medelstark växtkraft, tidig att bära, höga och jämna skördar", source: "ioc-picual" },
      { label: "Skadegörare och klimat", text: "Tål kyla, salthalt och blöta jordar; mycket mottaglig för påfågelsöga och verticilliumvissne", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "Picual har rykte om sig som matlagningsolja eftersom det mesta plockas sent",
        blocks: [
          { p: "Den Picual de flesta känner till plockas mogen, när frukten ger mest olja. Picual från sen skörd är mild och har lägre polyfenolhalt. Den fungerar bra till matlagning." },
          { p: "Plockad grön ger samma sort en intensiv olja. Beskan fördjupas; smaken blir fyllig och lätt träig." },
        ],
      },
      {
        h2: "Picual är mer besk än pepprig",
        blocks: [
          { p: "De flesta av Picuals polyfenoler är beska föreningar besläktade med oleuropein. Halten av oleocanthal, föreningen bakom det peppriga sticket, är låg: i en spansk olivodling med 44 sorter hade Picual bland de lägsta ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "ATTIMO Picual är en Picual från tidig skörd i Jaén",
        blocks: [
          { p: "[ATTIMO Picual](/se/product/picual) kommer från en liten familjeodling i Jaén och plockas tidigt för att behålla intensiteten. Skörden 2026/27 uppmätte 389 mg/kg totala polyfenoler enligt IOC Method 1 ([laboratorierapport](/se/certifikat/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Arbequina-olivolja: polyfenoler, smak och ursprung",
    description: "Arbequina, olivsorten från Katalonien: den milda, smöriga oljan, polyfenolerna enligt publicerade studier och varför häckodlingar planterar den.",
    h1: "Arbequina, den milda olivsorten från Katalonien, planterad i häckodlingar världen över",
    lead: "Arbequina är en olivsort från Arbeca i Katalonien. Oljan är mild och smörig, med grön banan, äpple och färsk mandel. Den har nästan ingen beska.",
    region: "Arbeca, Katalonien",
    flavour: "Mild och smörig, med grön banan, äpple och färsk mandel",
    notes: ["Grön banan", "Äpple", "Färsk mandel"],
    facts: [
      { label: "Odlad areal", text: "Kataloniens viktigaste sort; grunden för de skyddade oljorna Les Garrigues och Siurana", source: "ioc-arbequina" },
      { label: "Träd", text: "Låg växtkraft, tidig att bära, höga och jämna skördar", source: "ioc-arbequina" },
      { label: "Häckodlingar", text: "Huvudsorten i superintensiva häckodlingar som skördas med maskin", source: "diez2016" },
      { label: "Olja", text: "Högt oljeutbyte; oljan håller sämre än de flesta", source: "ioc-arbequina" },
      { label: "Skadegörare och klimat", text: "Står emot kyla; tål salthalt och påfågelsöga; känslig för olivflugan och verticilliumvissne", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "Arbequina är den olivolja som är lättast att tycka om",
        blocks: [
          { p: "Arbequina är len och lätt söt, med nästan ingen beska. Pepparn är ett svagt kittlande. Den som tror sig ogilla olivolja tycker ofta om Arbequina." },
          { p: "Avvägningen gäller polyfenolerna. I en studie i Extremadura 2023/24 föll Arbequina-oljan från 323 mg/kg från gröna oliver till 150 mg/kg från mogna, under Picual från samma område i varje mognadsstadium ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "Små träd gjorde Arbequina till de moderna häckodlingarnas sort",
        blocks: [
          { p: "Arbequina-träd växer långsamt och förblir kompakta, så de kan planteras tätt i rader som skördas med maskin. Arbequina är huvudsorten i dessa superintensiva odlingar ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Passar till", t: "bakning, lätt fräsning, majonnäs, rätter där oljan ska stanna i bakgrunden." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Hojiblanca-olivolja: polyfenoler, smak och ursprung",
    description: "Hojiblanca, olivsorten från Córdoba och Málaga: den balanserade oljan, polyfenolerna enligt publicerade studier och dess användning som bordsoliv.",
    h1: "Hojiblanca, Andalusiens allroundoliv",
    lead: "Hojiblanca är en olivsort från provinserna Córdoba och Málaga i Andalusien. Räknat i odlad areal är den Spaniens tredje sort. Oljan är balanserad, med färska örter, grön mandel och en lätt söt eftersmak.",
    region: "Córdoba och Málaga, Andalusien",
    flavour: "Balanserad, med färska örter, grön mandel och en lätt söt eftersmak",
    notes: ["Färska örter", "Grön mandel", "Sötma"],
    facts: [
      { label: "Odlad areal", text: "Mer än 265 000 ha: Córdoba 43 %, Málaga 30 %, Sevilla 17 %, Granada 10 %", source: "ioc-hojiblanca" },
      { label: "Namn", text: "Hoja blanca, vitt blad, efter bladens bleka undersida", source: "olivaterm" },
      { label: "Mognad", text: "Sen; frukten sitter hårt på trädet, vilket gör maskinskörd svår", source: "ioc-hojiblanca" },
      { label: "Bordsoliv", text: "Odlas för olja och som svart bordsoliv", source: "ioc-hojiblanca" },
      { label: "Skadegörare och klimat", text: "Står emot torka, kalkrika jordar och vinterkyla; mottaglig för påfågelsöga, olivknöl och verticilliumvissne", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "Hojiblanca klarar de flesta uppgifter i köket bra",
        blocks: [
          { p: "Hojiblanca-olja är örtig och lätt fruktig, med en touch av sötma och en mild, pepprig eftersmak. Den ligger mellan den milda Arbequina och den intensiva Picual." },
          { ul: [
            { k: "Rå", t: "sallader, tomater, bröd." },
            { k: "Tillagad", t: "grönsaker, fisk, kött, bakning." },
          ] },
        ],
      },
      {
        h2: "Hojiblanca innehåller mer polyfenoler än Arbequina",
        blocks: [
          { p: "I oljor från samma kvarnar nära Estepa under två skördar uppmätte Hojiblanca 367–405 mg/kg polyfenoler, mot 222–231 mg/kg för Arbequina ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Chétoui-olivolja: polyfenoler, smak och ursprung",
    description: "Chétoui, olivsorten från norra Tunisien: den intensiva, beska oljan och polyfenolerna enligt publicerade studier.",
    h1: "Chétoui, den beska olivsorten från norra Tunisien",
    lead: "Chétoui är en olivsort från Manouba i norra Tunisien och landets näst viktigaste oljesort efter Chemlali. Oljan är besk, pepprig och örtig, med gröna örter och vildruccola.",
    region: "Norra Tunisien",
    flavour: "Besk, pepprig och örtig, med färska gröna örter och vildruccola",
    notes: ["Gröna örter", "Vildruccola", "Peppar"],
    facts: [
      { label: "Ursprung", text: "Manouba, norr om Tunis", source: "ioc-chetoui" },
      { label: "Odlad areal", text: "Omkring 12 % av Tunisiens olivmark och 30 % av dess olivträd; Tunisiens näst viktigaste oljesort", source: "ioc-chetoui" },
      { label: "Mognad", text: "Medeltidig", source: "ioc-chetoui" },
      { label: "Klimat", text: "Anpassad till de kalla vintrarna i norr; ger dåliga skördar i det heta mellersta och södra Tunisien", source: "ioc-chetoui" },
      { label: "Skadegörare", text: "Extremt mottaglig för verticilliumvissne", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "Chétoui ger en av Medelhavets beskaste oljor",
        blocks: [
          { p: "Beskan i olivolja kommer främst från föreningar besläktade med oleuropein. Odlad i en spansk olivodling bredvid 43 andra sorter bildade Chétoui mest av dem bland alla 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "I en tunisisk studie av lokala och importerade sorter innehöll Chétoui från Zaghouan mest polyfenoler, 446 mg/kg, före Koroneiki med 403 mg/kg. Chétoui från Béja innehöll 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "Ringla över", t: "grillat kött, couscous, kikärtor, beska bladgrönsaker." },
          ] },
        ],
      },
      {
        h2: "Det mesta av Tunisiens olja säljs i bulk utan sortnamn",
        blocks: [
          { p: "Tunisien är en av världens största olivoljeproducenter. Mycket av oljan lämnar landet i bulk för att blandas och buteljeras på annat håll. Sorten når sällan etiketten, så sortren Chétoui är ovanlig i europeiska butiker." },
        ],
      },
    ],
  },

  galega: {
    title: "Galega-olivolja: smak och ursprung",
    description: "Galega, Portugals traditionella olivsort: den milda, söta oljan, var den odlas och varför den blir allt ovanligare.",
    h1: "Galega, Portugals traditionella olivsort",
    lead: "Galega är Portugals traditionella olivsort, med omkring 60 % av landets olivträd. Fem av Portugals sex skyddade oljor anger den bland sina sorter. Oljan är mild och söt, med moget äpple och färsk mandel.",
    region: "Mellersta och södra Portugal",
    flavour: "Mild och fruktig, med moget äpple, färsk mandel och en mild sötma",
    notes: ["Moget äpple", "Färsk mandel", "Sötma"],
    facts: [
      { label: "Andel", text: "Omkring 60 % av Portugals olivträd; kopplad till 5 av landets 6 skyddade oljor", source: "sales2020" },
      { label: "Mognad", text: "Tidig, bland de tidigaste portugisiska sorterna", source: "sales2020" },
      { label: "Oljeutbyte", text: "Lågt, under 18 % av fruktens vikt", source: "sales2020" },
      { label: "Skadegörare och klimat", text: "Står emot torka; mycket känslig för antraknos, olivknöl och olivflugan", source: "sales2020" },
      { label: "Bordsoliv", text: "Odlas för olja och för bordsoliver", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "Galega ger en mjuk, söt olja",
        blocks: [
          { p: "Galega-olja är len och fruktig, med en mild beska och en diskret peppar. Den hör hemma i det portugisiska köket: grillad fisk, saltad torsk, potatis, grönsaker." },
          { p: "Extra jungfruliga Galega-oljor från Beira Baixa, plockade före full mognad, innehöll 352 till 681 mg/kg polyfenoler ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). I oljor från Castelo Branco var fenolhalten högst från tidigt plockade oliver och sjönk när frukten mognade ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "Nya portugisiska odlingar planterar andra sorter, så Galega blir allt ovanligare",
        blocks: [
          { p: "Galega-träd i traditionella, obevattnade odlingar ger 3 till 5 ton oliver per hektar. Högintensiva odlingar med importerade sorter som [Arbequina](/se/olivsorter/arbequina) ger 8 till 13, så de flesta nyplanteringar använder dem ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },

  bjelica: {
    title: "Istarska Bjelica-olivolja: polyfenoler, smak och ursprung",
    description: "Istarska Bjelica, den köldtåliga olivsorten från Istrien: den beska, peppriga oljan, polyfenolerna och den skyddade olja som kräver sorten.",
    h1: "Istarska Bjelica, den köldtåliga olivsorten från Istrien",
    lead: "Istarska Bjelica är den viktigaste olivsorten i Istrien, halvön som Kroatien och Slovenien delar. Den växer nära olivodlingens norra gräns och tål kyla bättre än de flesta sorter. Oljan doftar färska oliver och klippt gräs, med en besk smak och en pepprig eftersmak.",
    region: "Istrien",
    flavour: "Färsk grön oliv och klippt gräs, med en besk smak och en pepprig eftersmak",
    notes: ["Klippt gräs", "Grön tomat", "Kronärtskocka"],
    facts: [
      { label: "Ursprung", text: "Istrien; enligt traditionen från Dolina, nära Trieste", source: "ioc-bjelica" },
      { label: "Andel", text: "Omkring 70 % av Sloveniens olivplanteringar", source: "govsi" },
      { label: "Mognad", text: "Sen; plockas numera från mitten av oktober", source: "ioc-bjelica" },
      { label: "Klimat", text: "Tål kyla väl", source: "ioc-bjelica" },
      { label: "Skadegörare", text: "Mycket känslig för olivflugan", source: "ioc-bjelica" },
    ],
    sections: [
      {
        h2: "Olja från slovenska Istrien måste innehålla minst 30 % Istarska Bjelica",
        blocks: [
          { p: "Den skyddade oljan från slovenska Istrien måste innehålla minst 30 % Istrska belica, som sorten heter i Slovenien. Reglerna anger skälet: oljor av sorten innehåller betydligt mer polyfenoler än de andra lokala sorterna ([Slovenian Istria PDO, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))." },
          { p: "Plockad samma oktoberdag i Istrien innehöll dess olja 642 mg/kg polyfenoler. [Leccino](/se/olivsorter/leccino) från samma skörd innehöll 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))." },
          { ul: [
            { k: "Ringla över", t: "grillad fisk, bönor, beska bladgrönsaker, råa grönsaker." },
          ] },
        ],
      },
      {
        h2: "Istarska Bjelica spred sig över Istrien efter frosten 1956",
        blocks: [
          { p: "Efter den hårda frosten 1956 spred sig Istarska Bjelica snabbt över Istrien eftersom den tål låga temperaturer väl ([IOC:s katalog](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Klimatförändringarna har sedan dess flyttat skörden från mitten av november till mitten av oktober." },
        ],
      },
    ],
  },

  oblica: {
    title: "Oblica-olivolja: polyfenoler, smak och ursprung",
    description: "Oblica, Kroatiens viktigaste olivsort: den fruktiga oljan med toner av banan och tomat, polyfenolerna och öarna Brač och Šolta.",
    h1: "Oblica, Kroatiens viktigaste olivsort",
    lead: "Oblica är Kroatiens mest planterade olivsort och växer i 60 till 75 % av landets olivodlingar. Den kommer från mellersta Dalmatien och dess öar. Oljan är fruktig, med banan, tomat och grönt äpple. Beskan är balanserad.",
    region: "Mellersta Dalmatien",
    flavour: "Fruktig, med banan, tomat och grönt äpple; balanserad beska och peppar",
    notes: ["Banan", "Tomat", "Grönt äpple"],
    facts: [
      { label: "Andel", text: "60–75 % av Kroatiens olivodlingar", source: "ioc-oblica" },
      { label: "Mognad", text: "Tidig; plockas från slutet av september", source: "pdo-brac" },
      { label: "Frukt", text: "Omkring 5 g, används till olja och bordsoliver", source: "zanetic2021" },
      { label: "Pollinering", text: "Kan inte pollinera sig själv", source: "vuletin2021" },
      { label: "Klimat", text: "Tål torka; känslig för vårkyla", source: "ioc-oblica" },
    ],
    sections: [
      {
        h2: "Oblica-olja doftar banan, tomat och grönt äpple",
        blocks: [
          { p: "I en jämförelse av fyra dalmatiska sortrena oljor var Oblica den enda som doftade banan, vid sidan av tomat och äpple. Den var också minst sträv ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))." },
          { p: "Polyfenolhalten beror på var och när oliverna plockas. Under tre skördar i Dalmatien låg oljorna mellan 185 och 760 mg/kg. Odlingar i inlandet gav ungefär dubbelt så mycket som odlingar vid kusten, där värdet halverades när frukten mognade ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))." },
        ],
      },
      {
        h2: "Odlare på Šolta ympar in en andra sort på Oblica-träden",
        blocks: [
          { p: "Oblica kan inte sätta frukt med sitt eget pollen: i en dalmatisk olivodling kom inget av dess frön från självpollinering ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))." },
          { p: "På ön Šolta ympar odlare in en gren av Levantinka på Oblica-träden. Den ympade grenen förbättrar trädets fertilitet och avkastning ([Šolta PDO, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))." },
        ],
      },
    ],
  },

  memecik: {
    title: "Memecik-olivolja: polyfenoler, smak och ursprung",
    description: "Memecik, olivsorten från Turkiets Egeiska kust: den intensiva oljan, varför polyfenolerna beror på skördedatumet, och dess bordsoliver.",
    h1: "Memecik, olivsorten från Turkiets Egeiska kust",
    lead: "Memecik är den viktigaste olivsorten längs Turkiets södra Egeiska kust, kring Aydın, İzmir och Muğla. Den står för omkring 19 % av landets olivträd. Oljan från tidig skörd är intensiv: grön mandel, grönt äpple och klippt gräs, med kraftig beska och peppar.",
    region: "Aydın och Muğla",
    flavour: "Grön mandel, grönt äpple och klippt gräs, med tydlig beska och peppar",
    notes: ["Grön mandel", "Grönt äpple", "Klippt gräs"],
    facts: [
      { label: "Ursprung", text: "Provinsen Muğla", source: "ioc-memecik" },
      { label: "Andel", text: "Omkring 19 % av Turkiets olivträd", source: "ioc-memecik" },
      { label: "Mognad", text: "Frukten mognar från mitten av november till mitten av december", source: "ioc-memecik" },
      { label: "Klimat", text: "Mycket torktålig; lämpad för obevattnade odlingar", source: "ioc-memecik" },
      { label: "Bordsoliv", text: "Skyddad som Aydın Memecik-oliver, säljs gröna, rosa och svarta", source: "pdo-aydin-table" },
    ],
    sections: [
      {
        h2: "Memeciks polyfenoler sjunker med över 90 % mellan oktober och januari",
        blocks: [
          { p: "I en olivodling nära İzmir innehöll olja från gröna Memecik-oliver plockade i mitten av oktober 615 mg/kg polyfenoler. Olja från samma träd i januari, från fullmogen frukt, innehöll 53 mg/kg. Beskan sjönk i samma takt ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))." },
          { p: "De skyddade oljorna från Milas och Aydın görs enbart av Memecik, eller av minst 95 % Memecik ([Milas PDO, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))." },
        ],
      },
      {
        h2: "Memecik har fått sitt namn efter den lilla spetsen på frukten",
        blocks: [
          { p: "Memecik har fått sitt namn efter den lilla, bröstvårtsliknande spetsen längst ut på frukten, det drag som skiljer den från andra sorter ([Aydın Memecik table olive PDO, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))." },
          { p: "Andra namn på sorten är Aşı Yeli, Tekir och Yağlık. Yağlık betyder oljig och används även för andra turkiska sorter." },
        ],
      },
    ],
  },

  cornicabra: {
    title: "Cornicabra-olivolja: polyfenoler, smak och ursprung",
    description: "Cornicabra, olivsorten från centrala Spanien: den mandeldoftande, beska oljan och en av de högsta polyfenolhalterna av alla sorter.",
    h1: "Cornicabra, olivsorten från centrala Spanien",
    lead: "Cornicabra är den viktigaste olivsorten i Kastilien-La Mancha, kring Toledo och Ciudad Real. Den är Spaniens fjärde mest planterade sort, på 225 799 ha. Oljan är fruktig, med mandel och gröna örter. Den slutar på en besk ton.",
    region: "Toledo och Ciudad Real",
    flavour: "Medel till intensiv fruktighet med mandel och gröna örter; besk eftersmak",
    notes: ["Mandel", "Gröna örter", "Besk eftersmak"],
    facts: [
      { label: "Ursprung", text: "Mora, i provinsen Toledo", source: "pdo-montes-de-toledo" },
      { label: "Odlad areal", text: "225 799 ha, 8 % av Spaniens olivodlingar (2024)", source: "esyrce2024" },
      { label: "Mognad", text: "Sen", source: "ioc-cornicabra" },
      { label: "Klimat", text: "Tål torka, frost och magra jordar", source: "ioc-cornicabra" },
      { label: "Skadegörare", text: "Extremt mottaglig för verticilliumvissne", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Cornicabra bildade näst mest polyfenoler av 44 sorter odlade sida vid sida",
        blocks: [
          { p: "I en olivodling i Córdoba där 44 sorter växte under samma förhållanden hade Cornicabra-oljan den näst högsta polyfenolhalten under tre skördar ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "I en marockansk olivodling med 13 sorter innehöll den mest av de polyfenoler som ger beska och peppar, båda säsongerna ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
          { ul: [
            { k: "Ringla över", t: "ugnsstekt lamm, vilt, baljväxter, tomatsallader." },
          ] },
        ],
      },
      {
        h2: "Olja från Montes de Toledo görs enbart av Cornicabra",
        blocks: [
          { p: "Den skyddade oljan från Montes de Toledo får bara göras av Cornicabra. År 1977 täckte sorten 99,6 % av olivodlingarna i provinsen Toledo ([Montes de Toledo PDO](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))." },
          { p: "Namnet betyder gethorn, efter den böjda, hornformade frukten." },
        ],
      },
    ],
  },

  arbosana: {
    title: "Arbosana-olivolja: polyfenoler, smak och ursprung",
    description: "Arbosana, den katalanska olivsorten för häckodlingar: polyfenolerna, varför den planteras bredvid Arbequina, och dess föräldrar.",
    h1: "Arbosana, häckodlingarnas olivsort från Katalonien",
    lead: "Arbosana är en olivsort från Penedès i Katalonien. Den är ett litet träd som bär tidigt och varje år. Odlare planterar den i häckodlingar, tätt planterade rader som plockas med maskin, i Spanien, Kalifornien och på andra håll.",
    region: "Penedès, Katalonien",
    flavour: "",
    notes: [],
    facts: [
      { label: "Ursprung", text: "Penedès, Katalonien", source: "ioc-arbosana" },
      { label: "Odlad areal", text: "16 681 ha i Spanien (2024)", source: "esyrce2024" },
      { label: "Mognad", text: "Sen", source: "ioc-arbosana" },
      { label: "Träd", text: "Litet och tätt; bär mycket tidigt, rikligt och varje år", source: "ioc-arbosana" },
      { label: "Skadegörare", text: "Mycket resistent mot påfågelsöga", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Arbosana planteras tillsammans med Arbequina i häckodlingar",
        blocks: [
          { p: "Arbequina och Arbosana är de två traditionella sorter som planteras mest i häckodlingar ([IOC:s katalog](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). De två hör till motsatta pollineringsgrupper, så de pollinerar varandra ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))." },
          { p: "[Arbequina](/se/olivsorter/arbequina) är också Arbosanas modersort. Fadersorten är troligen Vaneta, en lokal sort från samma område ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Arbosana-olja innehåller mest polyfenoler när oliverna plockas tidigt",
        blocks: [
          { p: "I en häckodling i Kalifornien innehöll Arbosana-olja upp till 420 mg/kg polyfenoler vid de tidigaste skördarna och omkring 110 mg/kg i början av december ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))." },
          { p: "I olivodlingen i Córdoba med 44 sorter, alla plockade vid samma mognadsgrad, hamnade den på 41:a plats ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
    ],
  },

  "picholine-marocaine": {
    title: "Picholine marocaine-olivolja: polyfenoler, smak och ursprung",
    description: "Picholine marocaine, oliven i de flesta av Marockos odlingar: oljan, bordsoliverna och hur den skiljer sig från fransk Picholine.",
    h1: "Picholine marocaine, Marockos olivsort",
    lead: "Picholine marocaine är Marockos viktigaste olivsort och står för de flesta av landets olivträd. Den växer från bergen till den torra södern och ger både olja och bordsoliver. Oljan är medelfruktig och balanserad, med tomat och kardon.",
    region: "Hela Marocko",
    flavour: "Medelfruktig och balanserad, med tomat, kardon och en len textur",
    notes: ["Tomat", "Kardon", "Len textur"],
    facts: [
      { label: "Andel", text: "Omkring 80 % av Marockos olivodlingar enligt IOC:s katalog; över 96 % av landets träd enligt IOC:s genomgång 2012", source: "ioc-picholine-marocaine" },
      { label: "Klimat", text: "Tål torka och värme", source: "ioc-drought" },
      { label: "Bordsoliv", text: "Används grön, halvmogen och svart", source: "ioc-picholine-marocaine" },
      { label: "Pollinering", text: "Avger rikligt med pollen; en god pollinatör", source: "ioc-picholine-marocaine" },
      { label: "Skadegörare", text: "Mycket mottaglig för påfågelsöga", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Picholine marocaine och fransk Picholine är olika sorter",
        blocks: [
          { p: "Picholine marocaine delar namn med [Picholine](/se/olivsorter/picholine) från Languedoc i Frankrike. DNA skiljer de två åt; de hör också till motsatta pollineringsgrupper ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "En DNA-studie från 2026 anger två andalusiska sorter som dess föräldrar, Gordal Sevillana och Lechín de Granada. [Cornicabra](/se/olivsorter/cornicabra) har samma två föräldrar ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Olja från Ouezzane görs enbart av Picholine marocaine",
        blocks: [
          { p: "Den skyddade oljan från Ouezzane i norra Marocko får bara göras av Picholine marocaine. Den måste innehålla minst 200 mg/kg polyfenoler ([Ouezzane IG, 2013](https://www.wipo.int/wipolex/fr/text/580719))." },
          { p: "Oljan förblir flytande ned till −12 °C ([IOC:s katalog](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))." },
        ],
      },
    ],
  },

  cobrancosa: {
    title: "Cobrançosa-olivolja: polyfenoler, smak och ursprung",
    description: "Cobrançosa, olivsorten från Trás-os-Montes: den gröna, peppriga oljan och polyfenolerna, bland de högsta av Portugals sorter.",
    h1: "Cobrançosa, olivsorten från norra Portugal",
    lead: "Cobrançosa är en olivsort från Trás-os-Montes i nordöstra Portugal och odlas i dag i hela landet. Oljan är grön och fruktig, med tomat, kål och grönt äpple. Beskan är medelstark och pepparn tydlig.",
    region: "Trás-os-Montes",
    flavour: "Grön fruktighet med tomat, kål och grönt äpple; medelstark beska och peppar",
    notes: ["Tomat", "Kål", "Grönt äpple"],
    facts: [
      { label: "Ursprung", text: "Trás-os-Montes, nordöstra Portugal", source: "oliveira2025" },
      { label: "Mognad", text: "Medeltidig; omkring två veckor efter Galega", source: "ferro2020" },
      { label: "Oljeutbyte", text: "18–22 % av fruktens vikt", source: "oliveira2025" },
      { label: "Klimat", text: "Tål värme och kyla; känslig för torka och salt", source: "ioc-portugal2012" },
      { label: "Träd", text: "Ger stora skördar och pollinerar sig själv", source: "ioc-portugal2012" },
    ],
    sections: [
      {
        h2: "Cobrançosa hade mest polyfenoler av 7 portugisiska sorter",
        blocks: [
          { p: "I laboratoriepressade oljor från Trás-os-Montes och Beira Interior innehöll Cobrançosa omkring 700 mg/kg polyfenoler, mest av 7 testade portugisiska sorter. Den hade också den kraftigaste gröna fruktigheten ([Oliveira, masteruppsats](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))." },
          { ul: [
            { k: "Ringla över", t: "grillad fisk, saltad torsk, tomatsallader, bladgrönsaker." },
          ] },
        ],
      },
      {
        h2: "Cobrançosa blandas med Galega i Portugals skyddade oljor",
        blocks: [
          { p: "Olja från Ribatejo måste innehålla minst 55 % [Galega](/se/olivsorter/galega) och högst 45 % Cobrançosa ([Ribatejo PDO](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))." },
          { p: "På en gård i Alentejo plockades Cobrançosa två veckor efter Galega, med nästan dubbelt så stora frukter ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))." },
        ],
      },
    ],
  },

  chemlali: {
    title: "Chemlali-olivolja: polyfenoler, smak och ursprung",
    description: "Chemlali, olivsorten från Sfax och större delen av Tunisien: den milda oljan, den lilla frukten och olivskogen i Sfax.",
    h1: "Chemlali, olivsorten från Sfax",
    lead: "Chemlali är Tunisiens viktigaste olivsort, på 56 % av landets olivmark. Den kommer från Sfax. Den växer i hela mellersta och södra Tunisien, där den tål torka, värme och salt. Frukten väger omkring 1 g. Oljan är fruktig och mild, med grön mandel.",
    region: "Sfax, mellersta Tunisien",
    flavour: "Fruktig och mild, med grön mandel och ibland tomat",
    notes: ["Grön mandel", "Tomat"],
    facts: [
      { label: "Andel", text: "56 % av Tunisiens olivmark och 69 % av dess olivträd", source: "ioc-chemlali" },
      { label: "Mognad", text: "Tidig; plockas från oktober", source: "ioc-chemlali" },
      { label: "Frukt", text: "Omkring 1 g, bland de minsta av alla sorter", source: "zarrouk2009" },
      { label: "Klimat", text: "Tål torka, värme och salt", source: "ioc-chemlali" },
      { label: "Skadegörare", text: "Extremt mottaglig för verticilliumvissne", source: "ioc-chemlali" },
    ],
    sections: [
      {
        h2: "Chemlali växer i olivskogen i Sfax, 17 träd per hektar",
        blocks: [
          { p: "Kring Sfax växer Chemlali-träd obevattnade med 24 m mellanrum, omkring 17 träd per hektar. Planteringen kallas olivskogen i Sfax ([IOC:s katalog](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))." },
          { p: "Sorten är förälder till andra sorter: en DNA-studie från 2026 anger den som förälder till israeliska Barnea och till sex egyptiska sorter ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Chemlali-olja från oktoberskörd innehöll 730 till 890 mg/kg polyfenoler",
        blocks: [
          { p: "I en olivodling i mellersta Tunisien, plockad i oktober, innehöll Chemlali-olja 730 till 890 mg/kg polyfenoler ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))." },
          { p: "Den skyddade oljan från Monastir, på Tunisiens östkust, måste innehålla minst 98 % Chemlali ([Monastir IP, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))." },
        ],
      },
    ],
  },

  tsounati: {
    title: "Tsounati-olivolja: polyfenoler, smak och ursprung",
    description: "Tsounati, bergsoliven från västra Kreta: den sena skörden, köldtåligheten och oljan.",
    h1: "Tsounati, Kretas bergsoliv",
    lead: "Tsounati är en olivsort från västra Kreta och södra Peloponnesos, även kallad Mastoidis och, i Lakonien, Athinolia. Den tål kyla, så på Kreta växer den högre upp än Koroneiki. Oliverna plockas sent, från slutet av december.",
    region: "Västra Kreta",
    flavour: "Fruktig, med fruktig olivarom; mild beska och peppar",
    notes: [],
    facts: [
      { label: "Andel", text: "15–20 % av Greklands olivodlingar, enligt IOC:s uppskattning", source: "ioc-tsounati" },
      { label: "Mognad", text: "Sen; plockas från slutet av december, i bergen fram till april", source: "pdo-selino" },
      { label: "Klimat", text: "Tål kyla; känslig för värme", source: "ioc-tsounati" },
      { label: "Bordsoliv", text: "Används grön och som saltade svarta oliver", source: "ioc-tsounati" },
      { label: "Skadegörare", text: "Extremt mottaglig för verticilliumvissne", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Tsounati växer över 500 m på Kreta, där Koroneiki tar slut",
        blocks: [
          { p: "I Selino på västra Kreta odlas [Koroneiki](/se/olivsorter/koroneiki) upp till omkring 500 m. Högre upp planterar odlarna Tsounati eftersom den tål kylan ([Selino PDO, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))." },
          { p: "Skörden börjar i slutet av december, gör uppehåll under de kallaste veckorna och slutar i april. Selinos skyddade olja består av minst 60 % Tsounati och högst 40 % Koroneiki." },
        ],
      },
      {
        h2: "Grekiska oljor sålda som Athinolia innehåller i genomsnitt mer polyfenoler än Koroneiki",
        blocks: [
          { p: "Mätt med NMR, en metod som räknar specifika polyfenoler, hade grekiska oljor sålda som Athinolia ett genomsnitt på 585 mg/kg. Koroneiki-oljor hade i genomsnitt 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))." },
          { p: "IOC:s uppslag om Tsounati noterar att Kreta har många olivträd som är tusentals år gamla och fortfarande bär frukt ([IOC:s katalog](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))." },
        ],
      },
    ],
  },

  taggiasca: {
    title: "Taggiasca-olivolja: polyfenoler, smak och ursprung",
    description: "Taggiasca, olivsorten från Ligurien: den milda oljan med mandelsmak, polyfenolerna enligt publicerade studier och det DNA den delar med Frantoio.",
    h1: "Taggiasca, olivsorten från Ligurien",
    lead: "Taggiasca är den viktigaste olivsorten i västra Ligurien, kusten mellan Savona och den franska gränsen. Den ger både olja och bordsoliver. Oljan smakar färsk mandel, med lite gräs och kronärtskocka. Beskan och pepparn är lätta.",
    region: "Västra Ligurien",
    flavour: "Färsk mandel, med lite gräs och kronärtskocka; lätt beska och peppar",
    notes: ["Färsk mandel", "Gräs", "Kronärtskocka"],
    facts: [
      { label: "Andel", text: "Omkring 90 % av olivträden i provinsen Imperia", source: "rellini2022" },
      { label: "Mognad", text: "Sen och långsam; plockas från november till februari", source: "italia-taggiasca" },
      { label: "Träd", text: "Höga, jämna skördar; pollinerar sig delvis själv", source: "oleadb-taggiasca" },
      { label: "Klimat", text: "Känslig för frost", source: "pgi-taggiasche" },
      { label: "Skadegörare", text: "Mottaglig för olivflugan, påfågelsöga och olivknöl", source: "liguria2006" },
    ],
    sections: [
      {
        h2: "Nästan all Riviera Ligure-olja kommer från Taggiasca",
        blocks: [
          { p: "Riviera Ligure är Liguriens skyddade olja. Ett genomsnittligt år pressas nästan all av Taggiasca ([Riviera Ligure PDO, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). Odlarna där skördar av tradition till sent på säsongen, vilket gör oljan mildare." },
          { ul: [{ k: "Rå", t: "pesto, sallader, ångad fisk." }, { k: "Matlagning och bakning", t: "grönsaker, marinader, kakor." }] },
        ],
      },
      {
        h2: "Taggiasca och Frantoio har samma DNA",
        blocks: [
          { p: "2 DNA-studier av italienska oliver kunde inte skilja Taggiasca från [Frantoio](/se/olivsorter/frantoio), Toscanas viktigaste oljeoliv ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283); [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). I Ligurien har oliven fått sitt namn efter orten Taggia, där benediktinmunkar planterade de första träden på 900-talet ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
      {
        h2: "Taggiascas bordsoliver har ett eget skyddat namn sedan 2025",
        blocks: [
          { p: "Olive taggiasche liguri är Taggiasca-oliver som odlas i Ligurien och lagras i saltlake i minst 45 dagar. De smakar sött med en lätt beska, och fruktköttet släpper lätt från kärnan ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
    ],
  },
  carolea: {
    title: "Carolea-olivolja: polyfenoler, smak och ursprung",
    description: "Carolea, Kalabriens viktigaste olivsort: den gräsiga oljan, bordsoliverna och Lametia-oljan som görs nästan helt av den.",
    h1: "Carolea, olivsorten från Kalabrien",
    lead: "Carolea är Kalabriens viktigaste olivsort, på mer än 50 000 ha, mest kring Catanzaro. Den ger både olja och bordsoliver. Oljan är medelfruktig och gräsig, med kronärtskocka och färsk mandel. Beskan och pepparn är milda.",
    region: "Lamezia-slätten, Kalabrien",
    flavour: "Gräsig, med kronärtskocka och färsk mandel; mild beska och peppar",
    notes: ["Gräs", "Kronärtskocka", "Färsk mandel"],
    facts: [
      { label: "Odlad areal", text: "Mer än 50 000 ha", source: "ioc-carolea" },
      { label: "Mognad", text: "Sen; plockas i november och december", source: "pdo-lametia" },
      { label: "Oljeutbyte", text: "18–22 % av fruktens vikt", source: "ioc-carolea" },
      { label: "Klimat", text: "Tål kyla och torka", source: "ioc-carolea" },
      { label: "Skadegörare", text: "Mottaglig för olivflugan", source: "ioc-carolea" },
    ],
    sections: [
      {
        h2: "Lametia-olja måste innehålla minst 90 % Carolea",
        blocks: [
          { p: "Den skyddade oljan Lametia, från slätten kring Lamezia Terme, måste innehålla minst 90 % Carolea. Resten kommer från träd som planterats bland Carolea-träden för att pollinera dem ([Lametia PDO, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))." },
          { p: "Samma regler anger att sorten uppstod nära Nicastro, i dag en del av Lamezia Terme. Därifrån kommer ett annat av dess namn, Nicastrese." },
        ],
      },
      {
        h2: "Caroleas polyfenoler är högst tidigt på säsongen",
        blocks: [
          { p: "Kalabrisk Carolea-olja från en novemberskörd innehöll 716 mg/kg polyfenoler. Decemberskörden gav 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))." },
          { p: "Kommersiella Carolea-oljor i den italienska databasen över sortrena oljor låg mellan 218 och 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))." },
        ],
      },
    ],
  },

  maurino: {
    title: "Maurino-olivolja: polyfenoler, smak och ursprung",
    description: "Maurino, Toscanas pollinatör: varför den planteras bland Frantoio, Leccino och Moraiolo, dess olja och dess polyfenoler.",
    h1: "Maurino, Toscanas pollinatör",
    lead: "Maurino är en olivsort från Toscana, en av regionens fem mest planterade. Odlare planterar den bland Frantoio, Leccino och Moraiolo eftersom den pollinerar alla tre. Oljan är grön och fruktig, med färsk mandel, gräs och kronärtskocka. Beskan och pepparn är medelstarka.",
    region: "Toscana",
    flavour: "Grön fruktighet med färsk mandel, gräs och kronärtskocka; medelstark beska och peppar",
    notes: ["Färsk mandel", "Gräs", "Kronärtskocka"],
    facts: [
      { label: "Mognad", text: "Tidig", source: "ioc-maurino" },
      { label: "Oljeutbyte", text: "Lågt, 13–16 % av fruktens vikt", source: "ioc-maurino" },
      { label: "Träd", text: "Låg växtkraft; bär tidigt, rikligt och varje år", source: "ioc-maurino" },
      { label: "Pollinering", text: "Behöver andra sorter; pollinerar Frantoio, Leccino och Moraiolo", source: "saumitou2017" },
      { label: "Skadegörare", text: "Står emot påfågelsöga och olivknöl", source: "ioc-maurino" },
    ],
    sections: [
      {
        h2: "Maurino pollinerar Frantoio, Leccino och Moraiolo",
        blocks: [
          { p: "Olivsorter delas in i två pollineringsgrupper: en blomma sätter bara frukt med pollen från den andra gruppen. [Frantoio](/se/olivsorter/frantoio), [Leccino](/se/olivsorter/leccino) och [Moraiolo](/se/olivsorter/moraiolo) hör alla till den första gruppen. Maurino hör till den andra, så den kan pollinera alla tre ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "IOC listar den först bland pollinatörerna för Moraiolo och för Leccino ([IOC, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))." },
        ],
      },
      {
        h2: "Maurino är en av få gamla italienska sorter som passar i häckodlingar",
        blocks: [
          { p: "Maurino bär tidigt och ger skörd varje år på ett träd med låg växtkraft. I en häckodling i Umbrien, planterad med omkring 1 480 träd per hektar, gav den fler oliver per träd under sitt fjärde år än Leccino och [Arbequina](/se/olivsorter/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))." },
        ],
      },
    ],
  },
};
