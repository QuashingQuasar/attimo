// Translations of the published Junip reviews, keyed by Junip review id, so the
// reviews band reads in the page's language. Each translated card carries a
// "Translated from …" line. A review with no entry here (a new one) shows as
// written, without the line, until it is added.
//
// The seven store reviews seeded in May–Nov 2025 already have approved
// translations in the dictionaries (testimonials.reviews); SEEDED maps their
// Junip id to that index so the two never drift apart.
//
// Names, dates and the JSON-LD stay in the original language.

import { getDict } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

type Lang = "en" | "de" | "fr" | "sv" | "da" | "nl" | "pl" | "cs" | "it";
type Text = { title: string | null; body: string };

/** Original language of reviews not written in English. */
const ORIGINAL: Record<number, Lang> = { 16346480: "de", 13486174: "nl" };

/** "Translated from <language>", in the page's language. */
const TRANSLATED_FROM: Record<Lang, Partial<Record<Lang, string>>> = {
  en: { de: "Translated from German", nl: "Translated from Dutch" },
  de: { en: "Aus dem Englischen übersetzt", nl: "Aus dem Niederländischen übersetzt" },
  fr: { en: "Traduit de l'anglais", de: "Traduit de l'allemand", nl: "Traduit du néerlandais" },
  sv: { en: "Översatt från engelska", de: "Översatt från tyska", nl: "Översatt från nederländska" },
  da: { en: "Oversat fra engelsk", de: "Oversat fra tysk", nl: "Oversat fra nederlandsk" },
  nl: { en: "Vertaald uit het Engels", de: "Vertaald uit het Duits" },
  pl: { en: "Przetłumaczono z angielskiego", de: "Przetłumaczono z niemieckiego", nl: "Przetłumaczono z niderlandzkiego" },
  cs: { en: "Přeloženo z angličtiny", de: "Přeloženo z němčiny", nl: "Přeloženo z nizozemštiny" },
  it: { en: "Tradotto dall'inglese", de: "Tradotto dal tedesco", nl: "Tradotto dall'olandese" },
};

/** Seeded store reviews: Junip id -> index in testimonials.reviews. */
const SEEDED: Record<number, number> = {
  16703956: 0, 16703953: 1, 16703950: 2, 16703952: 3, 16703955: 4, 16703951: 5, 16703954: 6,
};

const LOVE_IT: Partial<Record<Lang, Text>> = {
  de: { title: "Ich liebe es", body: "Der Versanddienstleister hat das Paket als zugestellt markiert, bevor es überhaupt verschickt war. Als ich mich an den Kundenservice gewandt habe, kam schnell eine Antwort, das Problem war im Nu gelöst und alle waren total nett. Und das Olivenöl selbst ist auch großartig: super hochwertig und jeden Cent wert!" },
  fr: { title: "Je l'adore", body: "Le transporteur l'avait indiqué comme livré avant même l'expédition. Quand j'ai contacté le service client, ils ont répondu et réglé le problème très vite, et ils ont été adorables du début à la fin. Et l'huile elle-même est excellente aussi : de très grande qualité et elle vaut chaque centime !" },
  sv: { title: "Älskar den", body: "Fraktbolaget markerade paketet som levererat innan det ens hade skickats, och när jag kontaktade kundtjänst svarade de och löste det jättesnabbt. De var underbara rakt igenom. Och själva olivoljan är också fantastisk, superhög kvalitet och värd varenda krona!" },
  da: { title: "Elsker den", body: "Fragtfirmaet meldte pakken leveret, før den overhovedet var sendt, og da jeg kontaktede kundeservice, svarede de og fik det løst meget hurtigt. De var søde hele vejen igennem. Og selve olivenolien er også fantastisk, super høj kvalitet og hver en krone værd!" },
  nl: { title: "Ik ben er dol op", body: "Het verzendbedrijf zette het pakket op geleverd nog voor het verstuurd was. Toen ik de klantenservice contacteerde, reageerden ze en losten ze het heel snel op, en ze waren ontzettend vriendelijk. En de olijfolie zelf is ook geweldig: superhoge kwaliteit en elke cent waard!" },
  pl: { title: "Uwielbiam ją", body: "Firma kurierska oznaczyła paczkę jako doręczoną, zanim w ogóle ją nadano. Obsługa klienta odpowiedziała na moją wiadomość i bardzo szybko wszystko naprawiła, a do tego była przemiła. Sama oliwa też jest świetna: bardzo wysokiej jakości i warta każdej złotówki!" },
  cs: { title: "Zbožňuju ho", body: "Přepravní společnost označila zásilku jako doručenou dřív, než ji vůbec odeslali. Zákaznická podpora mi odpověděla, všechno hodně rychle vyřešila a byla moc milá. A samotný olivový olej je taky skvělý: super kvalita a stojí za každou korunu!" },
  it: { title: "Lo adoro", body: "Il corriere lo dava per consegnato prima ancora che fosse spedito. Quando ho contattato il servizio clienti mi hanno risposto e hanno risolto in fretta, e sono stati gentilissimi dall'inizio alla fine. E anche l'olio di oliva è ottimo: qualità altissima, vale ogni centesimo!" },
};

