// Per-variety Czech text for the olive variety atlas, translated from the
// approved English (en.varieties.ts). Facts keep their `source` keys (SOURCES in
// ../data.ts). ATTIMO lab values in prose change every harvest: see
// ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Olivový olej Coratina: polyfenoly, chuť a původ",
    description: "Coratina, oliva z Apulie: její chuť, rozpětí polyfenolů z publikovaných studií a každý olej z odrůdy Coratina v Indexu polyfenolů s laboratorními hodnotami.",
    h1: "Coratina, hořká a štiplavá oliva z Apulie",
    lead: "Coratina je odrůda oliv z náhorní plošiny Murgia v Apulii na jihu Itálie. Její olej patří k nejhořčím a nejštiplavějším ze všech odrůd, protože obsahuje víc polyfenolů než většina ostatních: v italské národní databázi jednoodrůdových olejů má Coratina nejvyšší průměr z italských odrůd v tomto atlasu.",
    region: "Náhorní plošina Murgia, Apulie",
    flavour: "Hořká a štiplavá, se zeleným rajčetem, artyčokem a čerstvě posekanou trávou",
    notes: ["Zelené rajče", "Artyčok", "Čerstvě posekaná tráva"],
    facts: [
      { label: "Osázená plocha", text: "Asi 70 000 ha v Apulii, většina v provincii Bari", source: "ioc-coratina" },
      { label: "Zrání", text: "Pozdní, rozložené do několika týdnů", source: "ioc-coratina" },
      { label: "Výnos oleje", text: "20–23 % hmotnosti plodů, podle doby sklizně", source: "ioc-coratina" },
      { label: "Strom", text: "Slabá až střední vzrůstnost, nízká samosprašnost", source: "ioc-coratina" },
      { label: "Škůdci, choroby a klima", text: "Snáší chlad; vysoce náchylná k vrtuli olivové", source: "ioc-coratina" },
      { label: "Další názvy", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Coratina chutná hořce a štiplavě díky svým polyfenolům",
        blocks: [
          { p: "Coratina dostala jméno podle Corata, města na náhorní plošině Murgia severozápadně od Bari. Její olej chutná po zeleném rajčeti, artyčoku a čerstvě posekané trávě, se silnou hořkostí a pepřovým škrábáním vzadu v krku." },
          { p: "Oba vjemy pocházejí z polyfenolů. Oleokantal způsobuje štípání v krku. Oleacein a příbuzné látky dávají hořkost." },
          { p: "Při pěstování vedle sebe v jednom španělském sadu během tří sezón vytvořila Coratina víc polyfenolů než [Koroneiki](/cz/odrudy-oliv/koroneiki), [Chétoui](/cz/odrudy-oliv/chetoui), [Frantoio](/cz/odrudy-oliv/frantoio), [Arbequina](/cz/odrudy-oliv/arbequina) a [Picual](/cz/odrudy-oliv/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Coratinu používej za syrova, na jídla, která unesou její hořkost",
        blocks: [
          { ul: [
            { k: "Na dochucení", t: "grilovaná zelenina, bruschetta, fazolové a čočkové polévky, steak." },
            { k: "Vaření", t: "vařit se s ní dá. Teplo část polyfenolů rozloží, takže nejvíc jich zůstane v syrovém oleji." },
            { k: "Čerstvost", t: "hořkost a štiplavost vrcholí v prvních měsících po říjnové sklizni. Jak olej stárne, zjemňují se." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina je Coratina z rané sklizně z Apulie",
        blocks: [
          { p: "[ATTIMO Coratina](/cz/product/coratina) se sklízí zelená v říjnu a lisuje se do několika hodin. U sklizně 2026/27 bylo naměřeno 1 094 mg/kg celkových polyfenolů metodou IOC Method 2 ([laboratorní rozbor](/cz/certifikaty/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Olivový olej Peranzana: polyfenoly, chuť a původ",
    description: "Peranzana, oliva ze severní Apulie: její chuť, odkud pochází a oleje z odrůdy Peranzana v Indexu polyfenolů s laboratorními hodnotami.",
    h1: "Peranzana, lehká a ovocná oliva ze severní Apulie",
    lead: "Peranzana je odrůda oliv z roviny Tavoliere kolem San Severa a Foggie na severu Apulie. Lisuje se z ní lehký, ovocný olej s tóny bílého ovoce a pražených mandlí.",
    region: "Rovina Tavoliere, severní Apulie",
    flavour: "Lehká a ovocná: bílé ovoce, křupavý salát a pražené mandle, s měkkým štiplavým dozvukem",
    notes: ["Bílé ovoce", "Křupavý salát", "Pražená mandle"],
    facts: [
      { label: "Osázená plocha", text: "5 000–6 000 ha v Apulii, většinou na severozápadě provincie Foggia", source: "ioc-peranzana" },
      { label: "Další názvy", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "Jinde", text: "Na Sardinii roste stejný genotyp jako Bosana, hlavní odrůda ostrova", source: "ioc-peranzana" },
      { label: "Výnos oleje", text: "Asi 15 % hmotnosti plodů", source: "ioc-peranzana" },
      { label: "Strom", text: "Střední vzrůstnost, pomalý nástup plodnosti, téměř se neopyluje sama", source: "ioc-peranzana" },
      { label: "Stolní oliva", text: "Nakládá se i jako stolní oliva, prodávaná jako Peranzana Alta Daunia", source: "speranza2022" },
    ],
    sections: [
      {
        h2: "Peranzaně se říká také Provenzale, podle jejího původu v Provence",
        blocks: [
          { p: "Peranzana roste kolem San Severa na severu Apulie, kde se jí říká také Provenzale, podle jejího původu ve francouzské Provence. Pěstuje se jako olejná i jako stolní oliva." },
          { p: "Rovina Tavoliere leží mezi poloostrovem Gargano na východě a Daunskými horami na západě. Léta tu jsou dlouhá, horká a suchá." },
        ],
      },
      {
        h2: "Peranzanu používej každý den, za syrova i k vaření",
        blocks: [
          { ul: [
            { k: "Za syrova", t: "saláty, rybí crudo a tatarák, čerstvé těstoviny." },
            { k: "K vaření", t: "marinovaná zelenina, pečené kuře, ryba z trouby." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana pochází z malého rodinného háje na severu Apulie",
        blocks: [
          { p: "[ATTIMO Peranzana](/cz/product/peranzana) se sklízí zelená začátkem října a lisuje se do několika hodin. U sklizně 2026/27 bylo naměřeno 598 mg/kg celkových polyfenolů metodou IOC Method 2 ([laboratorní rozbor](/cz/certifikaty/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Olivový olej Frantoio: polyfenoly, chuť a původ",
    description: "Frantoio, klasická oliva Toskánska: její chuť, rozpětí polyfenolů z publikovaných studií a kde roste dnes.",
    h1: "Frantoio, klasická oliva Toskánska",
    lead: "Frantoio je hlavní olejná oliva Toskánska. Pěstitelé ji od té doby vysadili po celém olivářském světě. Její olej je bylinný a vyvážený, s čerstvě posekanou trávou, zeleným jablkem a jemně štiplavým dozvukem.",
    region: "Toskánsko",
    flavour: "Bylinná a vyvážená, s čerstvě posekanou trávou, zeleným jablkem a jemně štiplavým dozvukem",
    notes: ["Čerstvě posekaná tráva", "Zelené jablko", "Jemná pepřovost"],
    facts: [
      { label: "Pěstuje se", text: "V Toskánsku, Umbrii, Ligurii a Apulii, pod místními názvy jako Correggiolo; také v olivářských oblastech po celém světě", source: "ioc-frantoio" },
      { label: "Zrání", text: "Střední až pozdní, rozložené do několika týdnů", source: "ioc-frantoio" },
      { label: "Výnos oleje", text: "Asi 18 % hmotnosti plodů", source: "ioc-frantoio" },
      { label: "Strom", text: "Silná vzrůstnost, vysoké a pravidelné sklizně, vysoká samosprašnost", source: "ioc-frantoio" },
      { label: "Škůdci, choroby a klima", text: "Náchylná ke skvrnitosti listů, nádorovitosti a vrtuli olivové; středně náchylná k chladu", source: "ioc-frantoio" },
    ],
    sections: [
      {
        h2: "Frantoio dává vyvážený olej, který se hodí k většině jídel",
        blocks: [
          { p: "Olej z odrůdy Frantoio je bylinný a lehce ovocný, s hořkostí a štiplavým dozvukem, které zůstávají ve vzájemném poměru. Hodí se za syrova i k vaření: saláty, grilované ryby, zelenina, polévky a chléb." },
        ],
      },
      {
        h2: "Klasický toskánský olej mísí Frantoio s odrůdami Leccino a Moraiolo",
        blocks: [
          { p: "Toskánské háje často kombinují tři odrůdy, které se sklízejí a lisují společně. Každá přináší do směsi něco jiného:" },
          { ul: [
            { k: "Frantoio", t: "bylinné, vyvážené jádro." },
            { k: "[Leccino](/cz/odrudy-oliv/leccino)", t: "jemnější, měkčí olej." },
            { k: "[Moraiolo](/cz/odrudy-oliv/moraiolo)", t: "hořkost a štiplavost." },
          ] },
          { p: "Jako samostatná odrůda ukazuje Frantoio svůj vlastní travnatý profil se zeleným jablkem, bez zjemnění, které přináší Leccino." },
        ],
      },
    ],
  },

  leccino: {
    title: "Olivový olej Leccino: polyfenoly, chuť a původ",
    description: "Leccino, jemná oliva Toskánska: její chuť, rozpětí polyfenolů z publikovaných studií a proč ji pěstitelé sázejí po celém světě.",
    h1: "Leccino, jemná a přizpůsobivá oliva Toskánska",
    lead: "Leccino je odrůda oliv z Toskánska, která dává jemný, hladký olej s čerstvou mandlí a lehkou ovocností. Pěstitelé ji sázejí daleko za hranicemi Toskánska, protože strom každý rok bohatě plodí. Odolává také bakterii Xylella, která stojí za hynutím olivovníků na jihu Apulie.",
    region: "Toskánsko",
    flavour: "Jemná a hladká, s čerstvou mandlí, lehkou ovocností a jemnou sladkostí",
    notes: ["Čerstvá mandle", "Lehká ovocnost", "Jemná sladkost"],
    facts: [
      { label: "Pěstuje se", text: "V Toskánsku a ve velké části střední Itálie; v posledních letech vysazována v Umbrii, Apulii a v nových olivářských zemích", source: "ioc-leccino" },
      { label: "Zrání", text: "Rané", source: "ioc-leccino" },
      { label: "Výnos oleje", text: "Asi 18 % hmotnosti plodů", source: "ioc-leccino" },
      { label: "Strom", text: "Silná vzrůstnost, vysoké a pravidelné sklizně; sama se neopylí, takže potřebuje poblíž jinou odrůdu, která ji opylí", source: "ioc-leccino" },
      { label: "Škůdci, choroby a klima", text: "Středně odolná vůči chladu a verticiliovému vadnutí; středně náchylná k vrtuli olivové", source: "ioc-leccino" },
      { label: "Xylella", text: "Odolná vůči bakterii Xylella fastidiosa, která stojí za hynutím olivovníků na jihu Apulie", source: "surano2023" },
    ],
    sections: [
      {
        h2: "Olej z odrůdy Leccino je jemný: mírná hořkost, zdrženlivá štiplavost",
        blocks: [
          { p: "Leccino dává měkký olej s čerstvou mandlí a lehkou ovocností. Hořkost je mírná a štiplavost zdrženlivá, takže olej jídlo podpoří, aniž by ho přehlušil." },
          { ul: [
            { k: "Hodí se k", t: "rybám, zelenině vařené v páře, lehkým omáčkám, pečení." },
            { k: "Polyfenoly", t: "méně než u odrůd Frantoio nebo Coratina, pokud se olivy nesklidí brzy." },
          ] },
        ],
      },
      {
        h2: "Leccino zjemňuje klasickou toskánskou směs",
        blocks: [
          { p: "V Toskánsku se Leccino obvykle lisuje společně s odrůdami [Frantoio](/cz/odrudy-oliv/frantoio) a [Moraiolo](/cz/odrudy-oliv/moraiolo). Přináší do směsi jemnou, kulatou stránku." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Olivový olej Moraiolo: polyfenoly, chuť a původ",
    description: "Moraiolo, oliva Toskánska a Umbrie: její hořká, štiplavá chuť, rozpětí polyfenolů z publikovaných studií a její místo v olejích regionu.",
    h1: "Moraiolo, hořká a štiplavá oliva Toskánska a Umbrie",
    lead: "Moraiolo je odrůda oliv z kopců Toskánska a Umbrie. Její olej je výrazně štiplavý a hořký, s čerstvým artyčokem a zeleným listem.",
    region: "Umbrie a kopce Toskánska",
    flavour: "Štiplavá a hořká, s čerstvým artyčokem, zeleným listem a dlouhým hořkým dozvukem",
    notes: ["Čerstvý artyčok", "Zelený list", "Dlouhá hořkost"],
    facts: [
      { label: "Původ", text: "Toskánsko", source: "muzzalupo2012" },
      { label: "Strom", text: "Střední vzrůstnost, pěstuje se na olej", source: "muzzalupo2012" },
      { label: "Další názvy", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Moraiolo dodává olejům střední Itálie hořkost a štiplavost",
        blocks: [
          { p: "Ve střední Itálii roste Moraiolo vedle odrůd [Frantoio](/cz/odrudy-oliv/frantoio) a [Leccino](/cz/odrudy-oliv/leccino). Vedle jemného Leccina a vyváženého Frantoia je Moraiolo ta hořká, štiplavá odrůda. Mnoha umbrijským a toskánským olejům dává jejich intenzitu." },
          { p: "V jednom sadu v Marche, kde rostlo 11 odrůd a lisovaly se za stejných podmínek, měl olej z odrůdy Moraiolo nejvíc oleokantalu, látky, která stojí za pepřovým škrábáním v krku ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "Jako samostatná odrůda je Moraiolo intenzivní olej na dochucení",
        blocks: [
          { ul: [
            { k: "Na dochucení", t: "fazolové polévky, grilované maso, bruschetta, hořká zelenina." },
            { k: "Čerstvost", t: "jako každý intenzivní olej je nejsilnější v měsících po podzimní sklizni." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Olivový olej Nocellara del Belice: polyfenoly, chuť a původ",
    description: "Nocellara del Belice, oliva západní Sicílie: její chuť, hodnoty polyfenolů a její dvojí život jako stolní oliva.",
    h1: "Nocellara del Belice, ovocná oliva západní Sicílie",
    lead: "Nocellara del Belice je odrůda oliv z údolí Belice na západní Sicílii. Její olej je ovocný a kulatý, se zelenou mandlí, čerstvými bylinkami a zralým rajčetem.",
    region: "Údolí Belice, západní Sicílie",
    flavour: "Ovocná a kulatá, se zelenou mandlí, čerstvými bylinkami a zralým rajčetem",
    notes: ["Zelená mandle", "Čerstvé bylinky", "Zralé rajče"],
    facts: [
      { label: "Pěstuje se", text: "Hlavně v údolí Belice na západní Sicílii", source: "ioc-nocellara" },
      { label: "Zrání", text: "Pozdní", source: "ioc-nocellara" },
      { label: "Výnos oleje", text: "18–19 % hmotnosti plodů", source: "ioc-nocellara" },
      { label: "Strom", text: "Střední vzrůstnost, sama se neopylí", source: "ioc-nocellara" },
      { label: "Škůdci, choroby a klima", text: "Náchylná k suchu; vysoce náchylná k vrtuli olivové, skvrnitosti listů a nádorovitosti", source: "ioc-nocellara" },
      { label: "Stolní oliva", text: "Pevná, křupavá dužina, vhodná na zelené stolní olivy", source: "ioc-nocellara" },
    ],
    sections: [
      {
        h2: "Nocellara je olejná oliva i jedna z nejznámějších sicilských stolních oliv",
        blocks: [
          { p: "Velké, jasně zelené olivy, které se v lahůdkářstvích prodávají jako sicilské olivy, jsou často Nocellara del Belice. Olej má stejný charakter: plný a ovocný, s takovou hořkostí, že je v něm poznat plnohodnotný olej." },
        ],
      },
      {
        h2: "Nocellaru používej tam, kde má olej jídlo doprovázet",
        blocks: [
          { ul: [
            { k: "Za syrova", t: "ryby, saláty, čerstvé těstoviny, mozzarella." },
            { k: "K vaření", t: "zelenina z trouby, ryby, rajčatové omáčky." },
          ] },
        ],
      },
      {
        h2: "ATTIMO prodávalo Nocellara del Belice ze sklizně 2025/26",
        blocks: [
          { p: "U oleje ATTIMO Nocellara 2025/26 bylo naměřeno 400 mg/kg celkových polyfenolů metodou IOC Method 1. Vlastní metoda laboratoře naměřila 137 mg/kg oleokantalu a 209 mg/kg oleaceinu ([laboratorní rozbor](/cz/certifikaty/nocellara-2526-hplc-2025-11)). Olej je vyprodaný a už se nevrátí." },
        ],
      },
    ],
  },

  picholine: {
    title: "Olivový olej Picholine: polyfenoly, chuť a původ",
    description: "Picholine, oliva z Nîmes a jižní Francie: její chuť, hodnoty oleokantalu z publikovaných studií a oleje z odrůdy Picholine v Indexu polyfenolů.",
    h1: "Picholine, svěží a travnatá oliva jižní Francie",
    lead: "Picholine je odrůda oliv z departementu Gard, z okolí Nîmes v Languedocu. Je hlavní odrůdou chráněného oleje z Nîmes. Její olej je svěží a travnatý, se zeleným jablkem, artyčokem a čistým štiplavým dozvukem.",
    region: "Gard, Languedoc a Provence",
    flavour: "Svěží a travnatá, se zeleným jablkem, artyčokem a čistým štiplavým dozvukem",
    notes: ["Tráva", "Zelené jablko", "Artyčok"],
    facts: [
      { label: "Domov", text: "Gard, okolí Nîmes, kde se jí původně říkalo Collias", source: "culture2020" },
      { label: "Název", text: "Možná podle bratrů Picholini, kteří v 18. století vyvinuli u Collias způsob nakládání oliv", source: "culture2020" },
      { label: "Chráněný olej", text: "Huile d'olive de Nîmes AOP musí obsahovat nejméně 70 % odrůdy Picholine", source: "culture2020" },
      { label: "Zrání", text: "V Gardu od prosince do ledna", source: "grab2013" },
      { label: "Další názvy", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "Picholine je stolní i olejná oliva",
        blocks: [
          { p: "Štíhlé zelené olivy, které se ve Francii podávají k aperitivu, jsou obvykle Picholine. Vylisované na olej dávají tytéž plody svěží, bylinný olej s umírněnou hořkostí a štiplavostí." },
          { p: "Žádná studie, kterou jsme našli, neuvádí rozpětí celkových polyfenolů pro francouzskou Picholine. Dvouletá studie odrůdy Picholine du Languedoc pěstované v Maroku naměřila 70–156 mg/kg oleokantalu a 82–139 mg/kg oleaceinu ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
        ],
      },
      {
        h2: "Picholine se hodí ke kuchyni jižní Francie",
        blocks: [
          { ul: [
            { k: "Za syrova", t: "salade niçoise, čerstvý kozí sýr, grilované ryby." },
            { k: "K vaření", t: "ratatouille, zelenina, ryby." },
          ] },
          { p: "Picholine marocaine, hlavní oliva Maroka, je i přes svůj název jiná odrůda." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Olivový olej Koroneiki: polyfenoly, chuť a původ",
    description: "Koroneiki, hlavní oliva Řecka: její chuť, polyfenoly ve 2 649 řeckých olejích a každý olej z odrůdy Koroneiki v Indexu polyfenolů s laboratorními hodnotami.",
    h1: "Koroneiki, malá oliva, ze které je většina řeckého olivového oleje",
    lead: "Koroneiki je hlavní odrůda oliv v Řecku, pěstovaná na Peloponésu a Krétě na polovině olivářské půdy země nebo víc. Z jejích malých plodů vzniká intenzivní olej: ovocný, hořký a štiplavý, se zelenými bylinkami.",
    region: "Messénie (Peloponés) a Kréta",
    flavour: "Intenzivně ovocná, hořká a štiplavá, se zelenými bylinkami a někdy s nádechem tropického ovoce",
    notes: ["Zelené bylinky", "Tropické ovoce", "Pepřovost"],
    facts: [
      { label: "Osázená plocha", text: "50–60 % olivářské půdy Řecka, většinou na Krétě a Peloponésu", source: "ioc-koroneiki" },
      { label: "Podíl na řeckém oleji", text: "Asi 70 % řeckého olivového oleje, podle odhadu v největší studii řeckých olejů", source: "diamantakos2021" },
      { label: "Zrání", text: "Rané až střední", source: "ioc-koroneiki" },
      { label: "Strom", text: "Střední vzrůstnost, malé plody, vysoké a pravidelné sklizně; sází se i do sadů v hustých řadách", source: "ioc-koroneiki" },
      { label: "Škůdci, choroby a klima", text: "Snáší sucho; citlivá na chlad; odolná vůči skvrnitosti listů; vysoce náchylná k nádorovitosti", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "Koroneiki vyvažuje hořkost ovocností",
        blocks: [
          { p: "Olivy Koroneiki jsou malé. Jejich olej je hořký a štiplavý, s ovocností v pozadí, která mu dává kulatost: zelené bylinky a v některých sklizních nádech tropického ovoce." },
          { p: "Při pěstování vedle 43 dalších odrůd v jednom španělském sadu vytvořila Koroneiki víc oleokantalu a oleaceinu, dvou nejlépe prozkoumaných polyfenolů olivového oleje, než Coratina, Frantoio nebo Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Oleje z odrůdy Koroneiki sahají od téměř nulových polyfenolů po víc než 2 600 mg/kg",
        blocks: [
          { p: "Ve 2 649 řeckých olejích z odrůdy Koroneiki měřených metodou NMR byl průměr 434 mg/kg a jednotlivé oleje sahaly od téměř nuly po 2 637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Velkou část tohoto rozptylu vysvětluje doba sklizně, protože polyfenolů s dozráváním oliv ubývá." },
          { ul: [
            { k: "Na dochucení", t: "řecký salát, grilované ryby, jehněčí, fazole." },
            { k: "Hledej", t: "datum sklizně a laboratorní rozbor s polyfenoly." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Olivový olej Manaki: polyfenoly, chuť a původ",
    description: "Manaki, oliva Korintie, Argolidy a Arkádie: její jemný, květinový olej a polyfenoly ve 261 řeckých olejích.",
    h1: "Manaki, jemná a květinová oliva Peloponésu",
    lead: "Manaki je odrůda oliv z řeckého Peloponésu, pěstovaná hlavně v Korintii, Argolidě a Arkádii. Její olej je jemný a květinový, s heřmánkem, čerstvými bylinkami a mandlí.",
    region: "Korintie, Argolida a Arkádie, Peloponés",
    flavour: "Jemná a květinová, s heřmánkem, čerstvými bylinkami, mandlí a měkkým ovocem",
    notes: ["Heřmánek", "Čerstvé bylinky", "Mandle"],
    facts: [
      { label: "Pěstuje se", text: "Peloponés, hlavně Korintie, Argolida a Arkádie", source: "revelou2021" },
      { label: "Polyfenoly", text: "Nejnižší průměr ze 13 řeckých odrůd ve studii téměř 5 000 řeckých olejů", source: "diamantakos2021" },
    ],
    sections: [
      {
        h2: "Manaki chutná po květinách, což je u olivového oleje vzácné",
        blocks: [
          { p: "Většinu olivových olejů popisuje jejich hořkost, štiplavost a ovocnost. Manaki voní a chutná po heřmánku a lučních bylinách, s měkkým mandlovým dozvukem." },
          { ul: [
            { k: "Hodí se k", t: "rybám, čerstvému sýru, lehkým salátům." },
          ] },
        ],
      },
      {
        h2: "Manaki má nejméně polyfenolů z řeckých odrůd",
        blocks: [
          { p: "V největší studii řeckých olivových olejů mělo 261 olejů z odrůdy Manaki v průměru 260 mg/kg polyfenolů podle NMR, nejméně ze 13 řeckých odrůd ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). To odpovídá její jemné chuti: polyfenoly jsou to, co dělá olivový olej hořkým a štiplavým." },
          { p: "V řeckých výsadbách převládá [Koroneiki](/cz/odrudy-oliv/koroneiki), takže jednoodrůdový olej Manaki se mimo Řecko hledá těžko." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Olivový olej Kalamon (Kalamata): polyfenoly, chuť a původ",
    description: "Kalamon, oliva Kalamata: řecká odrůda s nejvíce oleokantalu, její polyfenoly z publikovaných studií a každý olej z odrůdy Kalamon v Indexu polyfenolů.",
    h1: "Kalamon, oliva Kalamata, s nejvíce oleokantalu ze všech řeckých odrůd",
    lead: "Kalamon je odrůda, ze které pochází tmavá oliva Kalamata ve tvaru mandle z řeckého Peloponésu. Pěstuje se hlavně jako stolní oliva, ale lisuje se z ní i olej bohatší na oleokantal než z kterékoli jiné řecké odrůdy.",
    region: "Messénie a Lakónie, Peloponés",
    flavour: "Plná a ovocná, se zralým ovocem, rajčetem a silným štiplavým dozvukem",
    notes: ["Zralé ovoce", "Rajče", "Výrazná pepřovost"],
    facts: [
      { label: "Pěstuje se", text: "Messénie, Lakónie, Arkádie, Élida, Aitólie-Akarnánie a Fthiótida", source: "ioc-kalamon" },
      { label: "Stolní oliva", text: "Asi 24 % řecké půdy se stolními olivami, pěstuje se hlavně na černé olivy na řecký způsob", source: "ioc-kalamon" },
      { label: "Zrání", text: "Pozdní", source: "ioc-kalamon" },
      { label: "Strom", text: "Silná vzrůstnost, velké plody, střední výnos oleje", source: "ioc-kalamon" },
      { label: "Škůdci, choroby a klima", text: "Odolná vůči zasolení; středně odolná vůči chladu; citlivá na extrémní horko", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "Olej z odrůdy Kalamon obsahuje víc oleokantalu než kterákoli jiná řecká odrůda",
        blocks: [
          { p: "Oleokantal je polyfenol, který stojí za pepřovým škrábáním v krku. V 59 řeckých olejích z odrůdy Kalamon dosáhl v průměru 483 mg/kg podle NMR, nejvíc ze 13 řeckých odrůd ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Nejvyšší jednotlivý řecký olej v té studii, se 4 003 mg/kg celkových polyfenolů, byl z odrůdy Kalamon." },
          { p: "Při pěstování v jednom španělském sadu vedle 43 dalších odrůd vytvořila Kalamon opět nejvíc oleokantalu ze všech 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Jednoodrůdový olej z odrůdy Kalamon je vzácný, protože většina plodů se nakládá",
        blocks: [
          { p: "Kalamon se pěstuje hlavně na černé stolní olivy, prodávané jako olivy Kalamata. Olej z odrůdy Kalamon je výjimka, a proto ho prodává jen málo producentů." },
          { ul: [
            { k: "Na dochucení", t: "grilované maso a ryby, rajčata, fazole, chléb." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Olivový olej Picual: polyfenoly, chuť a původ",
    description: "Picual, oliva z Jaénu a hlavní odrůda Španělska: její chuť, polyfenoly z publikovaných studií a každý olej z odrůdy Picual v Indexu polyfenolů s laboratorními hodnotami.",
    h1: "Picual, hlavní oliva Španělska, intenzivní při rané sklizni",
    lead: "Picual je hlavní odrůda oliv ve Španělsku, pěstovaná na více než 850 000 hektarech v Andalusii a téměř v každém háji v Jaénu. Při rané sklizni dává intenzivní olej se zeleným fíkem, rajčatovou natí a hořkým dozvukem.",
    region: "Jaén, Andalusie",
    flavour: "Intenzivní a lehce dřevitá, se zeleným fíkem, rajčatovou natí a hořkým, jemně štiplavým dozvukem",
    notes: ["Zelený fík", "Rajčatová nať", "Dřevo"],
    facts: [
      { label: "Osázená plocha", text: "Víc než 850 000 ha v Andalusii: 97 % olivářské půdy v Jaénu, asi 40 % v Córdobě a Granadě", source: "ioc-picual" },
      { label: "Ve světě", text: "Nejvysazovanější odrůda oliv na světě, asi pětina všech olivových hájů", source: "olivaterm" },
      { label: "Zrání", text: "Rané; plody se snadno uvolňují ze stromu, což vyhovuje strojové sklizni", source: "ioc-picual" },
      { label: "Strom", text: "Střední vzrůstnost, brzy začíná plodit, vysoké a pravidelné sklizně", source: "ioc-picual" },
      { label: "Škůdci, choroby a klima", text: "Snáší chlad, zasolení a podmáčené půdy; vysoce náchylná ke skvrnitosti listů a verticiliovému vadnutí", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "Picual má pověst oleje na vaření, protože se většinou sklízí pozdě",
        blocks: [
          { p: "Picual, který zná většina lidí, se sklízí zralý, když plody dají nejvíc oleje. Picual z pozdní sklizně je jemný a má méně polyfenolů. Na vaření se hodí dobře." },
          { p: "Sklizená zelená dává tatáž odrůda intenzivní olej. Hořkost zesílí; chuť je plná a lehce dřevitá." },
        ],
      },
      {
        h2: "Picual je víc hořký než štiplavý",
        blocks: [
          { p: "Většina polyfenolů odrůdy Picual jsou hořké látky příbuzné oleuropeinu. Oleokantalu, látky, která stojí za pepřovým škrábáním, je málo: v jednom španělském sadu se 44 odrůdami patřil Picual k odrůdám s nejnižším obsahem ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "ATTIMO Picual je Picual z rané sklizně z Jaénu",
        blocks: [
          { p: "[ATTIMO Picual](/cz/product/picual) pochází z malého rodinného háje v Jaénu a sklízí se brzy, aby si zachoval intenzitu. U sklizně 2026/27 bylo naměřeno 389 mg/kg celkových polyfenolů metodou IOC Method 1 ([laboratorní rozbor](/cz/certifikaty/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Olivový olej Arbequina: polyfenoly, chuť a původ",
    description: "Arbequina, oliva Katalánska: její jemný, máslový olej, polyfenoly z publikovaných studií a proč ji sázejí sady v hustých řadách.",
    h1: "Arbequina, jemná oliva Katalánska, sázená v hustých řadách po celém světě",
    lead: "Arbequina je odrůda oliv z Arbecy v Katalánsku. Její olej je jemný a máslový, se zeleným banánem, jablkem a čerstvou mandlí. Hořkost nemá téměř žádnou.",
    region: "Arbeca, Katalánsko",
    flavour: "Jemná a máslová, se zeleným banánem, jablkem a čerstvou mandlí",
    notes: ["Zelený banán", "Jablko", "Čerstvá mandle"],
    facts: [
      { label: "Osázená plocha", text: "Hlavní odrůda Katalánska; základ chráněných olejů Les Garrigues a Siurana", source: "ioc-arbequina" },
      { label: "Strom", text: "Slabá vzrůstnost, brzy začíná plodit, vysoké a pravidelné sklizně", source: "ioc-arbequina" },
      { label: "Husté řady", text: "Hlavní odrůda superintenzivních sadů v hustých řadách, sklízených strojem", source: "diez2016" },
      { label: "Olej", text: "Vysoký výnos oleje; olej vydrží méně než většina ostatních", source: "ioc-arbequina" },
      { label: "Škůdci, choroby a klima", text: "Odolává chladu; snáší zasolení a skvrnitost listů; citlivá na vrtuli olivovou a verticiliové vadnutí", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "Arbequina je olivový olej, který si nejsnáz oblíbíš",
        blocks: [
          { p: "Arbequina je hladká a lehce nasládlá, téměř bez hořkosti. Její štiplavost je jen slabé zašimrání. Lidé, kteří si myslí, že olivový olej nemají rádi, mají Arbequinu často rádi." },
          { p: "Cenou za to jsou polyfenoly. Ve studii ze sklizně 2023/24 v Extremaduře klesl obsah v oleji z odrůdy Arbequina z 323 mg/kg u zelených oliv na 150 mg/kg u zralých, v každé fázi pod úrovní odrůdy Picual ze stejné oblasti ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "Malé stromy udělaly z Arbequiny odrůdu moderních sadů v hustých řadách",
        blocks: [
          { p: "Stromy Arbequina rostou pomalu a zůstávají kompaktní, takže se dají sázet blízko sebe v řadách, které sklízí stroj. Je hlavní odrůdou těchto superintenzivních sadů ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Hodí se k", t: "pečení, krátkému restování, majonéze, jídlům, kde má olej zůstat v pozadí." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Olivový olej Hojiblanca: polyfenoly, chuť a původ",
    description: "Hojiblanca, oliva Córdoby a Málagy: její vyvážený olej, polyfenoly z publikovaných studií a její využití jako stolní oliva.",
    h1: "Hojiblanca, univerzální oliva Andalusie",
    lead: "Hojiblanca je odrůda oliv z provincií Córdoba a Málaga v Andalusii. Podle osázené plochy je třetí odrůdou Španělska. Její olej je vyvážený, s čerstvými bylinkami, zelenou mandlí a lehce nasládlým dozvukem.",
    region: "Córdoba a Málaga, Andalusie",
    flavour: "Vyvážená, s čerstvými bylinkami, zelenou mandlí a lehce nasládlým dozvukem",
    notes: ["Čerstvé bylinky", "Zelená mandle", "Sladkost"],
    facts: [
      { label: "Osázená plocha", text: "Víc než 265 000 ha: Córdoba 43 %, Málaga 30 %, Sevilla 17 %, Granada 10 %", source: "ioc-hojiblanca" },
      { label: "Název", text: "Hoja blanca, bílý list, podle světlé spodní strany listů", source: "olivaterm" },
      { label: "Zrání", text: "Pozdní; plody pevně drží na stromě, což ztěžuje strojovou sklizeň", source: "ioc-hojiblanca" },
      { label: "Stolní oliva", text: "Pěstuje se na olej a jako černá stolní oliva", source: "ioc-hojiblanca" },
      { label: "Škůdci, choroby a klima", text: "Odolává suchu, vápnitým půdám a zimnímu chladu; náchylná ke skvrnitosti listů, nádorovitosti a verticiliovému vadnutí", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "Hojiblanca zvládne většinu kuchyňských úkolů",
        blocks: [
          { p: "Olej z odrůdy Hojiblanca je bylinný a lehce ovocný, s nádechem sladkosti a jemným štiplavým dozvukem. Stojí mezi jemnou Arbequinou a intenzivním Picualem." },
          { ul: [
            { k: "Za syrova", t: "saláty, rajčata, chléb." },
            { k: "K vaření", t: "zelenina, ryby, maso, pečení." },
          ] },
        ],
      },
      {
        h2: "Hojiblanca má víc polyfenolů než Arbequina",
        blocks: [
          { p: "V olejích ze stejných lisoven u Estepy během dvou sklizní měla Hojiblanca 367–405 mg/kg polyfenolů a Arbequina 222–231 mg/kg ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Olivový olej Chétoui: polyfenoly, chuť a původ",
    description: "Chétoui, oliva severního Tuniska: její intenzivní, hořký olej a polyfenoly z publikovaných studií.",
    h1: "Chétoui, hořká oliva severního Tuniska",
    lead: "Chétoui je odrůda oliv z Manouby na severu Tuniska a po odrůdě Chemlali druhá olejná odrůda země. Její olej je hořký, štiplavý a bylinný, se zelenými bylinkami a divokou rukolou.",
    region: "Severní Tunisko",
    flavour: "Hořká, štiplavá a bylinná, s čerstvými zelenými bylinkami a divokou rukolou",
    notes: ["Zelené bylinky", "Divoká rukola", "Pepřovost"],
    facts: [
      { label: "Původ", text: "Manouba, severně od Tunisu", source: "ioc-chetoui" },
      { label: "Osázená plocha", text: "Asi 12 % olivářské půdy Tuniska a 30 % jeho olivovníků; druhá olejná odrůda Tuniska", source: "ioc-chetoui" },
      { label: "Zrání", text: "Střední", source: "ioc-chetoui" },
      { label: "Klima", text: "Vyhovují jí studené zimy na severu; v horkém středu a na jihu plodí slabě", source: "ioc-chetoui" },
      { label: "Choroby a škůdci", text: "Extrémně náchylná k verticiliovému vadnutí", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "Chétoui dává jeden z nejhořčích olejů Středomoří",
        blocks: [
          { p: "Hořkost olivového oleje pochází hlavně z látek příbuzných oleuropeinu. Při pěstování v jednom španělském sadu vedle 43 dalších odrůd jich Chétoui vytvořila nejvíc ze všech 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "V tuniské studii místních a dovezených odrůd měla Chétoui ze Zaghouanu nejvíc polyfenolů, 446 mg/kg, před Koroneiki se 403 mg/kg. Chétoui z Béji měla 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "Na dochucení", t: "grilované maso, kuskus, cizrna, hořká zelenina." },
          ] },
        ],
      },
      {
        h2: "Většina tuniského oleje se prodává ve velkém bez uvedení odrůdy",
        blocks: [
          { p: "Tunisko patří k největším producentům olivového oleje na světě. Velká část jeho oleje opouští zemi ve velkých objemech; míchá se a plní do lahví jinde. Odrůda se na etiketu dostane jen zřídka, takže jednoodrůdová Chétoui je v evropských obchodech neobvyklá." },
        ],
      },
    ],
  },

  galega: {
    title: "Olivový olej Galega: chuť a původ",
    description: "Galega, tradiční oliva Portugalska: její jemný, nasládlý olej, kde roste a proč jí ubývá.",
    h1: "Galega, tradiční oliva Portugalska",
    lead: "Galega je tradiční odrůda oliv v Portugalsku, s asi 60 % olivovníků země. Pět ze šesti chráněných portugalských olejů ji uvádí mezi svými odrůdami. Její olej je jemný a nasládlý, se zralým jablkem a čerstvou mandlí.",
    region: "Střed a jih",
    flavour: "Jemná a ovocná, se zralým jablkem, čerstvou mandlí a jemnou sladkostí",
    notes: ["Zralé jablko", "Čerstvá mandle", "Sladkost"],
    facts: [
      { label: "Podíl", text: "Asi 60 % olivovníků Portugalska; spojená s 5 ze 6 chráněných olejů země", source: "sales2020" },
      { label: "Zrání", text: "Rané, mezi nejranějšími portugalskými odrůdami", source: "sales2020" },
      { label: "Výnos oleje", text: "Nízký, pod 18 % hmotnosti plodů", source: "sales2020" },
      { label: "Škůdci, choroby a klima", text: "Odolává suchu; vysoce citlivá na antraknózu, nádorovitost a vrtuli olivovou", source: "sales2020" },
      { label: "Stolní oliva", text: "Pěstuje se na olej i na stolní olivy", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "Galega dává měkký, nasládlý olej",
        blocks: [
          { p: "Olej z odrůdy Galega je hladký a ovocný, s mírnou hořkostí a tichou štiplavostí. Patří k portugalské kuchyni: grilované ryby, solená treska, brambory, zelenina." },
          { p: "Extra panenské oleje z odrůdy Galega z Beira Baixa, z oliv sklizených před plnou zralostí, měly 352 až 681 mg/kg polyfenolů ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). V olejích z Castelo Branco byly její fenoly nejvyšší u oliv sklizených brzy a s dozráváním plodů klesaly ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "Nové portugalské sady vysazují jiné odrůdy, a proto Galegy ubývá",
        blocks: [
          { p: "Stromy odrůdy Galega v tradičních, nezavlažovaných hájích dávají 3 až 5 tun oliv z hektaru. Husté sady dovezených odrůd, jako je [Arbequina](/cz/odrudy-oliv/arbequina), dávají 8 až 13, takže většina nových výsadeb sází na ně ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },

  bjelica: {
    title: "Olivový olej Istarska Bjelica: polyfenoly, chuť a původ",
    description: "Istarska Bjelica, mrazuvzdorná oliva Istrie: její hořký, štiplavý olej, polyfenoly a chráněný olej, který ji vyžaduje.",
    h1: "Istarska Bjelica, mrazuvzdorná oliva Istrie",
    lead: "Istarska Bjelica je hlavní odrůda oliv na Istrii, poloostrově, který sdílí Chorvatsko a Slovinsko. Roste blízko severní hranice pěstování oliv a snáší chlad lépe než většina odrůd. Její olej voní po čerstvých olivách a posekané trávě, s hořkou chutí a štiplavým dozvukem.",
    region: "Istrie",
    flavour: "Čerstvá zelená oliva a posekaná tráva, s hořkou chutí a štiplavým dozvukem",
    notes: ["Posekaná tráva", "Zelené rajče", "Artyčok"],
    facts: [
      { label: "Původ", text: "Istrie; podle tradice z Doliny u Terstu", source: "ioc-bjelica" },
      { label: "Podíl", text: "Asi 70 % výsadeb oliv ve Slovinsku", source: "govsi" },
      { label: "Zrání", text: "Pozdní; dnes se sklízí od poloviny října", source: "ioc-bjelica" },
      { label: "Klima", text: "Dobře snáší chlad", source: "ioc-bjelica" },
      { label: "Choroby a škůdci", text: "Velmi citlivá na vrtuli olivovou", source: "ioc-bjelica" },
    ],
    sections: [
      {
        h2: "Olej slovinské Istrie musí obsahovat nejméně 30 % odrůdy Istarska Bjelica",
        blocks: [
          { p: "Chráněný olej slovinské Istrie musí obsahovat nejméně 30 % odrůdy Istrska belica, jak se jí ve Slovinsku říká. Pravidla uvádějí důvod: její oleje obsahují mnohem víc polyfenolů než ostatní místní odrůdy ([Slovenian Istria PDO, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))." },
          { p: "Při sklizni ve stejný říjnový den na Istrii měl její olej 642 mg/kg polyfenolů. [Leccino](/cz/odrudy-oliv/leccino) ze stejné sklizně mělo 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))." },
          { ul: [
            { k: "Na dochucení", t: "grilované ryby, fazole, hořká zelenina, syrová zelenina." },
          ] },
        ],
      },
      {
        h2: "Istarska Bjelica se po mrazu v roce 1956 rozšířila po celé Istrii",
        blocks: [
          { p: "Po tuhém mrazu v roce 1956 se Istarska Bjelica rychle rozšířila po Istrii, protože dobře snáší nízké teploty ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Změna klimatu od té doby posunula její sklizeň z poloviny listopadu do poloviny října." },
        ],
      },
    ],
  },

  oblica: {
    title: "Olivový olej Oblica: polyfenoly, chuť a původ",
    description: "Oblica, hlavní oliva Chorvatska: její ovocný olej s tóny banánu a rajčete, polyfenoly a ostrovy Brač a Šolta.",
    h1: "Oblica, hlavní oliva Chorvatska",
    lead: "Oblica je nejvysazovanější odrůda oliv v Chorvatsku, pěstovaná v 60 až 75 % olivových hájů země. Pochází ze střední Dalmácie a jejích ostrovů. Její olej je ovocný, s banánem, rajčetem a zeleným jablkem. Hořkost má vyváženou.",
    region: "Střední Dalmácie",
    flavour: "Ovocná, s banánem, rajčetem a zeleným jablkem; vyvážená hořkost a štiplavost",
    notes: ["Banán", "Rajče", "Zelené jablko"],
    facts: [
      { label: "Podíl", text: "60–75 % olivových hájů Chorvatska", source: "ioc-oblica" },
      { label: "Zrání", text: "Rané; sklízí se od konce září", source: "pdo-brac" },
      { label: "Plod", text: "Asi 5 g, na olej i na stolní olivy", source: "zanetic2021" },
      { label: "Opylení", text: "Sama se opylit nedokáže", source: "vuletin2021" },
      { label: "Klima", text: "Snáší sucho; citlivá na jarní chlad", source: "ioc-oblica" },
    ],
    sections: [
      {
        h2: "Olej z odrůdy Oblica voní po banánu, rajčeti a zeleném jablku",
        blocks: [
          { p: "Ve srovnání čtyř dalmatských jednoodrůdových olejů voněla po banánu jen Oblica, vedle rajčete a jablka. Byla také nejméně svíravá ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))." },
          { p: "Její polyfenoly závisí na tom, kde a kdy se olivy sklidí. Během tří sklizní v Dalmácii měly oleje 185 až 760 mg/kg. Háje ve vnitrozemí daly zhruba dvakrát víc než háje na pobřeží, kde hodnota s dozráváním plodů klesla na polovinu ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))." },
        ],
      },
      {
        h2: "Pěstitelé na Šoltě roubují na stromy Oblica druhou odrůdu",
        blocks: [
          { p: "Oblica nedokáže nasadit plody s vlastním pylem: v jednom dalmatském sadu nevzniklo samoopylením žádné z jejích semen ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))." },
          { p: "Na ostrově Šolta pěstitelé roubují na stromy Oblica větev odrůdy Levantinka. Naroubovaná větev zlepšuje plodnost stromu a jeho výnos ([Šolta PDO, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))." },
        ],
      },
    ],
  },

  memecik: {
    title: "Olivový olej Memecik: polyfenoly, chuť a původ",
    description: "Memecik, oliva egejského pobřeží Turecka: její intenzivní olej, proč její polyfenoly závisí na datu sklizně, a její stolní olivy.",
    h1: "Memecik, oliva egejského pobřeží Turecka",
    lead: "Memecik je hlavní odrůda oliv na jižním egejském pobřeží Turecka, kolem Aydınu, İzmiru a Muğly. Tvoří asi 19 % olivovníků v zemi. Její olej z rané sklizně je intenzivní: zelená mandle, zelené jablko a posekaná tráva, se silnou hořkostí a štiplavostí.",
    region: "Aydın a Muğla",
    flavour: "Zelená mandle, zelené jablko a posekaná tráva, s výraznou hořkostí a štiplavostí",
    notes: ["Zelená mandle", "Zelené jablko", "Posekaná tráva"],
    facts: [
      { label: "Původ", text: "Provincie Muğla", source: "ioc-memecik" },
      { label: "Podíl", text: "Asi 19 % olivovníků v Turecku", source: "ioc-memecik" },
      { label: "Zrání", text: "Plody dozrávají od poloviny listopadu do poloviny prosince", source: "ioc-memecik" },
      { label: "Klima", text: "Vysoce odolná vůči suchu; vhodná do nezavlažovaných hájů", source: "ioc-memecik" },
      { label: "Stolní oliva", text: "Chráněná jako olivy Aydın Memecik, prodávané zelené, růžové a černé", source: "pdo-aydin-table" },
    ],
    sections: [
      {
        h2: "Polyfenolů v odrůdě Memecik ubude mezi říjnem a lednem o víc než 90 %",
        blocks: [
          { p: "V háji u İzmiru měl olej ze zelených oliv Memecik sklizených v polovině října 615 mg/kg polyfenolů. Olej ze stejných stromů v lednu, ze zcela zralých plodů, měl 53 mg/kg. S nimi klesla i jeho hořkost ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))." },
          { p: "Chráněné oleje z Milasu a Aydınu se vyrábějí jen z odrůdy Memecik, nebo z nejméně 95 % této odrůdy ([Milas PDO, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))." },
        ],
      },
      {
        h2: "Memecik je pojmenovaná podle malé špičky na plodu",
        blocks: [
          { p: "Memecik dostala jméno podle malé špičky ve tvaru bradavky na konci plodu, znaku, který ji odlišuje od jiných odrůd ([Aydın Memecik table olive PDO, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))." },
          { p: "Mezi její další názvy patří Aşı Yeli, Tekir a Yağlık. Yağlık znamená olejnatá a používá se i pro jiné turecké odrůdy." },
        ],
      },
    ],
  },

  cornicabra: {
    title: "Olivový olej Cornicabra: polyfenoly, chuť a původ",
    description: "Cornicabra, oliva středního Španělska: její hořký olej s vůní mandlí a jeden z nejvyšších obsahů polyfenolů ze všech odrůd.",
    h1: "Cornicabra, oliva středního Španělska",
    lead: "Cornicabra je hlavní odrůda oliv v Kastilii-La Manche, kolem Toleda a Ciudad Realu. Je čtvrtou nejvysazovanější odrůdou Španělska, na 225 799 ha. Její olej je ovocný, s mandlí a zelenými bylinkami. Končí hořkým tónem.",
    region: "Toledo a Ciudad Real",
    flavour: "Středně až intenzivně ovocná, s mandlí, zelenými bylinkami a hořkým dozvukem",
    notes: ["Mandle", "Zelené bylinky", "Hořký dozvuk"],
    facts: [
      { label: "Původ", text: "Mora v provincii Toledo", source: "pdo-montes-de-toledo" },
      { label: "Osázená plocha", text: "225 799 ha, 8 % olivových hájů Španělska (2024)", source: "esyrce2024" },
      { label: "Zrání", text: "Pozdní", source: "ioc-cornicabra" },
      { label: "Klima", text: "Snáší sucho, mráz a chudé půdy", source: "ioc-cornicabra" },
      { label: "Choroby a škůdci", text: "Extrémně náchylná k verticiliovému vadnutí", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Cornicabra měla druhý nejvyšší obsah polyfenolů ze 44 odrůd pěstovaných vedle sebe",
        blocks: [
          { p: "V sadu v Córdobě, kde 44 odrůd rostlo za stejných podmínek, měl olej z odrůdy Cornicabra během tří sklizní druhý nejvyšší obsah polyfenolů ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "V marockém sadu se 13 odrůdami měla v obou sezónách nejvíc polyfenolů, které stojí za hořkostí a štiplavostí ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
          { ul: [
            { k: "Na dochucení", t: "pečené jehněčí, zvěřina, luštěniny, rajčatové saláty." },
          ] },
        ],
      },
      {
        h2: "Olej Montes de Toledo je jen z odrůdy Cornicabra",
        blocks: [
          { p: "Chráněný olej Montes de Toledo se smí vyrábět jen z odrůdy Cornicabra. V roce 1977 pokrývala tato odrůda 99,6 % olivových hájů provincie Toledo ([Montes de Toledo PDO](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))." },
          { p: "Její název znamená kozí roh, podle zahnutých plodů ve tvaru rohu." },
        ],
      },
    ],
  },

  arbosana: {
    title: "Olivový olej Arbosana: polyfenoly, chuť a původ",
    description: "Arbosana, katalánská oliva sadů v hustých řadách: její polyfenoly, proč se sází vedle Arbequiny, a její rodiče.",
    h1: "Arbosana, katalánská oliva pro sady v hustých řadách",
    lead: "Arbosana je odrůda oliv z Penedèsu v Katalánsku. Je to malý strom, který plodí brzy a každý rok. Pěstitelé ji sázejí do sadů v hustých řadách, tedy blízko sebe vysazených řad sklízených strojem, ve Španělsku, v Kalifornii i jinde.",
    region: "Penedès, Katalánsko",
    flavour: "",
    notes: [],
    facts: [
      { label: "Původ", text: "Penedès, Katalánsko", source: "ioc-arbosana" },
      { label: "Osázená plocha", text: "16 681 ha ve Španělsku (2024)", source: "esyrce2024" },
      { label: "Zrání", text: "Pozdní", source: "ioc-arbosana" },
      { label: "Strom", text: "Malý a hustý; plodí velmi brzy, bohatě a každý rok", source: "ioc-arbosana" },
      { label: "Choroby a škůdci", text: "Vysoce odolná vůči skvrnitosti listů", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Arbosana se v sadech v hustých řadách sází s Arbequinou",
        blocks: [
          { p: "Arbequina a Arbosana jsou dvě tradiční odrůdy nejčastěji sázené do sadů v hustých řadách ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). Patří do opačných opylovacích skupin, takže se navzájem opylují ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))." },
          { p: "[Arbequina](/cz/odrudy-oliv/arbequina) je také matkou odrůdy Arbosana. Jejím otcem je pravděpodobně Vaneta, místní odrůda ze stejné oblasti ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Olej z odrůdy Arbosana má nejvíc polyfenolů při rané sklizni",
        blocks: [
          { p: "V kalifornském sadu v hustých řadách měl olej z odrůdy Arbosana při nejranějších sklizních až 420 mg/kg polyfenolů a začátkem prosince asi 110 mg/kg ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))." },
          { p: "V córdobském sadu se 44 odrůdami, všemi sklizenými ve stejné zralosti, skončila na 41. místě ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
    ],
  },

  "picholine-marocaine": {
    title: "Olivový olej Picholine marocaine: polyfenoly, chuť a původ",
    description: "Picholine marocaine, oliva většiny marockých hájů: její olej, stolní olivy a čím se liší od francouzské Picholine.",
    h1: "Picholine marocaine, oliva Maroka",
    lead: "Picholine marocaine je hlavní odrůda oliv v Maroku, na většině olivovníků země. Roste od hor po suchý jih a dává olej i stolní olivy. Její olej je středně ovocný a vyvážený, s rajčetem a kardami.",
    region: "Celé Maroko",
    flavour: "Středně ovocná a vyvážená, s rajčetem, kardami a hladkou texturou",
    notes: ["Rajče", "Kardy", "Hladká textura"],
    facts: [
      { label: "Podíl", text: "Asi 80 % marockých olivových hájů podle katalogu IOC; přes 96 % stromů podle přehledu IOC z roku 2012", source: "ioc-picholine-marocaine" },
      { label: "Klima", text: "Snáší sucho a horko", source: "ioc-drought" },
      { label: "Stolní oliva", text: "Zelená, dozrávající i černá", source: "ioc-picholine-marocaine" },
      { label: "Opylení", text: "Uvolňuje hodně pylu; dobrý opylovač", source: "ioc-picholine-marocaine" },
      { label: "Choroby a škůdci", text: "Vysoce náchylná ke skvrnitosti listů", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Picholine marocaine a francouzská Picholine jsou různé odrůdy",
        blocks: [
          { p: "Picholine marocaine sdílí název s odrůdou [Picholine](/cz/odrudy-oliv/picholine) z Languedocu ve Francii. DNA obě odrůdy rozliší; patří také do opačných opylovacích skupin ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Studie DNA z roku 2026 uvádí jako její rodiče dvě andaluské odrůdy, Gordal Sevillana a Lechín de Granada. [Cornicabra](/cz/odrudy-oliv/cornicabra) má tytéž dva rodiče ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Olej Ouezzane je jen z odrůdy Picholine marocaine",
        blocks: [
          { p: "Chráněný olej Ouezzane ze severního Maroka se smí vyrábět jen z odrůdy Picholine marocaine. Musí obsahovat nejméně 200 mg/kg polyfenolů ([Ouezzane IG, 2013](https://www.wipo.int/wipolex/fr/text/580719))." },
          { p: "Její olej zůstává tekutý až do −12 °C ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))." },
        ],
      },
    ],
  },

  cobrancosa: {
    title: "Olivový olej Cobrançosa: polyfenoly, chuť a původ",
    description: "Cobrançosa, oliva regionu Trás-os-Montes: její zelený, štiplavý olej a polyfenoly, jedny z nejvyšších mezi portugalskými odrůdami.",
    h1: "Cobrançosa, oliva severního Portugalska",
    lead: "Cobrançosa je odrůda oliv z regionu Trás-os-Montes na severovýchodě Portugalska, dnes pěstovaná po celé zemi. Její olej je zelený a ovocný, s rajčetem, zelím a zeleným jablkem. Hořkost má střední a štiplavost zřetelnou.",
    region: "Trás-os-Montes",
    flavour: "Zeleně ovocná, s rajčetem, zelím a zeleným jablkem; střední hořkost a štiplavost",
    notes: ["Rajče", "Zelí", "Zelené jablko"],
    facts: [
      { label: "Původ", text: "Trás-os-Montes, severovýchodní Portugalsko", source: "oliveira2025" },
      { label: "Zrání", text: "Střední; asi dva týdny po odrůdě Galega", source: "ferro2020" },
      { label: "Výnos oleje", text: "18–22 % hmotnosti plodů", source: "oliveira2025" },
      { label: "Klima", text: "Snáší horko a chlad; citlivá na sucho a sůl", source: "ioc-portugal2012" },
      { label: "Strom", text: "Bohatě plodí a opyluje se sama", source: "ioc-portugal2012" },
    ],
    sections: [
      {
        h2: "Cobrançosa měla nejvíc polyfenolů ze 7 portugalských odrůd",
        blocks: [
          { p: "V laboratorně lisovaných olejích z regionů Trás-os-Montes a Beira Interior měla Cobrançosa asi 700 mg/kg polyfenolů, nejvíc ze 7 testovaných portugalských odrůd. Měla také nejsilnější zelenou ovocnost ([Oliveira, diplomová práce](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))." },
          { ul: [
            { k: "Na dochucení", t: "grilované ryby, solená treska, rajčatové saláty, zelenina." },
          ] },
        ],
      },
      {
        h2: "Cobrançosa se v chráněných portugalských olejích mísí s odrůdou Galega",
        blocks: [
          { p: "Olej Ribatejo musí obsahovat nejméně 55 % odrůdy [Galega](/cz/odrudy-oliv/galega) a nejvýš 45 % odrůdy Cobrançosa ([Ribatejo PDO](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))." },
          { p: "Na jedné farmě v Alenteju se Cobrançosa sklízela dva týdny po odrůdě Galega, s plody téměř dvakrát většími ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))." },
        ],
      },
    ],
  },

  chemlali: {
    title: "Olivový olej Chemlali: polyfenoly, chuť a původ",
    description: "Chemlali, oliva Sfaxu a většiny Tuniska: její jemný olej, drobné plody a olivový les u Sfaxu.",
    h1: "Chemlali, oliva Sfaxu",
    lead: "Chemlali je hlavní odrůda oliv v Tunisku, na 56 % jeho olivářské půdy. Pochází ze Sfaxu. Roste ve středním a jižním Tunisku, kde snáší sucho, horko a sůl. Její plody váží asi 1 g. Její olej je ovocný a jemný, se zelenou mandlí.",
    region: "Sfax, střední Tunisko",
    flavour: "Ovocná a jemná, se zelenou mandlí a někdy s rajčetem",
    notes: ["Zelená mandle", "Rajče"],
    facts: [
      { label: "Podíl", text: "56 % olivářské půdy Tuniska a 69 % jeho olivovníků", source: "ioc-chemlali" },
      { label: "Zrání", text: "Rané; sklízí se od října", source: "ioc-chemlali" },
      { label: "Plod", text: "Asi 1 g, mezi nejmenšími ze všech odrůd", source: "zarrouk2009" },
      { label: "Klima", text: "Snáší sucho, horko a sůl", source: "ioc-chemlali" },
      { label: "Choroby a škůdci", text: "Extrémně náchylná k verticiliovému vadnutí", source: "ioc-chemlali" },
    ],
    sections: [
      {
        h2: "Chemlali roste v olivovém lese u Sfaxu, 17 stromů na hektar",
        blocks: [
          { p: "V okolí Sfaxu rostou stromy Chemlali bez zavlažování 24 m od sebe, asi 17 stromů na hektar. Této výsadbě se říká olivový les u Sfaxu ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))." },
          { p: "Odrůda je rodičem dalších odrůd: studie DNA z roku 2026 ji uvádí jako rodiče izraelské odrůdy Barnea a šesti egyptských odrůd ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Olej z odrůdy Chemlali z říjnové sklizně měl 730 až 890 mg/kg polyfenolů",
        blocks: [
          { p: "V jednom sadu ve středním Tunisku, při sklizni v říjnu, měl olej z odrůdy Chemlali 730 až 890 mg/kg polyfenolů ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))." },
          { p: "Chráněný olej z Monastiru na východním pobřeží Tuniska musí obsahovat nejméně 98 % odrůdy Chemlali ([Monastir IP, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))." },
        ],
      },
    ],
  },

  tsounati: {
    title: "Olivový olej Tsounati: polyfenoly, chuť a původ",
    description: "Tsounati, horská oliva západní Kréty: její pozdní sklizeň, odolnost vůči chladu a její olej.",
    h1: "Tsounati, horská oliva Kréty",
    lead: "Tsounati je odrůda oliv ze západní Kréty a jižního Peloponésu, nazývaná také Mastoidis a v Lakónii Athinolia. Snáší chlad, a proto na Krétě roste výš než Koroneiki. Její olivy se sklízejí pozdě, od konce prosince.",
    region: "Západní Kréta",
    flavour: "Ovocná, s ovocnou olivovou vůní a mírnou hořkostí a štiplavostí",
    notes: [],
    facts: [
      { label: "Podíl", text: "15–20 % olivových hájů Řecka, podle odhadu IOC", source: "ioc-tsounati" },
      { label: "Zrání", text: "Pozdní; sklízí se od konce prosince, v horách až do dubna", source: "pdo-selino" },
      { label: "Klima", text: "Snáší chlad; citlivá na horko", source: "ioc-tsounati" },
      { label: "Stolní oliva", text: "Zelená a jako solené černé olivy", source: "ioc-tsounati" },
      { label: "Choroby a škůdci", text: "Extrémně náchylná k verticiliovému vadnutí", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Tsounati roste na Krétě nad 500 m, kde končí Koroneiki",
        blocks: [
          { p: "V Selinu na západní Krétě se [Koroneiki](/cz/odrudy-oliv/koroneiki) pěstuje do výšky asi 500 m. Výš pěstitelé sázejí Tsounati, protože snáší chlad ([Selino PDO, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))." },
          { p: "Její sklizeň začíná na konci prosince, v nejchladnějších týdnech se přeruší a končí v dubnu. Chráněný olej ze Selina obsahuje nejméně 60 % odrůdy Tsounati a nejvýš 40 % odrůdy Koroneiki." },
        ],
      },
      {
        h2: "Řecké oleje prodávané jako Athinolia mají v průměru víc polyfenolů než Koroneiki",
        blocks: [
          { p: "Při měření metodou NMR, která počítá konkrétní polyfenoly, měly řecké oleje prodávané jako Athinolia průměr 585 mg/kg. Oleje z odrůdy Koroneiki měly průměr 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))." },
          { p: "Záznam IOC o odrůdě Tsounati uvádí, že na Krétě je mnoho tisíce let starých olivovníků, které stále plodí ([katalog IOC](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))." },
        ],
      },
    ],
  },

  taggiasca: {
    title: "Olivový olej Taggiasca: polyfenoly, chuť a původ",
    description: "Taggiasca, oliva Ligurie: její jemný mandlový olej, polyfenoly z publikovaných studií a DNA, kterou sdílí s odrůdou Frantoio.",
    h1: "Taggiasca, oliva Ligurie",
    lead: "Taggiasca je hlavní odrůda oliv v západní Ligurii, na pobřeží mezi Savonou a francouzskou hranicí. Dává olej i stolní olivy. Její olej chutná po čerstvé mandli, s trochou trávy a artyčoku. Hořkost a štiplavost má lehkou.",
    region: "Západní Ligurie",
    flavour: "Čerstvá mandle, s trochou trávy a artyčoku; lehká hořkost a štiplavost",
    notes: ["Čerstvá mandle", "Tráva", "Artyčok"],
    facts: [
      { label: "Podíl", text: "Asi 90 % olivovníků v provincii Imperia", source: "rellini2022" },
      { label: "Zrání", text: "Pozdní a pomalé; sklízí se od listopadu do února", source: "italia-taggiasca" },
      { label: "Strom", text: "Vysoké, pravidelné sklizně; částečně se opyluje sám", source: "oleadb-taggiasca" },
      { label: "Klima", text: "Náchylná k mrazu", source: "pgi-taggiasche" },
      { label: "Choroby a škůdci", text: "Náchylná k vrtuli olivové, skvrnitosti listů a nádorovitosti", source: "liguria2006" },
    ],
    sections: [
      {
        h2: "Téměř všechen olej Riviera Ligure pochází z odrůdy Taggiasca",
        blocks: [
          { p: "Riviera Ligure je chráněný olej z Ligurie. V průměrném roce se téměř všechen lisuje z odrůdy Taggiasca ([Riviera Ligure PDO, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). Tamní pěstitelé tradičně sklízejí až do pozdní sezóny, a olej je díky tomu jemnější." },
          { ul: [{ k: "Za syrova", t: "pesto, saláty, ryba vařená v páře." }, { k: "Vaření a pečení", t: "zelenina, marinády, koláče." }] },
        ],
      },
      {
        h2: "Taggiasca a Frantoio mají stejnou DNA",
        blocks: [
          { p: "2 studie DNA italských oliv nedokázaly odlišit odrůdu Taggiasca od odrůdy [Frantoio](/cz/odrudy-oliv/frantoio), hlavní olejné olivy Toskánska ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283); [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). V Ligurii nese oliva jméno po městečku Taggia, kde benediktinští mniši vysadili první stromy v 10. století ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
      {
        h2: "Stolní olivy Taggiasca mají od roku 2025 vlastní chráněný název",
        blocks: [
          { p: "Olive taggiasche liguri jsou olivy Taggiasca pěstované v Ligurii, které zrají ve slaném nálevu nejméně 45 dní. Chutnají sladce s lehkou hořkostí a dužina jde snadno od pecky ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
    ],
  },
  carolea: {
    title: "Olivový olej Carolea: polyfenoly, chuť a původ",
    description: "Carolea, hlavní oliva Kalábrie: její travnatý olej, stolní olivy a olej Lametia, vyráběný téměř celý z ní.",
    h1: "Carolea, oliva Kalábrie",
    lead: "Carolea je hlavní odrůda oliv v Kalábrii, na více než 50 000 ha, většinou kolem Catanzara. Dává olej i stolní olivy. Její olej je středně ovocný a travnatý, s artyčokem a čerstvou mandlí. Hořkost a štiplavost má mírnou.",
    region: "Rovina Lamezia, Kalábrie",
    flavour: "Travnatá, s artyčokem a čerstvou mandlí; mírná hořkost a štiplavost",
    notes: ["Tráva", "Artyčok", "Čerstvá mandle"],
    facts: [
      { label: "Osázená plocha", text: "Víc než 50 000 ha", source: "ioc-carolea" },
      { label: "Zrání", text: "Pozdní; sklízí se v listopadu a prosinci", source: "pdo-lametia" },
      { label: "Výnos oleje", text: "18–22 % hmotnosti plodů", source: "ioc-carolea" },
      { label: "Klima", text: "Snáší chlad a sucho", source: "ioc-carolea" },
      { label: "Choroby a škůdci", text: "Náchylná k vrtuli olivové", source: "ioc-carolea" },
    ],
    sections: [
      {
        h2: "Olej Lametia musí obsahovat nejméně 90 % odrůdy Carolea",
        blocks: [
          { p: "Chráněný olej Lametia z roviny kolem Lamezia Terme musí obsahovat nejméně 90 % odrůdy Carolea. Zbytek pochází ze stromů vysazených mezi stromy Carolea, aby je opylovaly ([Lametia PDO, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))." },
          { p: "Stejná pravidla uvádějí, že odrůda vznikla u Nicastra, dnes součásti Lamezia Terme. Odtud pochází další z jejích názvů, Nicastrese." },
        ],
      },
      {
        h2: "Polyfenoly odrůdy Carolea jsou nejvyšší na začátku sezóny",
        blocks: [
          { p: "Kalábrijský olej z odrůdy Carolea z listopadové sklizně měl 716 mg/kg polyfenolů. Prosincová sklizeň dala 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))." },
          { p: "Komerční oleje z odrůdy Carolea v italské databázi jednoodrůdových olejů měly 218 až 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))." },
        ],
      },
    ],
  },

  maurino: {
    title: "Olivový olej Maurino: polyfenoly, chuť a původ",
    description: "Maurino, toskánský opylovač: proč se sází mezi Frantoio, Leccino a Moraiolo, jeho olej a polyfenoly.",
    h1: "Maurino, opylovač Toskánska",
    lead: "Maurino je odrůda oliv z Toskánska, jedna z pěti nejvysazovanějších v regionu. Pěstitelé ji sázejí mezi Frantoio, Leccino a Moraiolo, protože opyluje všechny tři. Její olej je zelený a ovocný, s čerstvou mandlí, trávou a artyčokem. Hořkost a štiplavost má střední.",
    region: "Toskánsko",
    flavour: "Zeleně ovocná, s čerstvou mandlí, trávou a artyčokem; střední hořkost a štiplavost",
    notes: ["Čerstvá mandle", "Tráva", "Artyčok"],
    facts: [
      { label: "Zrání", text: "Rané", source: "ioc-maurino" },
      { label: "Výnos oleje", text: "Nízký, 13–16 % hmotnosti plodů", source: "ioc-maurino" },
      { label: "Strom", text: "Slabá vzrůstnost; plodí brzy, bohatě a každý rok", source: "ioc-maurino" },
      { label: "Opylení", text: "Potřebuje jiné odrůdy; opyluje Frantoio, Leccino a Moraiolo", source: "saumitou2017" },
      { label: "Choroby a škůdci", text: "Odolává skvrnitosti listů a nádorovitosti", source: "ioc-maurino" },
    ],
    sections: [
      {
        h2: "Maurino opyluje Frantoio, Leccino a Moraiolo",
        blocks: [
          { p: "Odrůdy oliv se dělí do dvou opylovacích skupin: květ nasadí plod jen s pylem z druhé skupiny. [Frantoio](/cz/odrudy-oliv/frantoio), [Leccino](/cz/odrudy-oliv/leccino) a [Moraiolo](/cz/odrudy-oliv/moraiolo) patří všechny do první skupiny. Maurino patří do druhé, takže může opylovat všechny tři ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "IOC ho uvádí na prvním místě mezi opylovači odrůd Moraiolo a Leccino ([IOC, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))." },
        ],
      },
      {
        h2: "Maurino je jedna z mála starých italských odrůd vhodných do sadů v hustých řadách",
        blocks: [
          { p: "Maurino plodí brzy a dává úrodu každý rok na stromě se slabou vzrůstností. V sadu v hustých řadách v Umbrii, vysazeném s hustotou asi 1 480 stromů na hektar, dalo ve čtvrtém roce víc oliv na strom než Leccino a [Arbequina](/cz/odrudy-oliv/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))." },
        ],
      },
    ],
  },
};
