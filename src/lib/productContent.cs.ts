// Czech product-copy overlay for the /cz/ market. AI-drafted from the English
// (pending native review). Mirrors the structure of productContentMap in
// productContent.ts EXACTLY (same keys, same numeric values, units, lab figures,
// icon paths, colours, coordinates). Only the human-readable strings are
// translated; reference ranges use the Czech decimal comma. Glossary: "extra
// panenský olivový olej", "odrůda", "raná sklizeň", "výběrový" for specialty,
// informal "ty".
import type { ProductContent } from "./productContent";

export const productContentCsMap: Record<string, ProductContent> = {
  "attimo-extra-virgin-olive-oil-coratina-500ml": {
    heroTitle: "CORATINA D'ITALIA",
    heroSubtitle: "Výběrový bio extra panenský olivový olej",
    benefits: [
      "100 % oliv Coratina, sklizených brzy a lisovaných za studena do několika hodin",
      "Kvalitu a čistotu ověřila nezávislá laboratoř",
      "Přímo z malého rodinného olivového háje v italské Apulii",
    ],
    benefitTooltip:
      "Polyfenoly jsou přírodní látky v olivovém oleji, které stojí za jeho známými zdravotními přínosy: protizánětlivými účinky, podporou srdce a antioxidační ochranou.",
    labReportUrl: "/lab/Coratina2025.pdf",
    sourceLine: "Přímo z malého rodinného olivového háje v italské Apulii",
    labelDisclosure:
      "Na fotce je lahev s novou etiketou ATTIMO. Tvůj olej ze sklizně 2024/25 dorazí s původní etiketou výrobce. Uvnitř je tentýž olej stejně vysoké kvality.",
    labTiles: [
      { key: "polyphenols", label: "BIOAKTIVNÍ POLYFENOLY", value: "1 094", unit: "mg/kg", avg: "prům. ~150 mg/kg", description: "Přírodní antioxidanty, kterým olivový olej vděčí za své zdravotní přínosy." },
      { key: "oleocanthal", label: "OLEOKANTAL", value: "120", unit: "mg/kg", avg: "prům. ~45 mg/kg", description: "Silná protizánětlivá látka, která se vyskytuje jen v olivovém oleji." },
      { key: "oleacin", label: "OLEACEIN", value: "187", unit: "mg/kg", avg: "prům. ~20 mg/kg", description: "Silný antioxidant spojovaný s ochranou srdce a cév." },
      { key: "acidity", label: "KYSELOST", value: "0.19", unit: "%", avg: "limit EU 0,8 %", description: "Nižší kyselost znamená čerstvější olivy a vyšší kvalitu." },
    ],
    tabs: {
      details: {
        origin: "Apulie, Itálie",
        olive: "Coratina",
        flavor: "Intenzivní a výrazný",
        store: "chraň před světlem a teplem",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "PEPŘOVÝ", rating: 5 },
        { label: "OVOCNÝ", rating: 4 },
        { label: "HOŘKÝ", rating: 5 },
        { label: "BYLINNÝ", rating: 3 },
      ],
      harvest:
        "Olivy se sklízejí začátkem října, dokud jsou mladé, zelené a plné polyfenolů, které dodávají chuť i zdravotní přínosy. Do několika hodin po sklizni se lisují za studena, aby si olej zachoval svůj výrazný charakter.",
      uses: "Nejlépe vynikne na závěr: pokapej jím hotové jídlo a dodá mu výraznou chuť.",
      usesExtra:
        "Skvělý ke steaku, grilované zelenině, sytým polévkám a bruschettě.",
    },
    originStory: {
      headline:
        "Coratina je nekompromisní oliva, královna polyfenolů. Dává intenzivní, hořký olej s pořádným říznem. Znalci si ho dávají po lžičce jako každodenní shot pro dlouhověkost.",
      quickRef: [
        { label: "ODRŮDA", value: "100% Coratina" },
        { label: "PŮVOD", value: "Apulie, Itálie" },
        { label: "CHUŤ", value: "Intenzivní a výrazný" },
        { label: "POUŽITÍ", value: "na pokapání čerstvých jídel" },
        { label: "SKLADOVÁNÍ", value: "mimo dosah světla a tepla" },
      ],
      features: [
        {
          title: "Intenzivní a výrazný",
          description: "Čerstvé bylinky, artyčok a černý pepř. Extrémně vysoký obsah polyfenolů: intenzivní říz a suchý závěr.",
          icon: "/icons/mortar.svg",
        },
        {
          title: "Raná sklizeň",
          description: "Olivy se sklízejí brzy, kdy obsahují nejvíc polyfenolů. Ty dodávají chuť i zdravotní přínosy.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Coratina",
          description: "Italská odrůda známá výjimečně vysokým obsahem polyfenolů a silným charakterem.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Lisováno za studena",
          description: "Lisuje se při nízké teplotě do několika hodin po sklizni, aby si olej zachoval všechnu chuť i výživné látky.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Hodí se ke všemu",
          description: "Pokapej zeleninu, dochuť maso a ryby, vylepši polévky, namáčej v něm chleba, zkus ho na zmrzlině.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "laboratorně testováno na kvalitu a čistotu",
      subheading:
        "Zdravotní tvrzení bez důkazů jsou jen marketing. Každou šarži necháváme otestovat v nezávislé laboratoři. Klíčové ukazatele kvality si můžeš ověřit.",
      values: [
        { label: "Polyfenoly", value: "1 094", unit: "mg/kg", standard: "prům. ~150 mg/kg", description: "Přírodní antioxidanty, kterým olivový olej vděčí za své zdravotní přínosy." },
        { label: "Oleokantal", value: "120", unit: "mg/kg", standard: "prům. ~45 mg/kg", description: "Silná protizánětlivá látka, která se vyskytuje jen v olivovém oleji." },
        { label: "Oleacein", value: "187", unit: "mg/kg", standard: "prům. ~20 mg/kg", description: "Silný antioxidant spojovaný s ochranou srdce a cév." },
        { label: "Kyselost", value: "0.19", unit: "%", standard: "limit EU 0,8 %", description: "Nižší kyselost znamená čerstvější olivy a vyšší kvalitu." },
        { label: "Peroxidové číslo", value: "7.2", unit: "meq/kg", standard: "limit EU 20 meq/kg", description: "Ukazuje, jak čerstvý je olej. Nízké peroxidové číslo = méně oxidace." },
        { label: "K270", value: "0.15", unit: "", standard: "limit EU 0,22", description: "Měří postup oxidace v čase. Nižší hodnota znamená čerstvější, lépe uchovaný olej." },
      ],
    },
    polyphenolValue: 1094,
    polyphenolLabel: "Coratina",
    buttonColor: "#B3E58C",
    tileBackground: "#10221B",
    tileAccent: "#B3E58C",
    originRegion: {
      heading: "Z háje do lahve",
      body: "ATTIMO Coratina pochází přímo z malého rodinného olivového háje v italské Apulii. Apulie vyrábí nejvíc olivového oleje v Itálii a je známá staletými stromy a vysokou kvalitou.\n\nPobřežní nížiny a středomořské klima dávají odrůdě Coratina ideální podmínky. Dlouhé slunečné dny koncentrují v plodech polyfenoly a dávají oleji jeho výrazný, pepřový charakter.",
      markerLon: 16.8,
      markerLat: 41.1,
      markerLabel: "Apulie",
      markerStyle: "pill-only" as const,
    },
  },

  nocellara: {
    heroTitle: "NOCELLARA D'ITALIA",
    heroSubtitle: "Výběrový extra panenský olivový olej",
    benefits: [
      "100 % oliv Nocellara, sklizených brzy a lisovaných za studena do několika hodin",
      "Kvalitu a čistotu ověřila nezávislá laboratoř",
      "Přímo z malého rodinného olivového háje v Itálii",
    ],
    benefitTooltip:
      "Polyfenoly jsou přírodní látky v olivovém oleji, které stojí za jeho známými zdravotními přínosy: protizánětlivými účinky, podporou srdce a antioxidační ochranou.",
    labReportUrl: "/lab/Nocellara2025.pdf",
    sourceLine: "Přímo z malého rodinného olivového háje v Itálii",
    labelDisclosure:
      "Na fotce je lahev s novou etiketou ATTIMO. Tvůj olej ze sklizně 2024/25 dorazí s původní etiketou výrobce. Uvnitř je tentýž olej stejně vysoké kvality.",
    labTiles: [
      { key: "polyphenols", label: "BIOAKTIVNÍ POLYFENOLY", value: "400", unit: "mg/kg", avg: "prům. ~150 mg/kg", description: "Přírodní antioxidanty, kterým olivový olej vděčí za své zdravotní přínosy." },
      { key: "oleocanthal", label: "OLEOKANTAL", value: "137", unit: "mg/kg", avg: "prům. ~45 mg/kg", description: "Silná protizánětlivá látka, která se vyskytuje jen v olivovém oleji." },
      { key: "oleacin", label: "OLEACEIN", value: "209", unit: "mg/kg", avg: "prům. ~20 mg/kg", description: "Silný antioxidant spojovaný se zdravím srdce a dlouhověkostí." },
      { key: "acidity", label: "KYSELOST", value: "0.21%", unit: "", avg: "limit EU 0,8 %", description: "Nižší kyselost znamená čerstvější olivy a vyšší kvalitu." },
    ],
    tabs: {
      details: {
        origin: "Sicílie, Itálie",
        olive: "Nocellara",
        flavor: "Jemný a ovocný",
        store: "chraň před světlem a teplem",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "OVOCNÝ", rating: 5 },
        { label: "OŘÍŠKOVÝ", rating: 4 },
        { label: "MÁSLOVÝ", rating: 4 },
        { label: "PEPŘOVÝ", rating: 2 },
      ],
      harvest:
        "Olivy se sklízejí začátkem října, dokud jsou mladé, zelené a plné polyfenolů, které dodávají chuť i zdravotní přínosy. Do několika hodin po sklizni se lisují za studena, aby si olej zachoval svůj jemný, ovocný charakter.",
      uses: "Hodí se ke všemu: pokapej jím čerstvá jídla a dodá jim jemnou chuť.",
      usesExtra:
        "Skvělý k těstovinám, vejcím, plodům moře a listovým salátům. Zkus ho i na zmrzlině.",
    },
    originStory: {
      headline:
        "Nocellara di Belice je štědrá sicilská oliva, jedna z nejceněnějších italských odrůd. Dává jemný olej s ovocnými tóny a sametovou texturou, který si snadno oblíbíš a budeš používat každý den.",
      quickRef: [
        { label: "ODRŮDA", value: "100% Nocellara" },
        { label: "PŮVOD", value: "Sicílie, Itálie" },
        { label: "CHUŤ", value: "Jemný a ovocný" },
        { label: "POUŽITÍ", value: "na pokapání čerstvých jídel" },
        { label: "SKLADOVÁNÍ", value: "mimo dosah světla a tepla" },
      ],
      features: [
        {
          title: "Jemný a ovocný",
          description: "Čerstvá mandle a zelený banán, sametová textura a kulatý závěr. Ideální na každodenní použití.",
          icon: "/icons/bread-2.svg",
        },
        {
          title: "Raná sklizeň",
          description: "Olivy se sklízejí začátkem října, kdy jsou plné polyfenolů. Ty dodávají chuť i zdravotní přínosy.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Nocellara",
          description: "Štědrá sicilská odrůda oliv, známá jemným charakterem a kulatými, ovocnými tóny.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Lisováno za studena",
          description: "Lisuje se při nízké teplotě do několika hodin po sklizni, aby si olej zachoval všechnu chuť i výživné látky.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Hodí se ke všemu",
          description: "K těstovinám, do vajec, na plody moře a listové saláty. Zkus ho i na zmrzlině.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "laboratorně testováno na kvalitu a čistotu",
      subheading:
        "Zdravotní tvrzení bez důkazů jsou jen marketing. Každou šarži necháváme otestovat v nezávislé laboratoři. Klíčové ukazatele kvality si můžeš ověřit.",
      values: [
        { label: "Polyfenoly", value: "400", unit: "mg/kg", standard: "prům. ~150 mg/kg", description: "Přírodní antioxidanty, kterým olivový olej vděčí za své zdravotní přínosy." },
        { label: "Oleokantal", value: "137", unit: "mg/kg", standard: "prům. ~45 mg/kg", description: "Silná protizánětlivá látka, která se vyskytuje jen v olivovém oleji." },
        { label: "Oleacein", value: "209", unit: "mg/kg", standard: "prům. ~20 mg/kg", description: "Silný antioxidant spojovaný se zdravím srdce a dlouhověkostí." },
        { label: "Kyselost", value: "0.21", unit: "%", standard: "limit EU 0,8 %", description: "Nižší kyselost znamená čerstvější olivy a vyšší kvalitu." },
        { label: "Peroxidové číslo", value: "7.8", unit: "meq/kg", standard: "limit EU 20 meq/kg", description: "Ukazuje, jak čerstvý je olej. Nízké peroxidové číslo = méně oxidace." },
        { label: "K270", value: "0.11", unit: "", standard: "limit EU 0,22", description: "Měří postup oxidace v čase. Nižší hodnota znamená čerstvější, lépe uchovaný olej." },
      ],
    },
    polyphenolValue: 400,
    polyphenolLabel: "Nocellara",
    buttonColor: "#ECA948",
  },

  "attimo-extra-virgin-olive-oil-picual-500ml": {
    heroTitle: "PICUAL DE ESPAÑA",
    heroSubtitle: "Výběrový extra panenský olivový olej",
    benefits: [
      "100 % oliv Picual, sklizených brzy a lisovaných za studena do několika hodin",
      "Kvalitu a čistotu ověřila nezávislá laboratoř",
      "Přímo z malého rodinného olivového háje ve španělské Andalusii",
    ],
    benefitTooltip:
      "Polyfenoly jsou přírodní látky v olivovém oleji, které stojí za jeho známými zdravotními přínosy: protizánětlivými účinky, podporou srdce a antioxidační ochranou.",
    labReportUrl: "/lab/Picual2025.pdf",
    sourceLine: "Přímo z malého rodinného olivového háje ve španělské Andalusii",
    labelDisclosure:
      "Na fotce je lahev s novou etiketou ATTIMO. Tvůj olej ze sklizně 2024/25 dorazí s původní etiketou výrobce. Uvnitř je tentýž olej stejně vysoké kvality.",
    labTiles: [
      { key: "polyphenols", label: "POLYFENOLY", value: "389", unit: "mg/kg", avg: "prům. ~150 mg/kg", description: "Přírodní antioxidanty, kterým olivový olej vděčí za své zdravotní přínosy." },
      { key: "oleocanthal", label: "OLEOKANTAL", value: "—", unit: "mg/kg", avg: "prům. ~45 mg/kg", description: "Silná protizánětlivá látka, která se vyskytuje jen v olivovém oleji." },
      { key: "oleacin", label: "OLEACEIN", value: "—", unit: "mg/kg", avg: "prům. ~20 mg/kg", description: "Silný antioxidant spojovaný s ochranou srdce a cév." },
      { key: "acidity", label: "KYSELOST", value: "0.13", unit: "%", avg: "limit EU 0,8 %", description: "Nižší kyselost znamená čerstvější olivy a vyšší kvalitu." },
    ],
    tabs: {
      details: {
        origin: "Jaén, Španělsko",
        olive: "Picual",
        flavor: "Zelený a travnatý",
        store: "chraň před světlem a teplem",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "PEPŘOVÝ", rating: 4 },
        { label: "OVOCNÝ", rating: 3 },
        { label: "HOŘKÝ", rating: 3 },
        { label: "BYLINNÝ", rating: 5 },
      ],
      harvest:
        "Olivy se sklízejí začátkem října, dokud jsou mladé, zelené a plné polyfenolů, které dodávají chuť i zdravotní přínosy. Do několika hodin po sklizni se lisují za studena, aby si olej zachoval svůj svěží charakter.",
      uses: "Nejlépe vynikne na závěr: pokapej jím hotové jídlo a dodá mu výraznou chuť.",
      usesExtra:
        "Skvělý ke grilované zelenině, polévkám, luštěninám a opečenému chlebu.",
    },
    originStory: {
      headline:
        "Picual je nejvýraznější a nejčastěji pěstovaná oliva Španělska. Dává svěží olej se zeleným říznem. V kuchyni je univerzální a má dost charakteru, aby tě neomrzel.",
      quickRef: [
        { label: "ODRŮDA", value: "100% Picual" },
        { label: "PŮVOD", value: "Jaén, Španělsko" },
        { label: "CHUŤ", value: "Zelený a travnatý" },
        { label: "POUŽITÍ", value: "na pokapání čerstvých jídel" },
        { label: "SKLADOVÁNÍ", value: "mimo dosah světla a tepla" },
      ],
      features: [
        {
          title: "Zelený a travnatý",
          description: "Vůně rajčatových listů a čerstvě posečené trávy, čistý a rázný závěr.",
          icon: "/icons/mortar.svg",
        },
        {
          title: "Raná sklizeň",
          description: "Olivy se sklízejí brzy, dokud jsou zelené a plné polyfenolů.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Picual",
          description: "Vlajková odrůda Španělska, známá stabilitou, výrazným charakterem a vysokým obsahem polyfenolů.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Lisováno za studena",
          description: "Lisuje se při nízké teplotě do několika hodin po sklizni, aby si olej zachoval všechnu chuť i výživné látky.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Hodí se ke všemu",
          description: "Pokapej zeleninu a saláty, přidej ho na cokoli z grilu, dochuť čerstvý sýr a jogurt, zkus ho s čokoládou.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "laboratorně testováno na kvalitu a čistotu",
      subheading:
        "Zdravotní tvrzení bez důkazů jsou jen marketing. Každou šarži necháváme otestovat v nezávislé laboratoři. Klíčové ukazatele kvality si můžeš ověřit.",
      values: [
        { label: "Polyfenoly", value: "389", unit: "mg/kg", standard: "prům. ~150 mg/kg", description: "Přírodní antioxidanty, kterým olivový olej vděčí za své zdravotní přínosy." },
        { label: "Oleokantal", value: "—", unit: "mg/kg", standard: "prům. ~45 mg/kg", description: "Silná protizánětlivá látka, která se vyskytuje jen v olivovém oleji." },
        { label: "Oleacein", value: "—", unit: "mg/kg", standard: "prům. ~20 mg/kg", description: "Silný antioxidant spojovaný s ochranou srdce a cév." },
        { label: "Kyselost", value: "0.13", unit: "%", standard: "limit EU 0,8 %", description: "Nižší kyselost znamená čerstvější olivy a vyšší kvalitu." },
        { label: "Peroxidové číslo", value: "5.7", unit: "meq/kg", standard: "limit EU 20 meq/kg", description: "Ukazuje, jak čerstvý je olej. Nízké peroxidové číslo = méně oxidace." },
        { label: "K270", value: "—", unit: "", standard: "limit EU 0,22", description: "Měří postup oxidace v čase. Nižší hodnota znamená čerstvější, lépe uchovaný olej." },
      ],
    },
    polyphenolValue: 389,
    polyphenolLabel: "Picual",
    buttonColor: "#B3E58C",
    tileBackground: "#B3E58C",
    tileAccent: "#1B4229",
    originRegion: {
      heading: "Z háje do lahve",
      body: "ATTIMO Picual pochází přímo z malého rodinného olivového háje v Jaénu, v srdci Andalusie. Jaén je světovým hlavním městem olivového oleje: tato jediná provincie vyrobí víc olivového oleje než kterákoli celá země mimo Španělsko.\n\nHornatá krajina s horkými dny a chladnými nocemi nutí olivy Picual hromadit víc přirozených obranných látek. Olej je proto mimořádně bohatý na polyfenoly a stabilní. Sklízí se brzy, lisuje se do několika hodin a dává sytě zelený olej s pevnou strukturou.",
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
productContentCsMap["attimo-extra-virgin-olive-oil-peranzana-500ml"] = {
  heroTitle: "PERANZANA D'ITALIA",
  heroSubtitle: "Výběrový bio extra panenský olivový olej",
  benefits: [
    "100 % oliv Peranzana, sklizených brzy a lisovaných do několika hodin",
    "Kvalitu a čistotu ověřila nezávislá laboratoř",
    "Přímo z malého rodinného olivového háje v italské Apulii",
  ],
  benefitTooltip:
    "Polyfenoly jsou přírodní látky v olivovém oleji, které stojí za jeho známými zdravotními přínosy: protizánětlivými účinky, podporou srdce a antioxidační ochranou.",
  labReportUrl: "/cz/certifikaty",
  sourceLine: "Přímo z malého rodinného olivového háje v italské Apulii",
  labelDisclosure: "",
  labTiles: [
    { key: "polyphenols", label: "BIOAKTIVNÍ POLYFENOLY", value: "—", unit: "mg/kg", avg: "prům. ~180 mg/kg", description: "Přírodní antioxidanty, kterým olivový olej vděčí za své zdravotní přínosy." },
    { key: "oleocanthal", label: "OLEOKANTAL", value: "—", unit: "mg/kg", avg: "prům. 10–30 mg/kg", description: "Silná protizánětlivá látka, která se vyskytuje jen v olivovém oleji." },
    { key: "oleacin", label: "OLEACEIN", value: "—", unit: "mg/kg", avg: "prům. 10–30 mg/kg", description: "Silný antioxidant spojovaný s ochranou srdce a cév." },
    { key: "acidity", label: "KYSELOST", value: "—", unit: "%", avg: "limit EU 0,8 %", description: "Nižší kyselost znamená čerstvější olivy a vyšší kvalitu." },
  ],
  tabs: {
    details: {
      origin: "Apulie, Itálie",
      olive: "Peranzana",
      flavor: "Jemný a ovocný",
      store: "chraň před světlem a teplem",
      volume: "500 ml",
    },
    flavorProfile: [
      { label: "OVOCNÝ", rating: 5 },
      { label: "BYLINNÝ", rating: 3 },
      { label: "PEPŘOVÝ", rating: 2 },
      { label: "HOŘKÝ", rating: 2 },
    ],
    harvest:
      "Olivy se sklízejí začátkem října, ještě zelené, a lisují se do několika hodin. Zelené olivy dávají méně oleje a víc polyfenolů.",
    uses: "Dost jemný na každý den: pokapej jím saláty, ryby a zeleninu, nebo na něm vař.",
  },
  originStory: {
    headline:
      "Peranzana roste kolem San Severa na severu Apulie. Říká se jí tam také Provenzale, podle jejího původu ve francouzském Provensálsku. Dává lehký, ovocný olej s tóny bílého ovoce a pražených mandlí.",
    quickRef: [
      { label: "ODRŮDA", value: "100% Peranzana" },
      { label: "PŮVOD", value: "Apulie, Itálie" },
      { label: "CHUŤ", value: "Jemný a ovocný" },
      { label: "POUŽITÍ", value: "každý den, za studena i na vaření" },
      { label: "SKLADOVÁNÍ", value: "mimo dosah světla a tepla" },
    ],
    features: [
      { title: "Jemný a ovocný", description: "Tóny bílého ovoce, křupavého hlávkového salátu a pražených mandlí, s jemně pepřovým závěrem.", icon: "/icons/mortar.svg" },
      { title: "Raná sklizeň", description: "Olivy se sklízejí brzy, kdy obsahují nejvíc polyfenolů. Ty dodávají chuť i zdravotní přínosy.", icon: "/icons/basket-2.svg" },
      { title: "100% Peranzana", description: "Odrůda oliv, která pochází ze severu Apulie, z okolí Foggie.", icon: "/icons/branch-2.svg" },
      { title: "Lisováno za studena", description: "Lisuje se při nízké teplotě do několika hodin po sklizni, aby si olej zachoval všechnu chuť i výživné látky.", icon: "/icons/olive.svg" },
      { title: "Hodí se ke všemu", description: "Dodej čerstvým těstovinám hedvábnost, přelij rybí crudo a tatarák, marinuj zeleninu, dochuť pečené kuře, zkus ho na zmrzlině.", icon: "/icons/bread-2.svg" },
    ],
  },
  labTrust: {
    heading: "laboratorně testováno na kvalitu a čistotu",
    subheading:
      "Zdravotní tvrzení bez důkazů jsou jen marketing. Každou šarži necháváme otestovat v nezávislé laboratoři. Klíčové ukazatele kvality si můžeš ověřit.",
    values: [
      { label: "Polyfenoly", value: "—", unit: "mg/kg", standard: "prům. ~180 mg/kg", description: "Přírodní antioxidanty, kterým olivový olej vděčí za své zdravotní přínosy." },
      { label: "Oleokantal", value: "—", unit: "mg/kg", standard: "prům. <10 mg/kg", description: "Silná protizánětlivá látka, která se vyskytuje jen v olivovém oleji." },
      { label: "Oleacein", value: "—", unit: "mg/kg", standard: "prům. <40 mg/kg", description: "Silný antioxidant spojovaný s ochranou srdce a cév." },
      { label: "Kyselost", value: "—", unit: "%", standard: "limit EU 0,8 %", description: "Nižší kyselost znamená čerstvější olivy a vyšší kvalitu." },
    ],
  },
  polyphenolValue: 0,
  polyphenolLabel: "Peranzana",
  buttonColor: "#CDDB2D",
  tileBackground: "#5C2C3C",
  tileAccent: "#DACAC0",
  originRegion: {
    heading: "Z háje do lahve",
    body: "ATTIMO Peranzana pochází přímo z malého rodinného olivového háje v italské Apulii. Odrůda je původem ze severu regionu, z roviny Tavoliere kolem San Severa a Foggie. Po Pádské nížině je Tavoliere největší rovinou Itálie.\n\nRovina leží mezi poloostrovem Gargano na východě a pohořím Monti Dauni na západě. Léta jsou tu dlouhá, horká a suchá. Peranzana se tu pěstuje jako olejná i jako stolní oliva. Sklízí se začátkem října, lisuje se do několika hodin a dává lehký, ovocný olej s jemně pepřovým závěrem.",
    markerLon: 15.55,
    markerLat: 41.6,
    markerLabel: "Apulie",
    markerStyle: "pill-only" as const,
  },
};