const FAST_DELIVERY: Partial<Record<Lang, Text>> = {
  de: { title: "Schnelle Lieferung, gutes Produkt!", body: "Schnelle Lieferung, gutes Produkt!" },
  fr: { title: "Livraison rapide, bon produit !", body: "Livraison rapide, bon produit !" },
  sv: { title: "Snabb leverans, bra produkt!", body: "Snabb leverans, bra produkt!" },
  da: { title: "Hurtig levering, godt produkt!", body: "Hurtig levering, godt produkt!" },
  nl: { title: "Snelle levering, goed product!", body: "Snelle levering, goed product!" },
  pl: { title: "Szybka dostawa, dobry produkt!", body: "Szybka dostawa, dobry produkt!" },
  cs: { title: "Rychlé doručení, dobrý produkt!", body: "Rychlé doručení, dobrý produkt!" },
  it: { title: "Consegna veloce, buon prodotto!", body: "Consegna veloce, buon prodotto!" },
};

const T: Record<number, Partial<Record<Lang, Text>>> = {
  16376165: {
    de: { title: "Qualität!", body: "Toller Geschmack, schön „pfeffrig“. Fühlt sich nach Qualität an!" },
    fr: { title: "De la qualité !", body: "Excellent goût, belle note « poivrée ». On sent la qualité !" },
    sv: { title: "Kvalitet!", body: "Fantastisk smak, härligt ”pepprig”. Känns som kvalitet!" },
    da: { title: "Kvalitet!", body: "Skøn smag, dejligt \"peberagtig\". Føles som kvalitet!" },
    nl: { title: "Kwaliteit!", body: "Heerlijke smaak, mooi \"peperig\". Voelt als kwaliteit!" },
    pl: { title: "Jakość!", body: "Świetny smak, przyjemnie „pieprzna”. Czuć jakość!" },
    cs: { title: "Kvalita!", body: "Skvělá chuť, příjemná „pepřovost“. Je cítit kvalita!" },
    it: { title: "Qualità!", body: "Ottimo gusto, bel “piccante”. Si sente la qualità!" },
  },
  16346480: {
    en: { title: "Excellent quality", body: "Excellent quality" },
    fr: { title: "Excellente qualité", body: "Excellente qualité" },
    sv: { title: "Utmärkt kvalitet", body: "Utmärkt kvalitet" },
    da: { title: "Fremragende kvalitet", body: "Fremragende kvalitet" },
    nl: { title: "Uitstekende kwaliteit", body: "Uitstekende kwaliteit" },
    pl: { title: "Doskonała jakość", body: "Doskonała jakość" },
    cs: { title: "Vynikající kvalita", body: "Vynikající kvalita" },
    it: { title: "Qualità eccellente", body: "Qualità eccellente" },
  },
  15238005: {
    de: { title: "Tolles Olivenöl", body: "Schmeckt nach hochwertigem Olivenöl" },
    fr: { title: "Excellente huile d'olive", body: "On goûte une huile d'olive de grande qualité" },
    sv: { title: "Fantastisk olivolja", body: "Smakar olivolja av hög kvalitet" },
    da: { title: "Fantastisk olivenolie", body: "Smager af olivenolie i høj kvalitet" },
    nl: { title: "Geweldige olijfolie", body: "Proef olijfolie van hoge kwaliteit" },
    pl: { title: "Świetna oliwa", body: "W smaku czuć oliwę wysokiej jakości" },
    cs: { title: "Skvělý olivový olej", body: "Chutná jako kvalitní olivový olej" },
    it: { title: "Ottimo olio di oliva", body: "Sa di olio di oliva di alta qualità" },
  },
  14857642: {
    de: { title: "Perfekt!", body: "Perfekt!" },
    fr: { title: "Parfait !", body: "Parfait !" },
    sv: { title: "Perfekt!", body: "Perfekt!" },
    da: { title: "Perfekt!", body: "Perfekt!" },
    nl: { title: "Perfect!", body: "Perfect!" },
    pl: { title: "Idealna!", body: "Idealna!" },
    cs: { title: "Perfektní!", body: "Perfektní!" },
    it: { title: "Perfetto!", body: "Perfetto!" },
  },
  14853033: {
    de: { title: "Herrlicher Geschmack!", body: "Perfekter Geschmack, einzigartiges Aroma. Ich verwende es gern im Tomatensalat oder in Salsa." },
    fr: { title: "Un goût délicieux !", body: "Goût parfait, saveur unique. J'adore l'utiliser dans une salade de tomates ou une salsa." },
    sv: { title: "Härlig smak!", body: "Perfekt smak, unik arom. Använder den gärna i tomatsallad eller salsa." },
    da: { title: "Skøn smag!", body: "Perfekt smag, unik aroma. Bruger den gerne i tomatsalat eller salsa." },
    nl: { title: "Heerlijke smaak!", body: "Perfecte smaak, uniek aroma. Gebruik hem graag in tomatensalade of salsa." },
    pl: { title: "Cudowny smak!", body: "Idealny smak, wyjątkowy aromat. Uwielbiam ją do sałatki z pomidorów albo salsy." },
    cs: { title: "Nádherná chuť!", body: "Dokonalá chuť, jedinečné aroma. Nejradši ho dávám do rajčatového salátu nebo do salsy." },
    it: { title: "Che buon sapore!", body: "Gusto perfetto, sapore unico. Lo adoro nell'insalata di pomodori o nella salsa." },
  },
  14853019: {
    de: { title: "Herrlich", body: "Ich liebe diesen Geschmack!" },
    fr: { title: "Délicieux", body: "J'adore ce goût !" },
    sv: { title: "Underbar", body: "Älskar den här smaken!" },
    da: { title: "Dejlig", body: "Elsker den her smag!" },
    nl: { title: "Heerlijk", body: "Ik ben dol op deze smaak!" },
    pl: { title: "Cudowna", body: "Uwielbiam ten smak!" },
    cs: { title: "Lahodný", body: "Zbožňuju tuhle chuť!" },
    it: { title: "Buonissimo", body: "Adoro questo gusto!" },
  },
  14851455: FAST_DELIVERY,
  14786286: {
    de: { title: "Tolles Olivenöl. Bestelle...", body: "Tolles Olivenöl. Bestelle bald wieder!" },
    fr: { title: "Excellente huile d'olive. Je recommanderai...", body: "Excellente huile d'olive. Je recommanderai bientôt !" },
    sv: { title: "Fantastisk olivolja. Beställer...", body: "Fantastisk olivolja. Beställer snart igen!" },
    da: { title: "Fantastisk olivenolie. Bestiller...", body: "Fantastisk olivenolie. Bestiller snart igen!" },
    nl: { title: "Geweldige olijfolie. Ik bestel...", body: "Geweldige olijfolie. Ik bestel snel opnieuw!" },
    pl: { title: "Świetna oliwa. Zamówię...", body: "Świetna oliwa. Wkrótce zamówię znowu!" },
    cs: { title: "Skvělý olivový olej. Objednám...", body: "Skvělý olivový olej. Brzy objednám znovu!" },
    it: { title: "Ottimo olio di oliva. Lo riordino...", body: "Ottimo olio di oliva. Lo riordino presto!" },
  },
  14608258: LOVE_IT,
  14608257: LOVE_IT,
  14608256: LOVE_IT,
  14190653: {
    de: { title: "Gut", body: "Gut" },
    fr: { title: "Bien", body: "Bien" },
    sv: { title: "Bra", body: "Bra" },
    da: { title: "Godt", body: "Godt" },
    nl: { title: "Goed", body: "Goed" },
    pl: { title: "Dobra", body: "Dobra" },
    cs: { title: "Dobrý", body: "Dobrý" },
    it: { title: "Buono", body: "Buono" },
  },
  14087931: {
    de: { title: "Lecker. Schöner extra Kick....", body: "Lecker. Schöner extra Kick. Ich liebe es!" },
    fr: { title: "Savoureuse. Un petit plus de piquant....", body: "Savoureuse. Un petit plus de piquant bienvenu. J'adore !" },
    sv: { title: "Smakrik. Härlig extra kick....", body: "Smakrik. Härlig extra kick. Älskar den!" },
    da: { title: "Lækker. Dejligt ekstra kick....", body: "Lækker. Dejligt ekstra kick. Elsker den!" },
    nl: { title: "Lekker. Mooie extra punch....", body: "Lekker. Mooie extra punch. Ik ben er dol op!" },
    pl: { title: "Smaczna. Fajny dodatkowy pazur....", body: "Smaczna. Fajny dodatkowy pazur. Uwielbiam!" },
    cs: { title: "Chutný. Příjemný říz navíc....", body: "Chutný. Příjemný říz navíc. Zbožňuju ho!" },
    it: { title: "Gustoso. Ha una marcia in più....", body: "Gustoso. Ha una marcia in più. Lo adoro!" },
  },
  13977899: {
    de: { title: "Hervorragend", body: "Ein richtig gutes Öl mit wunderbarem Geschmack." },
    fr: { title: "Superbe", body: "Une huile vraiment bonne, au goût merveilleux." },
    sv: { title: "Suverän", body: "En riktigt bra olja med underbar smak." },
    da: { title: "Fremragende", body: "En rigtig god olie med en vidunderlig smag." },
    nl: { title: "Super", body: "Een echt goede olie met een heerlijke smaak." },
    pl: { title: "Znakomita", body: "Naprawdę dobra oliwa o wspaniałym smaku." },
    cs: { title: "Výborný", body: "Opravdu dobrý olej s nádhernou chutí." },
    it: { title: "È superbo", body: "È un olio molto buono, dal gusto meraviglioso." },
  },
  13868475: {
    de: { title: "Außergewöhnliche Qualität mit einem kräftigen, charakteristischen Kick!", body: "Dieses Olivenöl ist absolut herausragend. Wer ein authentisches Premium-Öl sucht, ist hier richtig. Es hat ein bemerkenswert reiches Geschmacksprofil, das perfekt zu hochwertigem Handwerksbrot passt. Am meisten sticht das besondere Sinneserlebnis hervor: ein perfekt getimter, verzögerter „Kick“ von Schärfe im hinteren Rachen. Dieser pfeffrige Abgang ist deutlich und kräftig und ein klares Zeichen für die ausgezeichneten chemischen Werte und die Reinheit. Ein Spitzenprodukt, das einen festen Platz in der Küche verdient. Sehr empfehlenswert!" },
    fr: { title: "Une qualité exceptionnelle, avec un piquant puissant et caractéristique !", body: "Cette huile d'olive est absolument remarquable. Si vous cherchez une huile authentique et haut de gamme, c'est celle-ci. Elle offre un profil aromatique d'une richesse étonnante, qui s'accorde parfaitement avec un bon pain artisanal. Ce qui frappe le plus, c'est l'expérience sensorielle : un « coup » de piquant parfaitement dosé et différé, au fond de la gorge. Cette finale poivrée, nette et puissante, est un signe clair d'excellentes valeurs chimiques et de pureté. Un produit haut de gamme qui mérite une place permanente dans la cuisine. Je recommande vivement !" },
    sv: { title: "Exceptionell kvalitet med en kraftig, karaktäristisk kick!", body: "Den här olivoljan är helt enastående. Letar du efter en äkta premiumolja är det den här. Den har en anmärkningsvärt rik smakprofil som passar perfekt till hantverksbröd av hög kvalitet. Det som sticker ut mest är sinnesupplevelsen: en perfekt tajmad, fördröjd ”kick” av hetta längst bak i halsen. Den pepparaktiga eftersmaken är tydlig och kraftfull och ett klart tecken på utmärkta kemiska värden och renhet. En toppklassprodukt som förtjänar en fast plats i köket. Rekommenderas varmt!" },
    da: { title: "Enestående kvalitet med et kraftigt, karakteristisk kick!", body: "Denne olivenolie er helt fremragende. Leder du efter en ægte premiumolie, er det den her. Den har en bemærkelsesværdigt rig smagsprofil, der passer perfekt til håndværksbrød af høj kvalitet. Det, der skiller sig mest ud, er sanseoplevelsen: et perfekt timet, forsinket \"kick\" af styrke bagerst i halsen. Den peberagtige eftersmag er markant og kraftig og et tydeligt tegn på fremragende kemiske værdier og renhed. Et topprodukt, der fortjener en fast plads i køkkenet. Kan varmt anbefales!" },
    nl: { title: "Uitzonderlijke kwaliteit met een krachtige, karakteristieke kick!", body: "Deze olijfolie is werkelijk uitstekend. Zoek je een authentieke premium olie, dan is dit hem. Hij heeft een opmerkelijk rijk smaakprofiel dat perfect past bij kwaliteitsvol ambachtelijk brood. Wat het meest opvalt, is de zintuiglijke ervaring: een perfect getimede, vertraagde \"kick\" van pittigheid achter in de keel. Die peperige afdronk is uitgesproken en krachtig, en een duidelijk teken van uitstekende chemische waarden en zuiverheid. Een topproduct dat een vaste plek in de keuken verdient. Een aanrader!" },
    pl: { title: "Wyjątkowa jakość z mocnym, charakterystycznym pazurem!", body: "Ta oliwa jest absolutnie wybitna. Jeśli szukasz autentycznej oliwy klasy premium, to właśnie ta. Ma niezwykle bogaty profil smakowy, który idealnie pasuje do dobrego rzemieślniczego pieczywa. Najbardziej wyróżnia się wrażenie sensoryczne: idealnie wyczuty, opóźniony „kopniak” ostrości z tyłu gardła. Ten pieprzny finisz jest wyraźny i mocny, a przy tym jasno świadczy o doskonałych parametrach chemicznych i czystości. Produkt z najwyższej półki, który zasługuje na stałe miejsce w kuchni. Gorąco polecam!" },
    cs: { title: "Výjimečná kvalita se silným, charakteristickým řízem!", body: "Tenhle olivový olej je naprosto vynikající. Pokud hledáš autentický prémiový olej, tohle je ten pravý. Má pozoruhodně bohatý chuťový profil, který se skvěle hodí ke kvalitnímu řemeslnému chlebu. Nejvíc vyniká smyslový zážitek: dokonale načasované, opožděné „kopnutí“ pálivosti vzadu v krku. Tenhle pepřový dozvuk je výrazný a silný. Jasně ukazuje na vynikající chemické hodnoty a čistotu. Špičkový produkt, který si zaslouží stálé místo v kuchyni. Vřele doporučuju!" },
    it: { title: "Qualità eccezionale, con un piccante potente e caratteristico!", body: "Questo olio di oliva è assolutamente straordinario. Se cerchi un olio autentico e di alta gamma, è questo. Ha un profilo di gusto notevolmente ricco, che si abbina alla perfezione con un buon pane artigianale. Quello che colpisce di più è l'esperienza sensoriale: una “botta” di piccante ritardata, con un tempismo perfetto, in fondo alla gola. Questo finale pepato è marcato e potente, segno chiaro di valori chimici eccellenti e di purezza. Un prodotto di prima classe, che merita un posto fisso in cucina. Consigliatissimo!" },
  },
  13691141: {
    de: { title: "Pure Qualität!", body: "Ein herrlich leicht scharfes Öl, mein Favorit!" },
    fr: { title: "De la qualité pure !", body: "Une huile délicieusement relevée, ma préférée !" },
    sv: { title: "Ren kvalitet!", body: "En härligt lite kryddig olja, min favorit!" },
    da: { title: "Ren kvalitet!", body: "En dejlig, let krydret olie, min favorit!" },
    nl: { title: "Pure kwaliteit!", body: "Een heerlijk pittige olie, mijn favoriet!" },
    pl: { title: "Czysta jakość!", body: "Przyjemnie pikantna oliwa, moja ulubiona!" },
    cs: { title: "Čistá kvalita!", body: "Příjemně pikantní olej, můj oblíbený!" },
    it: { title: "Qualità pura!", body: "Un olio piacevolmente piccante, il mio preferito!" },
  },
  13691139: {
    de: { title: "Köstlich!", body: "Absolut köstlich und ein hervorragendes Preis-Leistungs-Verhältnis!" },
    fr: { title: "Délicieuse !", body: "Absolument délicieuse, et un excellent rapport qualité-prix !" },
    sv: { title: "Utsökt!", body: "Helt utsökt och mycket prisvärd!" },
    da: { title: "Lækker!", body: "Helt igennem lækker og rigtig god værdi for pengene!" },
    nl: { title: "Heerlijk!", body: "Echt heerlijk en een uitstekende prijs-kwaliteitverhouding!" },
    pl: { title: "Pyszna!", body: "Absolutnie pyszna i świetny stosunek jakości do ceny!" },
    cs: { title: "Lahodný!", body: "Naprosto lahodný a vynikající poměr ceny a kvality!" },
    it: { title: "Delizioso!", body: "Assolutamente delizioso e con un ottimo rapporto qualità-prezzo!" },
  },
  // Lorenzo: masculine forms where the language needs them.
  13563283: {
    de: { title: null, body: "Selbst als Italiener hat mich die Nocellara regelrecht umgehauen. Diesmal habe ich auf einen fruchtigen Geschmack gesetzt, und dieses Öl war mit Abstand eines der leckersten, die ich je probiert habe. Ich habe sogar etwas zu meiner Familie mitgebracht, und beim Abendessen waren mein Vater und mein Onkel vom Geschmack und von der Qualität des Produkts schwer beeindruckt. Ich kaufe auf jeden Fall wieder." },
    fr: { title: null, body: "Même en tant qu'Italien, la Nocellara m'a littéralement bluffé. Cette fois, j'ai choisi un goût fruité, et cette huile est de loin l'une des plus savoureuses que j'aie jamais goûtées. J'en ai même apporté à ma famille, et au dîner, mon père comme mon oncle ont été très impressionnés par le goût et la qualité du produit. J'en rachèterai sans hésiter." },
    sv: { title: null, body: "Även som italienare blev jag helt golvad av Nocellaran. Den här gången valde jag efter fruktig smak, och oljan var med marginal en av de godaste jag någonsin smakat. Jag tog till och med med mig lite till familjen, och vid middagen var både min pappa och min farbror mycket imponerade av smaken och kvaliteten. Jag kommer absolut att köpa mer." },
    da: { title: null, body: "Selv som italiener blev jeg helt blæst bagover af Nocellara-olien. Denne gang valgte jeg efter frugtig smag, og olien var langt en af de lækreste, jeg nogensinde har smagt. Jeg tog endda noget med til familien, og ved middagen var både min far og min onkel meget imponerede over smagen og kvaliteten. Jeg køber helt sikkert mere." },
    nl: { title: null, body: "Zelfs als Italiaan was ik letterlijk omver geblazen door de Nocellara. Deze keer koos ik voor een fruitige smaak, en deze olie was veruit een van de lekkerste die ik ooit geproefd heb. Ik nam er zelfs wat van mee naar mijn familie, en tijdens het diner waren mijn vader en mijn oom allebei enorm onder de indruk van de smaak en de kwaliteit. Ik koop hier zeker meer van." },
    pl: { title: null, body: "Nawet jako Włoch byłem dosłownie zachwycony Nocellarą. Tym razem wybierałem pod kątem owocowego smaku i ta oliwa była zdecydowanie jedną z najsmaczniejszych, jakich kiedykolwiek próbowałem. Zawiozłem nawet trochę rodzinie i przy kolacji zarówno mój tata, jak i wujek byli pod ogromnym wrażeniem smaku i jakości. Na pewno kupię więcej." },
    cs: { title: null, body: "I mě jako Itala Nocellara doslova ohromila. Tentokrát jsem vybíral podle ovocné chuti a tenhle olej byl jednoznačně jeden z nejchutnějších, jaké jsem kdy ochutnal. Dokonce jsem trochu přivezl rodině a u večeře byli táta i strýc chutí a kvalitou nadšení. Určitě koupím další." },
    it: { title: null, body: "Sono italiano, eppure la Nocellara mi ha letteralmente lasciato a bocca aperta. Questa volta ho scelto puntando sul fruttato, e questo olio è di gran lunga uno dei più buoni che abbia mai assaggiato. Ne ho portato un po' anche alla mia famiglia e a cena sia mio padre che mio zio sono rimasti colpitissimi dal gusto e dalla qualità del prodotto. Ne comprerò sicuramente ancora." },
  },
  13519735: {
    de: { title: "Lecker!", body: "Ich liebe diesen Geschmack! Solides Olivenöl <3" },
    fr: { title: "Miam !", body: "J'adore ce goût ! Une huile d'olive solide <3" },
    sv: { title: "Mums!", body: "Älskar den här smaken! Gedigen olivolja <3" },
    da: { title: "Nam!", body: "Elsker den her smag! Solid olivenolie <3" },
    nl: { title: "Njam!", body: "Dol op deze smaak! Degelijke olijfolie <3" },
    pl: { title: "Mniam!", body: "Uwielbiam ten smak! Solidna oliwa <3" },
    cs: { title: "Mňam!", body: "Zbožňuju tuhle chuť! Poctivý olivový olej <3" },
    it: { title: "Gnam!", body: "Adoro questo gusto! Un olio di oliva serio <3" },
  },
  13509636: {
    de: { title: "Richtig gut", body: "Wunderbarer Geschmack!" },
    fr: { title: "Vraiment bonne", body: "Un goût magnifique !" },
    sv: { title: "Riktigt god", body: "Underbar smak!" },
    da: { title: "Rigtig god", body: "Skøn smag!" },
    nl: { title: "Echt goed", body: "Prachtige smaak!" },
    pl: { title: "Naprawdę dobra", body: "Piękny smak!" },
    cs: { title: "Opravdu dobrý", body: "Krásná chuť!" },
    it: { title: "Proprio buono", body: "Gusto meraviglioso!" },
  },
  13486174: {
    en: { title: "A very happy customer!", body: "Super tasty olive oil for cold dishes. And a handy pourer that makes it easy to dose." },
    de: { title: "Ein sehr zufriedener Kunde!", body: "Superleckeres Olivenöl für kalte Gerichte. Und ein praktischer Ausgießer, der das Dosieren erleichtert." },
    fr: { title: "Un client très satisfait !", body: "Une huile d'olive super bonne pour les plats froids. Et un bec verseur pratique qui facilite le dosage." },
    sv: { title: "En mycket nöjd kund!", body: "Supergod olivolja till kalla rätter. Och en smidig hällpip som gör det lätt att dosera." },
    da: { title: "En meget tilfreds kunde!", body: "Superlækker olivenolie til kolde retter. Og en praktisk hældetud, der gør det let at dosere." },
    pl: { title: "Bardzo zadowolony klient!", body: "Przepyszna oliwa do zimnych dań. I wygodny dzióbek, który ułatwia dozowanie." },
    cs: { title: "Velmi spokojený zákazník!", body: "Výborný olivový olej ke studeným jídlům. A šikovná nalévací hubička, se kterou se snadno dávkuje." },
    it: { title: "Cliente molto felice!", body: "Olio di oliva buonissimo per i piatti freddi. E un comodo beccuccio che aiuta a dosarlo." },
  },
  13467332: {
    de: { title: "tolles, leckeres Olivenöl...", body: "tolles, leckeres Olivenöl" },
    fr: { title: "excellente huile d'olive savoureuse...", body: "excellente huile d'olive savoureuse" },
    sv: { title: "fantastisk, god olivolja...", body: "fantastisk, god olivolja" },
    da: { title: "fantastisk, lækker olivenolie...", body: "fantastisk, lækker olivenolie" },
    nl: { title: "geweldige, lekkere olijfolie...", body: "geweldige, lekkere olijfolie" },
    pl: { title: "świetna, smaczna oliwa...", body: "świetna, smaczna oliwa" },
    cs: { title: "skvělý, chutný olivový olej...", body: "skvělý, chutný olivový olej" },
    it: { title: "ottimo olio di oliva, gustoso...", body: "ottimo olio di oliva, gustoso" },
  },
  // Store reviews (about the shop).
  15238007: {
    de: { title: "Tolles Einkaufserlebnis", body: "Tolles Einkaufserlebnis" },
    fr: { title: "Une super expérience d'achat", body: "Une super expérience d'achat" },
    sv: { title: "Toppen köpupplevelse", body: "Toppen köpupplevelse" },
    da: { title: "Super købsoplevelse", body: "Super købsoplevelse" },
    nl: { title: "Geweldige winkelervaring", body: "Geweldige winkelervaring" },
    pl: { title: "Świetne zakupy", body: "Świetne zakupy" },
    cs: { title: "Skvělý nákup", body: "Skvělý nákup" },
    it: { title: "Ottima esperienza d'acquisto", body: "Ottima esperienza d'acquisto" },
  },
  14853045: {
    de: { title: "Gute Qualität", body: "Ich liebe dieses kleine Unternehmen mit seiner guten Qualität." },
    fr: { title: "Bonne qualité", body: "J'adore cette petite entreprise et sa bonne qualité." },
    sv: { title: "Bra kvalitet", body: "Älskar det här lilla företaget med bra kvalitet." },
    da: { title: "God kvalitet", body: "Elsker denne lille virksomhed med god kvalitet." },
    nl: { title: "Goede kwaliteit", body: "Ik hou van dit kleine bedrijf met goede kwaliteit." },
    pl: { title: "Dobra jakość", body: "Uwielbiam tę małą firmę i jej dobrą jakość." },
    cs: { title: "Dobrá kvalita", body: "Zbožňuju tuhle malou firmu a její dobrou kvalitu." },
    it: { title: "Buona qualità", body: "Adoro questa piccola azienda e la sua buona qualità." },
  },
  13977901: {
    de: { title: "Hervorragend", body: "Gutes Öl und schneller Versand, ich bestelle mehr" },
    fr: { title: "Superbe", body: "Bonne huile et livraison rapide, je vais en racheter" },
    sv: { title: "Suveränt", body: "Bra olja och snabb leverans, jag kommer att köpa mer" },
    da: { title: "Fremragende", body: "God olie og hurtig levering, jeg køber mere" },
    nl: { title: "Super", body: "Goede olie en snelle verzending, ik ga er meer kopen" },
    pl: { title: "Znakomicie", body: "Dobra oliwa i szybka wysyłka, kupię więcej" },
    cs: { title: "Výborné", body: "Dobrý olej a rychlé doručení, koupím další" },
    it: { title: "È superbo", body: "Buon olio e spedizione veloce, ne comprerò ancora" },
  },
};

/** The "Translated from English" line for the seeded dictionary reviews. */
export function translatedFromEnglish(lang: string): string | undefined {
  return TRANSLATED_FROM[lang as Lang]?.en;
}

/**
 * A review in the page's language. `note` is the "Translated from …" line,
 * set only when the text shown is a translation.
 */
export function localizeReview(
  r: { id: number; title: string | null; body: string },
  lang: string,
): { title: string | null; body: string; note?: string } {
  const from = ORIGINAL[r.id] ?? "en";
  if (lang === from) return { title: r.title, body: r.body };
  const note = TRANSLATED_FROM[lang as Lang]?.[from];
  if (!note) return { title: r.title, body: r.body };
  if (r.id in SEEDED) {
    const seeded = getDict({ lang } as Pick<Locale, "lang">).testimonials.reviews[SEEDED[r.id]];
    return seeded ? { title: seeded.title, body: seeded.text, note } : { title: r.title, body: r.body };
  }
  const t = T[r.id]?.[lang as Lang];
  return t ? { title: t.title, body: t.body, note } : { title: r.title, body: r.body };
}
