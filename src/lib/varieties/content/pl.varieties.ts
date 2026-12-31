// Per-variety Polish text for the olive variety atlas, translated from
// en.varieties.ts (round 10). Facts that carry a number or a claim about the
// tree name their source (keys of SOURCES in ../data.ts). ATTIMO lab values in
// prose change every harvest: see ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Oliwa Coratina: polifenole, smak i pochodzenie",
    description: "Coratina, oliwka z Apulii: jej smak, zakres polifenoli z opublikowanych badań i każda oliwa z odmiany Coratina w Indeksie Polifenoli z wynikami z laboratorium.",
    h1: "Coratina, gorzka i pieprzna oliwka z Apulii",
    lead: "Coratina to odmiana oliwek z płaskowyżu Murgia w Apulii, na południu Włoch. Jej oliwa należy do najbardziej gorzkich i pieprznych spośród wszystkich odmian, bo zawiera więcej polifenoli niż większość z nich: we włoskiej krajowej bazie danych oliw jednoodmianowych Coratina ma najwyższą średnią spośród włoskich odmian w tym atlasie.",
    region: "Płaskowyż Murgia, Apulia",
    flavour: "Gorzka i pieprzna, z nutą zielonego pomidora, karczocha i świeżo skoszonej trawy",
    notes: ["Zielony pomidor", "Karczoch", "Świeżo skoszona trawa"],
    facts: [
      { label: "Powierzchnia upraw", text: "Około 70 000 ha w Apulii, w większości w prowincji Bari", source: "ioc-coratina" },
      { label: "Dojrzewanie", text: "Późne, rozłożone na kilka tygodni", source: "ioc-coratina" },
      { label: "Wydajność oliwy", text: "20–23% masy owoców, zależnie od terminu zbioru", source: "ioc-coratina" },
      { label: "Drzewo", text: "Słaba do średniej siła wzrostu, niska samopłodność", source: "ioc-coratina" },
      { label: "Szkodniki i klimat", text: "Znosi zimno; bardzo podatna na muszkę oliwkową", source: "ioc-coratina" },
      { label: "Inne nazwy", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Coratina smakuje gorzko i pieprznie dzięki polifenolom",
        blocks: [
          { p: "Nazwa Coratina pochodzi od Corato, miasta na płaskowyżu Murgia na północny zachód od Bari. Jej oliwa smakuje zielonym pomidorem, karczochem i świeżo skoszoną trawą, z wyraźną goryczą i pieprznym drapaniem w gardle." },
          { p: "Oba odczucia pochodzą od polifenoli. Oleokantal wywołuje drapanie w gardle. Oleaceina i pokrewne związki dają gorycz." },
          { p: "W jednym hiszpańskim sadzie, gdzie odmiany rosły obok siebie przez trzy sezony, Coratina wytworzyła więcej polifenoli niż odmiany [Koroneiki](/pl/odmiany-oliwek/koroneiki), [Chétoui](/pl/odmiany-oliwek/chetoui), [Frantoio](/pl/odmiany-oliwek/frantoio), [Arbequina](/pl/odmiany-oliwek/arbequina) i [Picual](/pl/odmiany-oliwek/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Oliwa Coratina na surowo, do potraw, które uniosą jej gorycz",
        blocks: [
          { ul: [
            { k: "Na surowo", t: "grillowane warzywa, bruschetta, zupy z fasoli i soczewicy, stek." },
            { k: "Do gotowania", t: "można na niej gotować. Wysoka temperatura rozkłada część polifenoli, więc najwięcej zachowuje oliwa na surowo." },
            { k: "Świeżość", t: "gorycz i pieprzność są najsilniejsze w pierwszych miesiącach po październikowym zbiorze. Z wiekiem oliwy łagodnieją." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina to Coratina z wczesnego zbioru z Apulii",
        blocks: [
          { p: "[ATTIMO Coratina](/pl/product/coratina) jest zbierana na zielono w październiku i tłoczona w ciągu kilku godzin. Jej zbiór 2026/27 miał 1 094 mg/kg polifenoli ogółem według IOC Method 2 ([raport z laboratorium](/pl/certyfikaty/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Oliwa Peranzana: polifenole, smak i pochodzenie",
    description: "Peranzana, oliwka z północnej Apulii: jej smak, pochodzenie i oliwy z odmiany Peranzana w Indeksie Polifenoli z wynikami z laboratorium.",
    h1: "Peranzana, lekka i owocowa oliwka z północnej Apulii",
    lead: "Peranzana to odmiana oliwek z równiny Tavoliere wokół San Severo i Foggii, na północy Apulii. Daje lekką, owocową oliwę z nutami białych owoców i prażonego migdała.",
    region: "Równina Tavoliere, północna Apulia",
    flavour: "Lekka i owocowa: białe owoce, chrupka sałata i prażony migdał, z łagodnym, pieprznym finiszem",
    notes: ["Białe owoce", "Chrupka sałata", "Prażony migdał"],
    facts: [
      { label: "Powierzchnia upraw", text: "5 000–6 000 ha w Apulii, głównie w północno-zachodniej części prowincji Foggia", source: "ioc-peranzana" },
      { label: "Inne nazwy", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "Gdzie indziej", text: "Na Sardynii ten sam genotyp rośnie jako Bosana, główna odmiana wyspy", source: "ioc-peranzana" },
      { label: "Wydajność oliwy", text: "Około 15% masy owoców", source: "ioc-peranzana" },
      { label: "Drzewo", text: "Średnia siła wzrostu, późno zaczyna owocować, prawie samobezpłodna", source: "ioc-peranzana" },
      { label: "Oliwka stołowa", text: "Przetwarzana też na oliwki stołowe, sprzedawane jako Peranzana Alta Daunia", source: "speranza2022" },
    ],
    sections: [
      {
        h2: "Peranzana nazywa się też Provenzale, od pochodzenia z Prowansji",
        blocks: [
          { p: "Peranzana rośnie w okolicach San Severo, na północy Apulii, gdzie nazywa się ją też Provenzale, od jej pochodzenia z francuskiej Prowansji. Uprawia się ją zarówno na oliwę, jak i na oliwki stołowe." },
          { p: "Równina Tavoliere leży między półwyspem Gargano na wschodzie a Górami Daunijskimi na zachodzie. Lata są tu długie, gorące i suche." },
        ],
      },
      {
        h2: "Oliwa Peranzana na co dzień, na surowo i do gotowania",
        blocks: [
          { ul: [
            { k: "Na surowo", t: "sałatki, surowa ryba i tatar, świeży makaron." },
            { k: "Do gotowania", t: "marynowane warzywa, pieczony kurczak, ryba z piekarnika." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana pochodzi z małego rodzinnego gaju w północnej Apulii",
        blocks: [
          { p: "[ATTIMO Peranzana](/pl/product/peranzana) jest zbierana na zielono na początku października i tłoczona w ciągu kilku godzin. Jej zbiór 2026/27 miał 598 mg/kg polifenoli ogółem według IOC Method 2 ([raport z laboratorium](/pl/certyfikaty/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Oliwa Frantoio: polifenole, smak i pochodzenie",
    description: "Frantoio, klasyczna oliwka Toskanii: jej smak, zakres polifenoli z opublikowanych badań i miejsca, gdzie rośnie dziś.",
    h1: "Frantoio, klasyczna oliwka Toskanii",
    lead: "Frantoio to główna odmiana oliwek na oliwę w Toskanii. Plantatorzy sadzą ją dziś w regionach oliwnych na całym świecie. Jej oliwa jest ziołowa i zrównoważona, ze świeżo skoszoną trawą, zielonym jabłkiem i lekko pieprznym finiszem.",
    region: "Toskania",
    flavour: "Ziołowa i zrównoważona, ze świeżo skoszoną trawą, zielonym jabłkiem i lekko pieprznym finiszem",
    notes: ["Świeżo skoszona trawa", "Zielone jabłko", "Lekki pieprz"],
    facts: [
      { label: "Gdzie rośnie", text: "Toskania, Umbria, Liguria i Apulia, pod lokalnymi nazwami, np. Correggiolo; także regiony oliwne na całym świecie", source: "ioc-frantoio" },
      { label: "Dojrzewanie", text: "Średnie do późnego, rozłożone na kilka tygodni", source: "ioc-frantoio" },
      { label: "Wydajność oliwy", text: "Około 18% masy owoców", source: "ioc-frantoio" },
      { label: "Drzewo", text: "Silny wzrost, wysokie i regularne plony, wysoka samopłodność", source: "ioc-frantoio" },
      { label: "Szkodniki i klimat", text: "Podatna na pawie oczko, raka oliwki i muszkę oliwkową; średnio podatna na zimno", source: "ioc-frantoio" },
    ],
    sections: [
      {
        h2: "Frantoio daje zrównoważoną oliwę, która pasuje do większości potraw",
        blocks: [
          { p: "Oliwa Frantoio jest ziołowa i lekko owocowa, z goryczą i pieprznym finiszem w dobrych proporcjach. Nadaje się zarówno na surowo, jak i do gotowania: do sałatek, grillowanej ryby, warzyw, zup i chleba." },
        ],
      },
      {
        h2: "Klasyczna oliwa toskańska łączy Frantoio z odmianami Leccino i Moraiolo",
        blocks: [
          { p: "W toskańskich gajach często rosną razem trzy odmiany, zbierane i tłoczone wspólnie. Każda wnosi coś do mieszanki:" },
          { ul: [
            { k: "Frantoio", t: "ziołowy, zrównoważony rdzeń." },
            { k: "[Leccino](/pl/odmiany-oliwek/leccino)", t: "łagodniejszą, delikatniejszą oliwę." },
            { k: "[Moraiolo](/pl/odmiany-oliwek/moraiolo)", t: "gorycz i pieprzność." },
          ] },
          { p: "Jako oliwa jednoodmianowa Frantoio pokazuje własny profil trawy i zielonego jabłka, bez złagodzenia, które wnosi Leccino." },
        ],
      },
    ],
  },

  leccino: {
    title: "Oliwa Leccino: polifenole, smak i pochodzenie",
    description: "Leccino, łagodna oliwka z Toskanii: jej smak, zakres polifenoli z opublikowanych badań i powody, dla których sadzi się ją na całym świecie.",
    h1: "Leccino, łagodna i łatwo przystosowująca się oliwka z Toskanii",
    lead: "Leccino to odmiana oliwek z Toskanii, która daje łagodną, gładką oliwę ze świeżym migdałem i lekką owocowością. Plantatorzy sadzą ją daleko poza Toskanią, bo drzewo co roku obficie owocuje. Jest też odporna na bakterię Xylella, która stoi za zamieraniem drzew oliwnych na południu Apulii.",
    region: "Toskania",
    flavour: "Łagodna i gładka, ze świeżym migdałem, lekkimi owocami i delikatną słodyczą",
    notes: ["Świeży migdał", "Lekkie owoce", "Delikatna słodycz"],
    facts: [
      { label: "Gdzie rośnie", text: "Toskania i duża część środkowych Włoch; w ostatnich latach sadzona też w Umbrii, Apulii i w krajach, które niedawno zaczęły uprawiać oliwki", source: "ioc-leccino" },
      { label: "Dojrzewanie", text: "Wczesne", source: "ioc-leccino" },
      { label: "Wydajność oliwy", text: "Około 18% masy owoców", source: "ioc-leccino" },
      { label: "Drzewo", text: "Silny wzrost, wysokie i regularne plony; samobezpłodna, więc do zapylenia potrzebuje innej odmiany w pobliżu", source: "ioc-leccino" },
      { label: "Szkodniki i klimat", text: "Umiarkowanie odporna na zimno i werticiliozę; umiarkowanie podatna na muszkę oliwkową", source: "ioc-leccino" },
      { label: "Xylella", text: "Odporna na Xylella fastidiosa, bakterię, która stoi za zamieraniem drzew oliwnych na południu Apulii", source: "surano2023" },
    ],
    sections: [
      {
        h2: "Oliwa Leccino jest łagodna: delikatna gorycz, powściągliwa pieprzność",
        blocks: [
          { p: "Leccino daje miękką oliwę ze świeżym migdałem i lekkimi owocami. Gorycz jest delikatna, a pieprzność powściągliwa, więc oliwa podkreśla danie, nie dominując go." },
          { ul: [
            { k: "Pasuje do", t: "ryb, warzyw na parze, lekkich sosów, wypieków." },
            { k: "Polifenole", t: "mniej niż w odmianach Frantoio i Coratina, chyba że oliwki zbiera się wcześnie." },
          ] },
        ],
      },
      {
        h2: "Leccino łagodzi klasyczną toskańską mieszankę",
        blocks: [
          { p: "W Toskanii Leccino tłoczy się zwykle razem z odmianami [Frantoio](/pl/odmiany-oliwek/frantoio) i [Moraiolo](/pl/odmiany-oliwek/moraiolo). Wnosi do mieszanki łagodną, okrągłą stronę." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Oliwa Moraiolo: polifenole, smak i pochodzenie",
    description: "Moraiolo, oliwka Toskanii i Umbrii: jej gorzki, pieprzny smak, zakres polifenoli z opublikowanych badań i jej miejsce w oliwach regionu.",
    h1: "Moraiolo, gorzka i pieprzna oliwka Toskanii i Umbrii",
    lead: "Moraiolo to odmiana oliwek ze wzgórz Toskanii i Umbrii. Jej oliwa jest mocno pieprzna i gorzka, ze świeżym karczochem i zielonym liściem.",
    region: "Umbria i wzgórza Toskanii",
    flavour: "Pieprzna i gorzka, ze świeżym karczochem, zielonym liściem i długą, gorzką końcówką",
    notes: ["Świeży karczoch", "Zielony liść", "Długa gorycz"],
    facts: [
      { label: "Pochodzenie", text: "Toskania", source: "muzzalupo2012" },
      { label: "Drzewo", text: "Średnia siła wzrostu, uprawiana na oliwę", source: "muzzalupo2012" },
      { label: "Inne nazwy", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Moraiolo wnosi gorycz i pieprzność do oliw środkowych Włoch",
        blocks: [
          { p: "W środkowych Włoszech Moraiolo rośnie obok odmian [Frantoio](/pl/odmiany-oliwek/frantoio) i [Leccino](/pl/odmiany-oliwek/leccino). Leccino jest łagodna, Frantoio zrównoważona, a Moraiolo gorzka i pieprzna. To ona nadaje intensywność wielu oliwom z Umbrii i Toskanii." },
          { p: "W jednym sadzie w regionie Marche, gdzie 11 odmian rosło i było tłoczonych w tych samych warunkach, oliwa Moraiolo miała najwięcej oleokantalu, związku odpowiedzialnego za pieprzne drapanie w gardle ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "Jednoodmianowa Moraiolo to intensywna oliwa na surowo",
        blocks: [
          { ul: [
            { k: "Na surowo", t: "zupy z fasoli, grillowane mięso, bruschetta, gorzkie warzywa liściaste." },
            { k: "Świeżość", t: "jak każda intensywna oliwa, jest najmocniejsza w miesiącach po jesiennym zbiorze." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Oliwa Nocellara del Belice: polifenole, smak i pochodzenie",
    description: "Nocellara del Belice, oliwka z zachodniej Sycylii: jej smak, wyniki polifenoli i podwójne życie jako oliwka stołowa.",
    h1: "Nocellara del Belice, owocowa oliwka z zachodniej Sycylii",
    lead: "Nocellara del Belice to odmiana oliwek z doliny Belice na zachodniej Sycylii. Jej oliwa jest owocowa i okrągła, z zielonym migdałem, świeżymi ziołami i dojrzałym pomidorem.",
    region: "Dolina Belice, zachodnia Sycylia",
    flavour: "Owocowa i okrągła, z zielonym migdałem, świeżymi ziołami i dojrzałym pomidorem",
    notes: ["Zielony migdał", "Świeże zioła", "Dojrzały pomidor"],
    facts: [
      { label: "Gdzie rośnie", text: "Głównie dolina Belice na zachodniej Sycylii", source: "ioc-nocellara" },
      { label: "Dojrzewanie", text: "Późne", source: "ioc-nocellara" },
      { label: "Wydajność oliwy", text: "18–19% masy owoców", source: "ioc-nocellara" },
      { label: "Drzewo", text: "Średnia siła wzrostu, samobezpłodna", source: "ioc-nocellara" },
      { label: "Szkodniki i klimat", text: "Podatna na suszę; bardzo podatna na muszkę oliwkową, pawie oczko i raka oliwki", source: "ioc-nocellara" },
      { label: "Oliwka stołowa", text: "Jędrny, chrupiący miąższ, dobrze nadaje się na zielone oliwki stołowe", source: "ioc-nocellara" },
    ],
    sections: [
      {
        h2: "Nocellara to odmiana na oliwę i jedna z najbardziej znanych sycylijskich oliwek stołowych",
        blocks: [
          { p: "Duże, jasnozielone oliwki sprzedawane w delikatesach jako oliwki sycylijskie to często Nocellara del Belice. Oliwa ma ten sam charakter: hojna i owocowa, z goryczą wystarczającą, by pokazać, że to poważna oliwa." },
        ],
      },
      {
        h2: "Oliwa Nocellara tam, gdzie oliwa ma pasować do potrawy",
        blocks: [
          { ul: [
            { k: "Na surowo", t: "ryby, sałatki, świeży makaron, mozzarella." },
            { k: "Do gotowania", t: "warzywa z piekarnika, ryby, sosy pomidorowe." },
          ] },
        ],
      },
      {
        h2: "ATTIMO sprzedawało oliwę Nocellara del Belice ze zbioru 2025/26",
        blocks: [
          { p: "ATTIMO Nocellara 2025/26 miała 400 mg/kg polifenoli ogółem według IOC Method 1. Własna metoda laboratorium wykazała 137 mg/kg oleokantalu i 209 mg/kg oleaceiny ([raport z laboratorium](/pl/certyfikaty/nocellara-2526-hplc-2025-11)). Jest wyprzedana i nie wróci do sprzedaży." },
        ],
      },
    ],
  },

  picholine: {
    title: "Oliwa Picholine: polifenole, smak i pochodzenie",
    description: "Picholine, oliwka z Nîmes i południowej Francji: jej smak, wyniki oleokantalu z opublikowanych badań i oliwy z odmiany Picholine w Indeksie Polifenoli.",
    h1: "Picholine, żywa i trawiasta oliwka z południowej Francji",
    lead: "Picholine to odmiana oliwek z departamentu Gard, wokół Nîmes w Langwedocji. To główna odmiana oliwy z chronioną nazwą pochodzenia z Nîmes. Jej oliwa jest żywa i trawiasta, z zielonym jabłkiem, karczochem i czystym, pieprznym finiszem.",
    region: "Gard, Langwedocja i Prowansja",
    flavour: "Żywa i trawiasta, z zielonym jabłkiem, karczochem i czystym, pieprznym finiszem",
    notes: ["Trawa", "Zielone jabłko", "Karczoch"],
    facts: [
      { label: "Region pochodzenia", text: "Gard, wokół Nîmes, gdzie pierwotnie nazywano ją Collias", source: "culture2020" },
      { label: "Nazwa", text: "Być może od braci Picholini, którzy w XVIII wieku opracowali metodę konserwowania oliwek w okolicach Collias", source: "culture2020" },
      { label: "Oliwa z chronioną nazwą", text: "Huile d'olive de Nîmes AOP musi zawierać co najmniej 70% odmiany Picholine", source: "culture2020" },
      { label: "Dojrzewanie", text: "Od grudnia do stycznia w departamencie Gard", source: "grab2013" },
      { label: "Inne nazwy", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "Picholine to oliwka stołowa i odmiana na oliwę",
        blocks: [
          { p: "Smukłe zielone oliwki podawane we Francji do aperitifu to zwykle Picholine. Tłoczone na oliwę, te same owoce dają żywą, ziołową oliwę z umiarkowaną goryczą i pieprznością." },
          { p: "Żadne znalezione przez nas badanie nie podaje zakresu polifenoli ogółem dla odmiany Picholine uprawianej we Francji. Dwuletnie badanie odmiany Picholine du Languedoc uprawianej w Maroku wykazało 70–156 mg/kg oleokantalu i 82–139 mg/kg oleaceiny ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
        ],
      },
      {
        h2: "Picholine pasuje do kuchni południowej Francji",
        blocks: [
          { ul: [
            { k: "Na surowo", t: "sałatka nicejska, świeży kozi ser, grillowana ryba." },
            { k: "Do gotowania", t: "ratatouille, warzywa, ryby." },
          ] },
          { p: "Picholine marocaine, główna oliwka Maroka, to mimo nazwy inna odmiana." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Oliwa Koroneiki: polifenole, smak i pochodzenie",
    description: "Koroneiki, główna oliwka Grecji: jej smak, polifenole w 2 649 greckich oliwach i każda oliwa z odmiany Koroneiki w Indeksie Polifenoli z wynikami z laboratorium.",
    h1: "Koroneiki, mała oliwka, z której powstaje większość greckiej oliwy",
    lead: "Koroneiki to główna odmiana oliwek w Grecji, uprawiana na Peloponezie i Krecie na co najmniej połowie greckich terenów oliwnych. Jej małe owoce dają intensywną oliwę: owocową, gorzką i pieprzną, z zielonymi ziołami.",
    region: "Mesenia (Peloponez) i Kreta",
    flavour: "Intensywnie owocowa, gorzka i pieprzna, z zielonymi ziołami i czasem nutą owoców tropikalnych",
    notes: ["Zielone zioła", "Owoce tropikalne", "Pieprz"],
    facts: [
      { label: "Powierzchnia upraw", text: "50–60% greckich terenów oliwnych, głównie na Krecie i Peloponezie", source: "ioc-koroneiki" },
      { label: "Udział w greckiej oliwie", text: "Około 70% greckiej oliwy, według szacunku z największego badania greckich oliw", source: "diamantakos2021" },
      { label: "Dojrzewanie", text: "Wczesne do średniego", source: "ioc-koroneiki" },
      { label: "Drzewo", text: "Średnia siła wzrostu, małe owoce, wysokie i regularne plony; sadzona też w gajach szpalerowych", source: "ioc-koroneiki" },
      { label: "Szkodniki i klimat", text: "Znosi suszę; wrażliwa na zimno; odporna na pawie oczko; bardzo podatna na raka oliwki", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "Koroneiki równoważy gorycz owocowością",
        blocks: [
          { p: "Oliwki Koroneiki są małe. Ich oliwa jest gorzka i pieprzna, z owocowością pod spodem, która nadaje jej okrągłość: zielone zioła, a w niektórych zbiorach nuta owoców tropikalnych." },
          { p: "Uprawiana obok 43 innych odmian w jednym hiszpańskim sadzie, Koroneiki wytworzyła więcej oleokantalu i oleaceiny, dwóch najlepiej zbadanych polifenoli oliwy, niż odmiany Coratina, Frantoio czy Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Oliwy Koroneiki mają od prawie zera do ponad 2 600 mg/kg polifenoli",
        blocks: [
          { p: "W 2 649 greckich oliwach Koroneiki zmierzonych metodą NMR średnia wyniosła 434 mg/kg, a pojedyncze oliwy miały od niemal zera do 2 637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Dużą część tego rozrzutu wyjaśnia termin zbioru, bo polifenoli ubywa w miarę dojrzewania oliwek." },
          { ul: [
            { k: "Na surowo", t: "sałatka grecka, grillowana ryba, jagnięcina, fasola." },
            { k: "Czego szukać", t: "daty zbioru i raportu z laboratorium z polifenolami." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Oliwa Manaki: polifenole, smak i pochodzenie",
    description: "Manaki, oliwka z Koryntii, Argolidy i Arkadii: jej delikatna, kwiatowa oliwa i polifenole w 261 greckich oliwach.",
    h1: "Manaki, delikatna i kwiatowa oliwka z Peloponezu",
    lead: "Manaki to odmiana oliwek z Peloponezu w Grecji, uprawiana głównie w Koryntii, Argolidzie i Arkadii. Jej oliwa jest delikatna i kwiatowa, z rumiankiem, świeżymi ziołami i migdałem.",
    region: "Koryntia, Argolida i Arkadia, Peloponez",
    flavour: "Delikatna i kwiatowa, z rumiankiem, świeżymi ziołami, migdałem i miękkimi owocami",
    notes: ["Rumianek", "Świeże zioła", "Migdał"],
    facts: [
      { label: "Gdzie rośnie", text: "Peloponez, głównie Koryntia, Argolida i Arkadia", source: "revelou2021" },
      { label: "Polifenole", text: "Najniższa średnia spośród 13 greckich odmian w badaniu prawie 5 000 greckich oliw", source: "diamantakos2021" },
    ],
    sections: [
      {
        h2: "Manaki smakuje kwiatami, co w oliwie jest rzadkie",
        blocks: [
          { p: "Większość oliw opisuje się przez gorycz, pieprzność i owocowość. Manaki pachnie i smakuje rumiankiem i ziołami łąkowymi, z miękkim, migdałowym finiszem." },
          { ul: [
            { k: "Pasuje do", t: "ryb, świeżego sera, lekkich sałatek." },
          ] },
        ],
      },
      {
        h2: "Manaki ma najmniej polifenoli spośród greckich odmian",
        blocks: [
          { p: "W największym badaniu greckich oliw 261 oliw Manaki miało średnio 260 mg/kg polifenoli według NMR, najmniej spośród 13 greckich odmian ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). To zgadza się z jej łagodnym smakiem: to polifenole sprawiają, że oliwa jest gorzka i pieprzna." },
          { p: "W greckich nasadzeniach dominuje [Koroneiki](/pl/odmiany-oliwek/koroneiki), więc jednoodmianową oliwę Manaki trudno znaleźć poza Grecją." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Oliwa Kalamon (Kalamata): polifenole, smak i pochodzenie",
    description: "Kalamon, oliwka Kalamata: grecka odmiana z największą ilością oleokantalu, jej polifenole z opublikowanych badań i każda oliwa z odmiany Kalamon w Indeksie Polifenoli.",
    h1: "Kalamon, oliwka Kalamata, z największą ilością oleokantalu wśród greckich odmian",
    lead: "Kalamon to odmiana, z której pochodzi ciemna oliwka Kalamata w kształcie migdała, z Peloponezu w Grecji. Uprawiana głównie jako oliwka stołowa, daje też oliwę bogatszą w oleokantal niż jakakolwiek inna grecka odmiana.",
    region: "Mesenia i Lakonia, Peloponez",
    flavour: "Pełna i owocowa, z dojrzałymi owocami, pomidorem i mocnym, pieprznym finiszem",
    notes: ["Dojrzałe owoce", "Pomidor", "Mocny pieprz"],
    facts: [
      { label: "Gdzie rośnie", text: "Mesenia, Lakonia, Arkadia, Elida, Etolia-Akarnania i Ftiotyda", source: "ioc-kalamon" },
      { label: "Oliwka stołowa", text: "Około 24% greckich terenów uprawy oliwek stołowych, głównie na czarne oliwki po grecku", source: "ioc-kalamon" },
      { label: "Dojrzewanie", text: "Późne", source: "ioc-kalamon" },
      { label: "Drzewo", text: "Silny wzrost, duże owoce, średnia wydajność oliwy", source: "ioc-kalamon" },
      { label: "Szkodniki i klimat", text: "Odporna na zasolenie; umiarkowanie odporna na zimno; wrażliwa na skrajne upały", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "Oliwa Kalamon zawiera więcej oleokantalu niż oliwa z jakiejkolwiek innej greckiej odmiany",
        blocks: [
          { p: "Oleokantal to polifenol odpowiedzialny za pieprzne drapanie w gardle. W 59 greckich oliwach Kalamon jego średnia wyniosła 483 mg/kg według NMR, najwięcej spośród 13 greckich odmian ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Najwyższa pojedyncza grecka oliwa w tym badaniu, z 4 003 mg/kg polifenoli ogółem, pochodziła z odmiany Kalamon." },
          { p: "Uprawiana w jednym hiszpańskim sadzie obok 43 innych odmian, Kalamon znów wytworzyła najwięcej oleokantalu ze wszystkich 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Jednoodmianowa oliwa Kalamon jest rzadka, bo większość owoców trafia na oliwki stołowe",
        blocks: [
          { p: "Kalamon uprawia się przede wszystkim na czarne oliwki stołowe, sprzedawane jako oliwki Kalamata. Oliwa Kalamon to wyjątek, dlatego sprzedaje ją niewielu producentów." },
          { ul: [
            { k: "Na surowo", t: "grillowane mięso i ryby, pomidory, fasola, chleb." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Oliwa Picual: polifenole, smak i pochodzenie",
    description: "Picual, oliwka z Jaén i główna odmiana Hiszpanii: jej smak, polifenole z opublikowanych badań i każda oliwa z odmiany Picual w Indeksie Polifenoli z wynikami z laboratorium.",
    h1: "Picual, główna oliwka Hiszpanii, intensywna przy wczesnym zbiorze",
    lead: "Picual to główna odmiana oliwek w Hiszpanii, uprawiana na ponad 850 000 hektarów w Andaluzji i w prawie każdym gaju w prowincji Jaén. Zebrana wcześnie daje intensywną oliwę z zieloną figą, liściem pomidora i gorzkim finiszem.",
    region: "Jaén, Andaluzja",
    flavour: "Intensywna i lekko drzewna, z zieloną figą, liściem pomidora i gorzkim, lekko pieprznym finiszem",
    notes: ["Zielona figa", "Liść pomidora", "Drewno"],
    facts: [
      { label: "Powierzchnia upraw", text: "Ponad 850 000 ha w Andaluzji: 97% terenów oliwnych w prowincji Jaén, około 40% w prowincjach Kordoba i Grenada", source: "ioc-picual" },
      { label: "Na świecie", text: "Najczęściej sadzona odmiana oliwek na świecie, około jednej piątej wszystkich gajów oliwnych", source: "olivaterm" },
      { label: "Dojrzewanie", text: "Wczesne; owoce łatwo odrywają się od drzewa, co ułatwia zbiór maszynowy", source: "ioc-picual" },
      { label: "Drzewo", text: "Średnia siła wzrostu, wcześnie zaczyna owocować, wysokie i regularne plony", source: "ioc-picual" },
      { label: "Szkodniki i klimat", text: "Znosi zimno, zasolenie i wilgotne gleby; bardzo podatna na pawie oczko i werticiliozę", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "Picual uchodzi za oliwę do gotowania, bo większość zbiera się późno",
        blocks: [
          { p: "Oliwę Picual, którą zna większość ludzi, tłoczy się z dojrzałych owoców, zebranych wtedy, gdy dają najwięcej oliwy. Picual z późnego zbioru jest łagodna i ma mniej polifenoli. Dobrze sprawdza się do gotowania." },
          { p: "Zebrana na zielono, ta sama odmiana daje intensywną oliwę. Gorycz się pogłębia, a smak staje się pełny i lekko drzewny." },
        ],
      },
      {
        h2: "Picual jest bardziej gorzka niż pieprzna",
        blocks: [
          { p: "Większość polifenoli odmiany Picual to gorzkie związki pokrewne oleuropeinie. Oleokantalu, związku odpowiedzialnego za pieprzne drapanie, jest mało: w jednym hiszpańskim sadzie z 44 odmianami Picual należała do odmian, które miały go najmniej ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "ATTIMO Picual to Picual z wczesnego zbioru z Jaén",
        blocks: [
          { p: "[ATTIMO Picual](/pl/product/picual) pochodzi z małego rodzinnego gaju w Jaén. Oliwki zbiera się wcześnie, żeby zachować intensywność. Jej zbiór 2026/27 miał 389 mg/kg polifenoli ogółem według IOC Method 1 ([raport z laboratorium](/pl/certyfikaty/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Oliwa Arbequina: polifenole, smak i pochodzenie",
    description: "Arbequina, oliwka z Katalonii: jej łagodna, maślana oliwa, polifenole z opublikowanych badań i powód, dla którego sadzi się ją w gajach szpalerowych.",
    h1: "Arbequina, łagodna oliwka z Katalonii, sadzona w gajach szpalerowych na całym świecie",
    lead: "Arbequina to odmiana oliwek z miejscowości Arbeca w Katalonii. Jej oliwa jest łagodna i maślana, z zielonym bananem, jabłkiem i świeżym migdałem. Prawie nie ma goryczy.",
    region: "Arbeca, Katalonia",
    flavour: "Łagodna i maślana, z zielonym bananem, jabłkiem i świeżym migdałem",
    notes: ["Zielony banan", "Jabłko", "Świeży migdał"],
    facts: [
      { label: "Powierzchnia upraw", text: "Główna odmiana Katalonii; podstawa oliw z chronioną nazwą pochodzenia Les Garrigues i Siurana", source: "ioc-arbequina" },
      { label: "Drzewo", text: "Słaby wzrost, wcześnie zaczyna owocować, wysokie i regularne plony", source: "ioc-arbequina" },
      { label: "Gaje szpalerowe", text: "Główna odmiana superintensywnych gajów szpalerowych, zbieranych maszynowo", source: "diez2016" },
      { label: "Oliwa", text: "Wysoka wydajność oliwy; oliwa traci jakość szybciej niż większość innych", source: "ioc-arbequina" },
      { label: "Szkodniki i klimat", text: "Odporna na zimno; znosi zasolenie i pawie oczko; wrażliwa na muszkę oliwkową i werticiliozę", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "Arbequina to oliwa, którą najłatwiej polubić",
        blocks: [
          { p: "Arbequina jest gładka i lekko słodka, prawie bez goryczy. Jej pieprzność to ledwie wyczuwalne łaskotanie. Ludzie, którzy myślą, że nie lubią oliwy, często lubią oliwę Arbequina." },
          { p: "Kosztem są polifenole. W badaniu z sezonu 2023/24 w Estremadurze oliwa Arbequina spadła z 323 mg/kg z zielonych oliwek do 150 mg/kg z dojrzałych, na każdym etapie poniżej odmiany Picual z tego samego obszaru ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "Dzięki małym drzewom Arbequina stała się odmianą nowoczesnych gajów szpalerowych",
        blocks: [
          { p: "Drzewa Arbequina rosną wolno i pozostają zwarte, więc można je sadzić gęsto w rzędach, które zbiera maszyna. To główna odmiana takich superintensywnych gajów ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Pasuje do", t: "wypieków, lekkiego smażenia, majonezu, potraw, w których oliwa ma pozostać w tle." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Oliwa Hojiblanca: polifenole, smak i pochodzenie",
    description: "Hojiblanca, oliwka z Kordoby i Malagi: jej zrównoważona oliwa, polifenole z opublikowanych badań i zastosowanie jako oliwka stołowa.",
    h1: "Hojiblanca, wszechstronna oliwka z Andaluzji",
    lead: "Hojiblanca to odmiana oliwek z prowincji Kordoba i Malaga w Andaluzji. Pod względem powierzchni upraw jest trzecią odmianą Hiszpanii. Jej oliwa jest zrównoważona, ze świeżymi ziołami, zielonym migdałem i lekko słodkim finiszem.",
    region: "Kordoba i Malaga, Andaluzja",
    flavour: "Zrównoważona, ze świeżymi ziołami, zielonym migdałem i lekko słodkim finiszem",
    notes: ["Świeże zioła", "Zielony migdał", "Słodycz"],
    facts: [
      { label: "Powierzchnia upraw", text: "Ponad 265 000 ha: Kordoba 43%, Malaga 30%, Sewilla 17%, Grenada 10%", source: "ioc-hojiblanca" },
      { label: "Nazwa", text: "Hoja blanca, czyli biały liść, od jasnego spodu liści", source: "olivaterm" },
      { label: "Dojrzewanie", text: "Późne; owoce mocno trzymają się drzewa, co utrudnia zbiór maszynowy", source: "ioc-hojiblanca" },
      { label: "Oliwka stołowa", text: "Uprawiana na oliwę i na czarne oliwki stołowe", source: "ioc-hojiblanca" },
      { label: "Szkodniki i klimat", text: "Odporna na suszę, gleby wapienne i zimowe chłody; podatna na pawie oczko, raka oliwki i werticiliozę", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "Hojiblanca dobrze sprawdza się w większości zadań w kuchni",
        blocks: [
          { p: "Oliwa Hojiblanca jest ziołowa i lekko owocowa, z nutą słodyczy i delikatnym, pieprznym finiszem. Plasuje się między łagodną odmianą Arbequina a intensywną odmianą Picual." },
          { ul: [
            { k: "Na surowo", t: "sałatki, pomidory, chleb." },
            { k: "Do gotowania", t: "warzywa, ryby, mięso, wypieki." },
          ] },
        ],
      },
      {
        h2: "Hojiblanca ma więcej polifenoli niż Arbequina",
        blocks: [
          { p: "W oliwach z tych samych tłoczni w okolicach Estepy, z dwóch zbiorów, Hojiblanca miała 367–405 mg/kg polifenoli, a Arbequina 222–231 mg/kg ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Oliwa Chétoui: polifenole, smak i pochodzenie",
    description: "Chétoui, oliwka z północnej Tunezji: jej intensywna, gorzka oliwa i polifenole z opublikowanych badań.",
    h1: "Chétoui, gorzka oliwka z północnej Tunezji",
    lead: "Chétoui to odmiana oliwek z regionu Manouba w północnej Tunezji i druga po Chemlali odmiana oliwna tego kraju. Jej oliwa jest gorzka, pieprzna i ziołowa, z zielonymi ziołami i dziką rukolą.",
    region: "Północna Tunezja",
    flavour: "Gorzka, pieprzna i ziołowa, ze świeżymi zielonymi ziołami i dziką rukolą",
    notes: ["Zielone zioła", "Dzika rukola", "Pieprz"],
    facts: [
      { label: "Pochodzenie", text: "Manouba, na północ od Tunisu", source: "ioc-chetoui" },
      { label: "Powierzchnia upraw", text: "Około 12% tunezyjskich terenów oliwnych i 30% drzew oliwnych; druga odmiana oliwna Tunezji", source: "ioc-chetoui" },
      { label: "Dojrzewanie", text: "Średnie", source: "ioc-chetoui" },
      { label: "Klimat", text: "Przystosowana do zimnych zim na północy; słabo owocuje w gorącym centrum i na południu", source: "ioc-chetoui" },
      { label: "Szkodniki", text: "Skrajnie podatna na werticiliozę", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "Chétoui daje jedną z najbardziej gorzkich oliw basenu Morza Śródziemnego",
        blocks: [
          { p: "Gorycz oliwy pochodzi głównie ze związków pokrewnych oleuropeinie. Uprawiana w jednym hiszpańskim sadzie obok 43 innych odmian, Chétoui wytworzyła ich najwięcej ze wszystkich 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "W tunezyjskim badaniu odmian lokalnych i sprowadzonych Chétoui z regionu Zaghouan miała najwięcej polifenoli, 446 mg/kg, przed Koroneiki z 403 mg/kg. Chétoui z regionu Béja miała 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "Na surowo", t: "grillowane mięso, kuskus, ciecierzyca, gorzkie warzywa liściaste." },
          ] },
        ],
      },
      {
        h2: "Większość tunezyjskiej oliwy sprzedaje się luzem, bez nazwy odmiany",
        blocks: [
          { p: "Tunezja jest jednym z największych producentów oliwy na świecie. Duża część jej oliwy wyjeżdża z kraju luzem, żeby gdzie indziej trafić do mieszanek i butelek. Odmiana rzadko pojawia się na etykiecie, więc jednoodmianowa oliwa Chétoui jest w europejskich sklepach rzadkością." },
        ],
      },
    ],
  },

  galega: {
    title: "Oliwa Galega: smak i pochodzenie",
    description: "Galega, tradycyjna oliwka Portugalii: jej łagodna, słodka oliwa, miejsca, gdzie rośnie, i powód, dla którego staje się coraz rzadsza.",
    h1: "Galega, tradycyjna oliwka Portugalii",
    lead: "Galega to tradycyjna odmiana oliwek w Portugalii, stanowiąca około 60% drzew oliwnych w kraju. Pięć z sześciu portugalskich oliw z chronioną nazwą pochodzenia wymienia ją wśród swoich odmian. Jej oliwa jest łagodna i słodka, z dojrzałym jabłkiem i świeżym migdałem.",
    region: "Środek i południe",
    flavour: "Łagodna i owocowa, z dojrzałym jabłkiem, świeżym migdałem i delikatną słodyczą",
    notes: ["Dojrzałe jabłko", "Świeży migdał", "Słodycz"],
    facts: [
      { label: "Udział", text: "Około 60% portugalskich drzew oliwnych; związana z 5 z 6 oliw kraju z chronioną nazwą pochodzenia", source: "sales2020" },
      { label: "Dojrzewanie", text: "Wczesne, jedna z najwcześniejszych portugalskich odmian", source: "sales2020" },
      { label: "Wydajność oliwy", text: "Niska, poniżej 18% masy owoców", source: "sales2020" },
      { label: "Szkodniki i klimat", text: "Odporna na suszę; bardzo wrażliwa na antraknozę, raka oliwki i muszkę oliwkową", source: "sales2020" },
      { label: "Oliwka stołowa", text: "Uprawiana na oliwę i na oliwki stołowe", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "Galega daje miękką, słodką oliwę",
        blocks: [
          { p: "Oliwa Galega jest gładka i owocowa, z delikatną goryczą i cichą pieprznością. Należy do portugalskiej kuchni: do grillowanej ryby, solonego dorsza, ziemniaków, warzyw." },
          { p: "Oliwy extra virgin z odmiany Galega z regionu Beira Baixa, z oliwek zebranych przed pełną dojrzałością, miały od 352 do 681 mg/kg polifenoli ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). W oliwach z Castelo Branco zawartość fenoli była najwyższa w oliwie z wcześnie zebranych oliwek i spadała w miarę dojrzewania owoców ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "W nowych portugalskich gajach sadzi się inne odmiany, więc Galega staje się coraz rzadsza",
        blocks: [
          { p: "Drzewa Galega w tradycyjnych, nienawadnianych gajach dają od 3 do 5 ton oliwek z hektara. Gęste gaje z odmian sprowadzonych, takich jak [Arbequina](/pl/odmiany-oliwek/arbequina), dają od 8 do 13 ton, więc w większości nowych nasadzeń sadzi się właśnie je ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },

  bjelica: {
    title: "Oliwa Istarska Bjelica: polifenole, smak i pochodzenie",
    description: "Istarska Bjelica, odporna na zimno oliwka z Istrii: jej gorzka, pieprzna oliwa, polifenole i oliwa z chronioną nazwą pochodzenia, która musi ją zawierać.",
    h1: "Istarska Bjelica, odporna na zimno oliwka z Istrii",
    lead: "Istarska Bjelica to główna odmiana oliwek na Istrii, półwyspie podzielonym między Chorwację i Słowenię. Rośnie blisko północnej granicy uprawy oliwek i znosi zimno lepiej niż większość odmian. Jej oliwa pachnie świeżymi oliwkami i ściętą trawą, ma gorzki smak i pieprzny finisz.",
    region: "Istria",
    flavour: "Świeża zielona oliwka i ścięta trawa, z gorzkim smakiem i pieprznym finiszem",
    notes: ["Ścięta trawa", "Zielony pomidor", "Karczoch"],
    facts: [
      { label: "Pochodzenie", text: "Istria; według tradycji z miejscowości Dolina pod Triestem", source: "ioc-bjelica" },
      { label: "Udział", text: "Około 70% nasadzeń oliwek w Słowenii", source: "govsi" },
      { label: "Dojrzewanie", text: "Późne; obecnie zbierana od połowy października", source: "ioc-bjelica" },
      { label: "Klimat", text: "Dobrze znosi zimno", source: "ioc-bjelica" },
      { label: "Szkodniki", text: "Bardzo wrażliwa na muszkę oliwkową", source: "ioc-bjelica" },
    ],
    sections: [
      {
        h2: "Oliwa ze Słoweńskiej Istrii musi zawierać co najmniej 30% odmiany Istarska Bjelica",
        blocks: [
          { p: "Oliwa z chronioną nazwą pochodzenia ze Słoweńskiej Istrii musi zawierać co najmniej 30% odmiany Istrska belica, jak nazywa się ją w Słowenii. Przepisy podają powód: jej oliwy mają znacznie więcej polifenoli niż pozostałe lokalne odmiany ([PDO Słoweńska Istria, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))." },
          { p: "Zebrana tego samego październikowego dnia na Istrii, jej oliwa miała 642 mg/kg polifenoli. Oliwa [Leccino](/pl/odmiany-oliwek/leccino) z tego samego zbioru miała 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))." },
          { ul: [
            { k: "Na surowo", t: "grillowana ryba, fasola, gorzkie warzywa liściaste, surowe warzywa." },
          ] },
        ],
      },
      {
        h2: "Istarska Bjelica rozprzestrzeniła się na Istrii po mrozach w 1956 roku",
        blocks: [
          { p: "Po silnych mrozach w 1956 roku Istarska Bjelica szybko rozprzestrzeniła się na Istrii, bo dobrze znosi niskie temperatury ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Zmiana klimatu przesunęła od tego czasu jej zbiór z połowy listopada na połowę października." },
        ],
      },
    ],
  },

  oblica: {
    title: "Oliwa Oblica: polifenole, smak i pochodzenie",
    description: "Oblica, główna oliwka Chorwacji: jej owocowa oliwa z nutami banana i pomidora, polifenole i wyspy Brač i Šolta.",
    h1: "Oblica, główna oliwka Chorwacji",
    lead: "Oblica to najczęściej sadzona odmiana oliwek w Chorwacji, uprawiana w 60–75% chorwackich gajów oliwnych. Pochodzi ze środkowej Dalmacji i jej wysp. Jej oliwa jest owocowa, z bananem, pomidorem i zielonym jabłkiem. Jej gorycz jest zrównoważona.",
    region: "Środkowa Dalmacja",
    flavour: "Owocowa, z bananem, pomidorem i zielonym jabłkiem; zrównoważona gorycz i pieprzność",
    notes: ["Banan", "Pomidor", "Zielone jabłko"],
    facts: [
      { label: "Udział", text: "60–75% chorwackich gajów oliwnych", source: "ioc-oblica" },
      { label: "Dojrzewanie", text: "Wczesne; zbierana od końca września", source: "pdo-brac" },
      { label: "Owoc", text: "Około 5 g, na oliwę i oliwki stołowe", source: "zanetic2021" },
      { label: "Zapylanie", text: "Nie zapyla się sama", source: "vuletin2021" },
      { label: "Klimat", text: "Znosi suszę; wrażliwa na wiosenne chłody", source: "ioc-oblica" },
    ],
    sections: [
      {
        h2: "Oliwa Oblica pachnie bananem, pomidorem i zielonym jabłkiem",
        blocks: [
          { p: "W porównaniu czterech dalmatyńskich oliw jednoodmianowych tylko Oblica pachniała bananem, obok pomidora i jabłka. Była też najmniej cierpka ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))." },
          { p: "Jej polifenole zależą od miejsca i terminu zbioru oliwek. W trzech zbiorach w Dalmacji oliwy miały od 185 do 760 mg/kg. Gaje w głębi lądu dawały około dwa razy więcej niż gaje na wybrzeżu, gdzie wynik spadał o połowę w miarę dojrzewania owoców ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))." },
        ],
      },
      {
        h2: "Na Šolcie plantatorzy szczepią drugą odmianę na drzewach Oblica",
        blocks: [
          { p: "Oblica nie zawiązuje owoców z własnego pyłku: w dalmatyńskim sadzie żadne z jej nasion nie pochodziło z samozapylenia ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))." },
          { p: "Na wyspie Šolta plantatorzy szczepią gałąź odmiany Levantinka na drzewach Oblica. Zaszczepiona gałąź poprawia płodność drzewa i jego plon ([PDO Šolta, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))." },
        ],
      },
    ],
  },

  memecik: {
    title: "Oliwa Memecik: polifenole, smak i pochodzenie",
    description: "Memecik, oliwka z egejskiego wybrzeża Turcji: jej intensywna oliwa, powód, dla którego jej polifenole zależą od daty zbioru, i jej oliwki stołowe.",
    h1: "Memecik, oliwka z egejskiego wybrzeża Turcji",
    lead: "Memecik to główna odmiana oliwek na południowym wybrzeżu Morza Egejskiego w Turcji, w prowincjach Aydın, İzmir i Muğla. Stanowi około 19% drzew oliwnych w kraju. Jej oliwa z wczesnego zbioru jest intensywna: zielony migdał, zielone jabłko i ścięta trawa, z mocną goryczą i pieprznością.",
    region: "Aydın i Muğla",
    flavour: "Zielony migdał, zielone jabłko i ścięta trawa, z wyraźną goryczą i pieprznością",
    notes: ["Zielony migdał", "Zielone jabłko", "Ścięta trawa"],
    facts: [
      { label: "Pochodzenie", text: "Prowincja Muğla", source: "ioc-memecik" },
      { label: "Udział", text: "Około 19% tureckich drzew oliwnych", source: "ioc-memecik" },
      { label: "Dojrzewanie", text: "Owoce dojrzewają od połowy listopada do połowy grudnia", source: "ioc-memecik" },
      { label: "Klimat", text: "Bardzo odporna na suszę; nadaje się do nienawadnianych gajów", source: "ioc-memecik" },
      { label: "Oliwka stołowa", text: "Chroniona jako oliwki Aydın Memecik, sprzedawane jako zielone, różowe i czarne", source: "pdo-aydin-table" },
    ],
    sections: [
      {
        h2: "W oliwie Memecik polifenoli ubywa o ponad 90% między październikiem a styczniem",
        blocks: [
          { p: "W gaju koło İzmiru oliwa z zielonych oliwek Memecik zebranych w połowie października miała 615 mg/kg polifenoli. Oliwa z tych samych drzew w styczniu, z w pełni dojrzałych owoców, miała 53 mg/kg. Razem z polifenolami spadła jej gorycz ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))." },
          { p: "Oliwy z chronioną nazwą pochodzenia z Milas i Aydın powstają wyłącznie z odmiany Memecik albo zawierają jej co najmniej 95% ([PDO Milas, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))." },
        ],
      },
      {
        h2: "Nazwa Memecik pochodzi od małego wypustka na owocu",
        blocks: [
          { p: "Memecik zawdzięcza nazwę małemu wypustkowi na czubku owocu, przypominającemu sutek. Ta cecha odróżnia ją od innych odmian ([PDO oliwek stołowych Aydın Memecik, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))." },
          { p: "Inne nazwy tej odmiany to Aşı Yeli, Tekir i Yağlık. Yağlık oznacza oleisty i nazywa się tak także inne tureckie odmiany." },
        ],
      },
    ],
  },

  cornicabra: {
    title: "Oliwa Cornicabra: polifenole, smak i pochodzenie",
    description: "Cornicabra, oliwka ze środkowej Hiszpanii: jej gorzka oliwa o migdałowym aromacie i jeden z najwyższych poziomów polifenoli wśród wszystkich odmian.",
    h1: "Cornicabra, oliwka ze środkowej Hiszpanii",
    lead: "Cornicabra to główna odmiana oliwek w Kastylii-La Manchy, w okolicach Toledo i Ciudad Real. Jest czwartą najczęściej sadzoną odmianą w Hiszpanii, na 225 799 ha. Jej oliwa jest owocowa, z migdałem i zielonymi ziołami. Kończy się gorzką nutą.",
    region: "Toledo i Ciudad Real",
    flavour: "Średnio intensywna do intensywnej owocowość, z migdałem, zielonymi ziołami i gorzkim finiszem",
    notes: ["Migdał", "Zielone zioła", "Gorzki finisz"],
    facts: [
      { label: "Pochodzenie", text: "Mora, w prowincji Toledo", source: "pdo-montes-de-toledo" },
      { label: "Powierzchnia upraw", text: "225 799 ha, 8% hiszpańskich gajów oliwnych (2024)", source: "esyrce2024" },
      { label: "Dojrzewanie", text: "Późne", source: "ioc-cornicabra" },
      { label: "Klimat", text: "Znosi suszę, mróz i ubogie gleby", source: "ioc-cornicabra" },
      { label: "Szkodniki", text: "Skrajnie podatna na werticiliozę", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Cornicabra dała drugi najwyższy wynik polifenoli spośród 44 odmian rosnących obok siebie",
        blocks: [
          { p: "W sadzie w Kordobie, gdzie 44 odmiany rosły w tych samych warunkach, oliwa Cornicabra miała drugą najwyższą zawartość polifenoli w trzech zbiorach ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "W marokańskim sadzie z 13 odmianami miała w obu sezonach najwięcej polifenoli odpowiedzialnych za gorycz i pieprzność ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
          { ul: [
            { k: "Na surowo", t: "pieczona jagnięcina, dziczyzna, rośliny strączkowe, sałatki z pomidorów." },
          ] },
        ],
      },
      {
        h2: "Oliwa Montes de Toledo to wyłącznie Cornicabra",
        blocks: [
          { p: "Oliwę z chronioną nazwą pochodzenia Montes de Toledo można wytwarzać tylko z odmiany Cornicabra. W 1977 roku ta odmiana zajmowała 99,6% gajów oliwnych prowincji Toledo ([PDO Montes de Toledo](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))." },
          { p: "Jej nazwa oznacza kozi róg, od zakrzywionych owoców w kształcie rogu." },
        ],
      },
    ],
  },

  arbosana: {
    title: "Oliwa Arbosana: polifenole, smak i pochodzenie",
    description: "Arbosana, katalońska oliwka gajów szpalerowych: jej polifenole, powód, dla którego sadzi się ją obok odmiany Arbequina, i jej odmiany rodzicielskie.",
    h1: "Arbosana, oliwka gajów szpalerowych z Katalonii",
    lead: "Arbosana to odmiana oliwek z Penedès w Katalonii. To małe drzewo, które wcześnie zaczyna owocować i owocuje co roku. Plantatorzy sadzą ją w gajach szpalerowych, czyli gęstych rzędach zbieranych maszynowo, w Hiszpanii, Kalifornii i innych krajach.",
    region: "Penedès, Katalonia",
    flavour: "",
    notes: [],
    facts: [
      { label: "Pochodzenie", text: "Penedès, Katalonia", source: "ioc-arbosana" },
      { label: "Powierzchnia upraw", text: "16 681 ha w Hiszpanii (2024)", source: "esyrce2024" },
      { label: "Dojrzewanie", text: "Późne", source: "ioc-arbosana" },
      { label: "Drzewo", text: "Małe i gęste; owocuje bardzo wcześnie, obficie i co roku", source: "ioc-arbosana" },
      { label: "Szkodniki", text: "Bardzo odporna na pawie oczko", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Arbosana rośnie w gajach szpalerowych razem z odmianą Arbequina",
        blocks: [
          { p: "Arbequina i Arbosana to dwie tradycyjne odmiany najczęściej sadzone w gajach szpalerowych ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). Należą do przeciwnych grup zapylania, więc zapylają się nawzajem ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))." },
          { p: "[Arbequina](/pl/odmiany-oliwek/arbequina) jest też matką odmiany Arbosana. Jej ojcem jest prawdopodobnie Vaneta, lokalna odmiana z tego samego obszaru ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Oliwa Arbosana ma najwięcej polifenoli, gdy oliwki zbiera się wcześnie",
        blocks: [
          { p: "W kalifornijskim gaju szpalerowym oliwa Arbosana miała do 420 mg/kg polifenoli przy najwcześniejszych zbiorach i około 110 mg/kg na początku grudnia ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))." },
          { p: "W sadzie w Kordobie z 44 odmianami, wszystkimi zebranymi w tym samym stopniu dojrzałości, zajęła 41. miejsce ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
    ],
  },

  "picholine-marocaine": {
    title: "Oliwa Picholine marocaine: polifenole, smak i pochodzenie",
    description: "Picholine marocaine, oliwka większości marokańskich gajów: jej oliwa, oliwki stołowe i różnice względem francuskiej odmiany Picholine.",
    h1: "Picholine marocaine, oliwka Maroka",
    lead: "Picholine marocaine to główna odmiana oliwek w Maroku, która obejmuje większość drzew oliwnych w kraju. Rośnie od gór po suche południe i daje zarówno oliwę, jak i oliwki stołowe. Jej oliwa jest średnio owocowa i zrównoważona, z pomidorem i kardem.",
    region: "Całe Maroko",
    flavour: "Średnio owocowa i zrównoważona, z pomidorem, kardem i gładką teksturą",
    notes: ["Pomidor", "Kard", "Gładka tekstura"],
    facts: [
      { label: "Udział", text: "Około 80% marokańskich gajów oliwnych według katalogu IOC; ponad 96% drzew według przeglądu IOC z 2012 roku", source: "ioc-picholine-marocaine" },
      { label: "Klimat", text: "Znosi suszę i upał", source: "ioc-drought" },
      { label: "Oliwka stołowa", text: "Używana jako zielona, przebarwiająca się i czarna", source: "ioc-picholine-marocaine" },
      { label: "Zapylanie", text: "Wytwarza dużo pyłku; dobry zapylacz", source: "ioc-picholine-marocaine" },
      { label: "Szkodniki", text: "Bardzo podatna na pawie oczko", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Picholine marocaine i francuska Picholine to różne odmiany",
        blocks: [
          { p: "Picholine marocaine dzieli nazwę z odmianą [Picholine](/pl/odmiany-oliwek/picholine) z Langwedocji we Francji. DNA pozwala je odróżnić; należą też do przeciwnych grup zapylania ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Badanie DNA z 2026 roku wskazuje jako jej rodziców dwie andaluzyjskie odmiany, Gordal Sevillana i Lechín de Granada. [Cornicabra](/pl/odmiany-oliwek/cornicabra) ma tych samych rodziców ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Oliwa Ouezzane to wyłącznie Picholine marocaine",
        blocks: [
          { p: "Oliwę z chronioną nazwą pochodzenia z Ouezzane w północnym Maroku można wytwarzać tylko z odmiany Picholine marocaine. Musi zawierać co najmniej 200 mg/kg polifenoli ([IG Ouezzane, 2013](https://www.wipo.int/wipolex/fr/text/580719))." },
          { p: "Jej oliwa pozostaje płynna do −12 °C ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))." },
        ],
      },
    ],
  },

  cobrancosa: {
    title: "Oliwa Cobrançosa: polifenole, smak i pochodzenie",
    description: "Cobrançosa, oliwka z Trás-os-Montes: jej zielona, pieprzna oliwa i polifenole, jedne z najwyższych wśród portugalskich odmian.",
    h1: "Cobrançosa, oliwka z północnej Portugalii",
    lead: "Cobrançosa to odmiana oliwek z Trás-os-Montes w północno-wschodniej Portugalii, dziś uprawiana w całym kraju. Jej oliwa jest zielona i owocowa, z pomidorem, kapustą i zielonym jabłkiem. Ma średnią gorycz i wyraźną pieprzność.",
    region: "Trás-os-Montes",
    flavour: "Zielone owoce z pomidorem, kapustą i zielonym jabłkiem; średnia gorycz i pieprzność",
    notes: ["Pomidor", "Kapusta", "Zielone jabłko"],
    facts: [
      { label: "Pochodzenie", text: "Trás-os-Montes, północno-wschodnia Portugalia", source: "oliveira2025" },
      { label: "Dojrzewanie", text: "Średnie; około dwóch tygodni po odmianie Galega", source: "ferro2020" },
      { label: "Wydajność oliwy", text: "18–22% masy owoców", source: "oliveira2025" },
      { label: "Klimat", text: "Znosi upał i zimno; wrażliwa na suszę i sól", source: "ioc-portugal2012" },
      { label: "Drzewo", text: "Obficie owocuje i zapyla się sama", source: "ioc-portugal2012" },
    ],
    sections: [
      {
        h2: "Cobrançosa miała najwięcej polifenoli spośród 7 portugalskich odmian",
        blocks: [
          { p: "W oliwach tłoczonych w laboratorium z oliwek z Trás-os-Montes i Beira Interior Cobrançosa miała około 700 mg/kg polifenoli, najwięcej spośród 7 badanych portugalskich odmian. Miała też najsilniejszą nutę zielonych owoców ([Oliveira, praca magisterska](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))." },
          { ul: [
            { k: "Na surowo", t: "grillowana ryba, solony dorsz, sałatki z pomidorów, warzywa liściaste." },
          ] },
        ],
      },
      {
        h2: "Cobrançosa łączy się z odmianą Galega w portugalskich oliwach z chronioną nazwą pochodzenia",
        blocks: [
          { p: "Oliwa Ribatejo musi zawierać co najmniej 55% odmiany [Galega](/pl/odmiany-oliwek/galega) i najwyżej 45% odmiany Cobrançosa ([PDO Ribatejo](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))." },
          { p: "W jednym gospodarstwie w Alentejo odmianę Cobrançosa zebrano dwa tygodnie po odmianie Galega, a jej owoce były prawie dwa razy większe ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))." },
        ],
      },
    ],
  },

  chemlali: {
    title: "Oliwa Chemlali: polifenole, smak i pochodzenie",
    description: "Chemlali, oliwka z Safakisu i większości Tunezji: jej łagodna oliwa, maleńkie owoce i oliwny las Safakisu.",
    h1: "Chemlali, oliwka z Safakisu",
    lead: "Chemlali to główna odmiana oliwek w Tunezji, na 56% tunezyjskich terenów oliwnych. Pochodzi z Safakisu. Rośnie w środkowej i południowej Tunezji, gdzie znosi suszę, upał i sól. Jej owoc waży około 1 g. Jej oliwa jest owocowa i łagodna, z zielonym migdałem.",
    region: "Safakis, środkowa Tunezja",
    flavour: "Owocowa i łagodna, z zielonym migdałem i czasem pomidorem",
    notes: ["Zielony migdał", "Pomidor"],
    facts: [
      { label: "Udział", text: "56% tunezyjskich terenów oliwnych i 69% drzew oliwnych", source: "ioc-chemlali" },
      { label: "Dojrzewanie", text: "Wczesne; zbierana od października", source: "ioc-chemlali" },
      { label: "Owoc", text: "Około 1 g, jeden z najmniejszych wśród wszystkich odmian", source: "zarrouk2009" },
      { label: "Klimat", text: "Znosi suszę, upał i sól", source: "ioc-chemlali" },
      { label: "Szkodniki", text: "Skrajnie podatna na werticiliozę", source: "ioc-chemlali" },
    ],
    sections: [
      {
        h2: "Chemlali rośnie w oliwnym lesie Safakisu, 17 drzew na hektar",
        blocks: [
          { p: "Wokół Safakisu drzewa Chemlali rosną bez nawadniania w odstępach 24 m, około 17 drzew na hektar. To nasadzenie nazywa się oliwnym lasem Safakisu ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))." },
          { p: "Ta odmiana jest rodzicem innych odmian: badanie DNA z 2026 roku wskazuje ją jako rodzica izraelskiej odmiany Barnea i sześciu odmian egipskich ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Oliwa Chemlali z październikowego zbioru miała od 730 do 890 mg/kg polifenoli",
        blocks: [
          { p: "W jednym sadzie w środkowej Tunezji, przy zbiorze w październiku, oliwa Chemlali miała od 730 do 890 mg/kg polifenoli ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))." },
          { p: "Oliwa z chronioną nazwą pochodzenia z Monastyru, na wschodnim wybrzeżu Tunezji, musi zawierać co najmniej 98% odmiany Chemlali ([IP Monastir, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))." },
        ],
      },
    ],
  },

  tsounati: {
    title: "Oliwa Tsounati: polifenole, smak i pochodzenie",
    description: "Tsounati, górska oliwka zachodniej Krety: jej późny zbiór, odporność na zimno i jej oliwa.",
    h1: "Tsounati, górska oliwka Krety",
    lead: "Tsounati to odmiana oliwek z zachodniej Krety i południowego Peloponezu, nazywana też Mastoidis, a w Lakonii Athinolia. Znosi zimno, więc na Krecie rośnie wyżej niż Koroneiki. Jej oliwki zbiera się późno, od końca grudnia.",
    region: "Zachodnia Kreta",
    flavour: "Owocowa, z aromatem owocowych oliwek oraz łagodną goryczą i pieprznością",
    notes: [],
    facts: [
      { label: "Udział", text: "15–20% greckich gajów oliwnych, według szacunku IOC", source: "ioc-tsounati" },
      { label: "Dojrzewanie", text: "Późne; zbierana od końca grudnia, w górach do kwietnia", source: "pdo-selino" },
      { label: "Klimat", text: "Znosi zimno; wrażliwa na upał", source: "ioc-tsounati" },
      { label: "Oliwka stołowa", text: "Używana jako zielona i jako solone czarne oliwki", source: "ioc-tsounati" },
      { label: "Szkodniki", text: "Skrajnie podatna na werticiliozę", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Tsounati rośnie na Krecie powyżej 500 m, gdzie kończy się Koroneiki",
        blocks: [
          { p: "W regionie Selino na zachodniej Krecie odmianę [Koroneiki](/pl/odmiany-oliwek/koroneiki) uprawia się do wysokości około 500 m. Wyżej plantatorzy sadzą Tsounati, bo znosi zimno ([PDO Selino, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))." },
          { p: "Jej zbiór zaczyna się pod koniec grudnia, zatrzymuje w najzimniejszych tygodniach i kończy w kwietniu. Oliwa z chronioną nazwą pochodzenia z Selino zawiera co najmniej 60% odmiany Tsounati i najwyżej 40% odmiany Koroneiki." },
        ],
      },
      {
        h2: "Greckie oliwy sprzedawane jako Athinolia mają średnio więcej polifenoli niż Koroneiki",
        blocks: [
          { p: "W pomiarach metodą NMR, która liczy konkretne polifenole, greckie oliwy sprzedawane jako Athinolia miały średnio 585 mg/kg. Oliwy Koroneiki miały średnio 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))." },
          { p: "Wpis IOC dla odmiany Tsounati podaje, że na Krecie rośnie wiele drzew oliwnych liczących tysiące lat, które wciąż owocują ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))." },
        ],
      },
    ],
  },

  taggiasca: {
    title: "Oliwa Taggiasca: polifenole, smak i pochodzenie",
    description: "Taggiasca, oliwka Ligurii: jej łagodna, migdałowa oliwa, polifenole z opublikowanych badań i DNA wspólne z odmianą Frantoio.",
    h1: "Taggiasca, oliwka Ligurii",
    lead: "Taggiasca to główna odmiana oliwek w zachodniej Ligurii, na wybrzeżu między Savoną a granicą z Francją. Daje zarówno oliwę, jak i oliwki stołowe. Jej oliwa smakuje świeżym migdałem, z odrobiną trawy i karczocha. Jej gorycz i pieprzność są lekkie.",
    region: "Zachodnia Liguria",
    flavour: "Świeży migdał, z odrobiną trawy i karczocha; lekka gorycz i pieprzność",
    notes: ["Świeży migdał", "Trawa", "Karczoch"],
    facts: [
      { label: "Udział", text: "Około 90% drzew oliwnych w prowincji Imperia", source: "rellini2022" },
      { label: "Dojrzewanie", text: "Późne i powolne; zbierana od listopada do lutego", source: "italia-taggiasca" },
      { label: "Drzewo", text: "Wysokie, regularne plony; częściowo zapyla się sama", source: "oleadb-taggiasca" },
      { label: "Klimat", text: "Wrażliwa na mróz", source: "pgi-taggiasche" },
      { label: "Szkodniki", text: "Podatna na muszkę oliwkową, pawie oczko i raka oliwki", source: "liguria2006" },
    ],
    sections: [
      {
        h2: "Prawie cała oliwa Riviera Ligure pochodzi z odmiany Taggiasca",
        blocks: [
          { p: "Riviera Ligure to oliwa z Ligurii z chronioną nazwą pochodzenia. W przeciętnym roku prawie całą tłoczy się z odmiany Taggiasca ([PDO Riviera Ligure, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). Tamtejsi plantatorzy tradycyjnie zbierają oliwki do późna w sezonie, dzięki czemu oliwa jest łagodniejsza." },
          { ul: [{ k: "Na surowo", t: "pesto, sałatki, ryba na parze." }, { k: "Gotowanie i pieczenie", t: "warzywa, marynaty, ciasta." }] },
        ],
      },
      {
        h2: "Taggiasca i Frantoio mają to samo DNA",
        blocks: [
          { p: "W 2 badaniach DNA włoskich oliwek nie udało się odróżnić odmiany Taggiasca od [Frantoio](/pl/odmiany-oliwek/frantoio), głównej odmiany oliwek na oliwę w Toskanii ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283); [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). W Ligurii oliwka nosi nazwę od miasteczka Taggia, gdzie benedyktyni posadzili pierwsze drzewa w X wieku ([PGI Olive taggiasche liguri, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
      {
        h2: "Oliwki stołowe Taggiasca mają od 2025 roku własną chronioną nazwę",
        blocks: [
          { p: "Olive taggiasche liguri to oliwki Taggiasca uprawiane w Ligurii i dojrzewające w solance co najmniej 45 dni. Są słodkie, z lekką goryczą, a miąższ łatwo odchodzi od pestki ([PGI Olive taggiasche liguri, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
    ],
  },
  carolea: {
    title: "Oliwa Carolea: polifenole, smak i pochodzenie",
    description: "Carolea, główna oliwka Kalabrii: jej trawiasta oliwa, oliwki stołowe i oliwa Lametia, wytwarzana prawie w całości z tej odmiany.",
    h1: "Carolea, oliwka Kalabrii",
    lead: "Carolea to główna odmiana oliwek w Kalabrii, na ponad 50 000 ha, głównie w okolicach Catanzaro. Daje zarówno oliwę, jak i oliwki stołowe. Jej oliwa jest średnio owocowa i trawiasta, z karczochem i świeżym migdałem. Jej gorycz i pieprzność są łagodne.",
    region: "Równina Lamezia, Kalabria",
    flavour: "Trawiasta, z karczochem i świeżym migdałem; łagodna gorycz i pieprzność",
    notes: ["Trawa", "Karczoch", "Świeży migdał"],
    facts: [
      { label: "Powierzchnia upraw", text: "Ponad 50 000 ha", source: "ioc-carolea" },
      { label: "Dojrzewanie", text: "Późne; zbierana w listopadzie i grudniu", source: "pdo-lametia" },
      { label: "Wydajność oliwy", text: "18–22% masy owoców", source: "ioc-carolea" },
      { label: "Klimat", text: "Znosi zimno i suszę", source: "ioc-carolea" },
      { label: "Szkodniki", text: "Podatna na muszkę oliwkową", source: "ioc-carolea" },
    ],
    sections: [
      {
        h2: "Oliwa Lametia musi zawierać co najmniej 90% odmiany Carolea",
        blocks: [
          { p: "Oliwa z chronioną nazwą pochodzenia Lametia, z równiny wokół Lamezia Terme, musi zawierać co najmniej 90% odmiany Carolea. Reszta pochodzi z drzew posadzonych między drzewami Carolea, żeby je zapylać ([PDO Lametia, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))." },
          { p: "Te same przepisy podają, że odmiana powstała w okolicach Nicastro, dziś części Lamezia Terme. Stąd pochodzi jedna z jej innych nazw, Nicastrese." },
        ],
      },
      {
        h2: "Oliwa Carolea ma najwięcej polifenoli na początku sezonu",
        blocks: [
          { p: "Kalabryjska oliwa Carolea ze zbioru listopadowego miała 716 mg/kg polifenoli. Zbiór grudniowy dał 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))." },
          { p: "Komercyjne oliwy Carolea we włoskiej bazie danych oliw jednoodmianowych miały od 218 do 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))." },
        ],
      },
    ],
  },

  maurino: {
    title: "Oliwa Maurino: polifenole, smak i pochodzenie",
    description: "Maurino, toskański zapylacz: dlaczego sadzi się ją między odmianami Frantoio, Leccino i Moraiolo, jej oliwa i polifenole.",
    h1: "Maurino, zapylacz Toskanii",
    lead: "Maurino to odmiana oliwek z Toskanii, jedna z pięciu najczęściej sadzonych w regionie. Plantatorzy sadzą ją między odmianami Frantoio, Leccino i Moraiolo, bo zapyla wszystkie trzy. Jej oliwa jest zielona i owocowa, ze świeżym migdałem, trawą i karczochem. Jej gorycz i pieprzność są średnie.",
    region: "Toskania",
    flavour: "Zielone owoce ze świeżym migdałem, trawą i karczochem; średnia gorycz i pieprzność",
    notes: ["Świeży migdał", "Trawa", "Karczoch"],
    facts: [
      { label: "Dojrzewanie", text: "Wczesne", source: "ioc-maurino" },
      { label: "Wydajność oliwy", text: "Niska, 13–16% masy owoców", source: "ioc-maurino" },
      { label: "Drzewo", text: "Słaby wzrost; owocuje wcześnie, obficie i co roku", source: "ioc-maurino" },
      { label: "Zapylanie", text: "Potrzebuje innych odmian; zapyla Frantoio, Leccino i Moraiolo", source: "saumitou2017" },
      { label: "Szkodniki", text: "Odporna na pawie oczko i raka oliwki", source: "ioc-maurino" },
    ],
    sections: [
      {
        h2: "Maurino zapyla Frantoio, Leccino i Moraiolo",
        blocks: [
          { p: "Odmiany oliwek dzielą się na dwie grupy zapylania: kwiat zawiązuje owoc tylko z pyłkiem z drugiej grupy. [Frantoio](/pl/odmiany-oliwek/frantoio), [Leccino](/pl/odmiany-oliwek/leccino) i [Moraiolo](/pl/odmiany-oliwek/moraiolo) należą do pierwszej grupy. Maurino należy do drugiej, więc może zapylać wszystkie trzy ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "IOC wymienia ją jako pierwszy zapylacz odmian Moraiolo i Leccino ([IOC, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))." },
        ],
      },
      {
        h2: "Maurino to jedna z niewielu starych włoskich odmian, które nadają się do gajów szpalerowych",
        blocks: [
          { p: "Maurino owocuje wcześnie i daje plon co roku, a drzewo rośnie słabo. W gaju szpalerowym w Umbrii, przy około 1 480 drzewach na hektar, w czwartym roku dała więcej oliwek z drzewa niż odmiany Leccino i [Arbequina](/pl/odmiany-oliwek/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))." },
        ],
      },
    ],
  },
};
