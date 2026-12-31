// Per-variety Dutch text for the olive variety atlas, translated from the
// approved English (en.varieties.ts). Facts that carry a number or a claim
// about the tree name their source (keys of SOURCES in ../data.ts). ATTIMO lab
// values in prose change every harvest: see
// ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Coratina-olijfolie: polyfenolen, smaak en herkomst",
    description: "Coratina, de olijf van Puglia: de smaak, het polyfenolbereik uit gepubliceerde studies en elke Coratina-olie in de Polyfenolindex met haar labcijfers.",
    h1: "Coratina, de bittere en peperige olijf van Puglia",
    lead: "Coratina is een olijfvariëteit van het Murgia-plateau in Puglia, in het zuiden van Italië. Haar olie hoort bij de bitterste en peperigste van alle variëteiten, omdat ze meer polyfenolen bevat dan de meeste: in de Italiaanse nationale databank van oliën van één variëteit heeft Coratina het hoogste gemiddelde van de Italiaanse variëteiten in deze atlas.",
    region: "Murgia-plateau, Puglia",
    flavour: "Bitter en peperig, met groene tomaat, artisjok en vers gemaaid gras",
    notes: ["Groene tomaat", "Artisjok", "Vers gemaaid gras"],
    facts: [
      { label: "Areaal", text: "Ongeveer 70.000 ha in Puglia, het grootste deel in de provincie Bari", source: "ioc-coratina" },
      { label: "Rijping", text: "Laat, gespreid over meerdere weken", source: "ioc-coratina" },
      { label: "Olieopbrengst", text: "20–23% van het vruchtgewicht, afhankelijk van het oogstmoment", source: "ioc-coratina" },
      { label: "Boom", text: "Zwakke tot gemiddelde groeikracht, weinig zelfbestuivend", source: "ioc-coratina" },
      { label: "Ziekten, plagen en klimaat", text: "Verdraagt kou; zeer gevoelig voor de olijfvlieg", source: "ioc-coratina" },
      { label: "Ook bekend als", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Coratina smaakt bitter en peperig door haar polyfenolen",
        blocks: [
          { p: "Coratina dankt haar naam aan Corato, een stadje op het Murgia-plateau ten noordwesten van Bari. De olie smaakt naar groene tomaat, artisjok en vers gemaaid gras, met een sterke bitterheid en een peperige prikkel achter in de keel." },
          { p: "Beide sensaties komen van polyfenolen. Oleocanthal veroorzaakt de prikkel in de keel. Oleaceïne en verwante stoffen geven de bitterheid." },
          { p: "Over drie seizoenen naast elkaar gekweekt in één Spaanse olijfgaard maakte Coratina meer polyfenolen dan [Koroneiki](/nl/olijfsoorten/koroneiki), [Chétoui](/nl/olijfsoorten/chetoui), [Frantoio](/nl/olijfsoorten/frantoio), [Arbequina](/nl/olijfsoorten/arbequina) en [Picual](/nl/olijfsoorten/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Gebruik Coratina rauw, op gerechten die de bitterheid aankunnen",
        blocks: [
          { ul: [
            { k: "Afwerken", t: "gegrilde groenten, bruschetta, bonen- en linzensoep, een steak." },
            { k: "Koken", t: "je kunt ermee koken. Warmte breekt een deel van de polyfenolen af, dus rauwe olie behoudt er het meest." },
            { k: "Versheid", t: "de bitterheid en de peperigheid zijn het sterkst in de eerste maanden na de oogst in oktober. Ze worden zachter naarmate de olie ouder wordt." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina is een vroeg geoogste Coratina uit Puglia",
        blocks: [
          { p: "[ATTIMO Coratina](/nl/product/coratina) wordt in oktober groen geplukt en binnen enkele uren geperst. De oogst 2026/27 mat 1.094 mg/kg totale polyfenolen volgens IOC-methode 2 ([labrapport](/nl/certificaten/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Peranzana-olijfolie: polyfenolen, smaak en herkomst",
    description: "Peranzana, de olijf van het noorden van Puglia: de smaak, de herkomst en de Peranzana-oliën in de Polyfenolindex met hun labcijfers.",
    h1: "Peranzana, de lichte en fruitige olijf van het noorden van Puglia",
    lead: "Peranzana is een olijfvariëteit van de Tavoliere-vlakte rond San Severo en Foggia, in het noorden van Puglia. Ze geeft een lichte, fruitige olie met tonen van wit fruit en geroosterde amandel.",
    region: "Tavoliere-vlakte, noorden van Puglia",
    flavour: "Licht en fruitig: wit fruit, frisse sla en geroosterde amandel, met een zachte, peperige afdronk",
    notes: ["Wit fruit", "Frisse sla", "Geroosterde amandel"],
    facts: [
      { label: "Areaal", text: "5.000–6.000 ha in Puglia, vooral in het noordwesten van de provincie Foggia", source: "ioc-peranzana" },
      { label: "Ook bekend als", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "Elders", text: "Op Sardinië groeit hetzelfde genotype als Bosana, de belangrijkste variëteit van het eiland", source: "ioc-peranzana" },
      { label: "Olieopbrengst", text: "Ongeveer 15% van het vruchtgewicht", source: "ioc-peranzana" },
      { label: "Boom", text: "Gemiddelde groeikracht, komt traag in productie, nauwelijks zelfbestuivend", source: "ioc-peranzana" },
      { label: "Tafelolijf", text: "Ook ingelegd als tafelolijf, verkocht als Peranzana Alta Daunia", source: "speranza2022" },
    ],
    sections: [
      {
        h2: "Peranzana heet ook Provenzale, naar haar oorsprong in de Provence",
        blocks: [
          { p: "Peranzana groeit rond San Severo, in het noorden van Puglia, waar ze ook Provenzale heet, naar haar oorsprong in de Franse Provence. Ze wordt zowel als olie-olijf als als tafelolijf geteeld." },
          { p: "De Tavoliere-vlakte ligt tussen het Gargano-voorgebergte in het oosten en de Daunische bergen in het westen. De zomers zijn er lang, heet en droog." },
        ],
      },
      {
        h2: "Gebruik Peranzana elke dag, rauw of gekookt",
        blocks: [
          { ul: [
            { k: "Rauw", t: "salades, crudo en tartaar van vis, verse pasta." },
            { k: "Gekookt", t: "gemarineerde groenten, geroosterde kip, vis uit de oven." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana komt van een kleine familie-olijfgaard in het noorden van Puglia",
        blocks: [
          { p: "[ATTIMO Peranzana](/nl/product/peranzana) wordt begin oktober groen geplukt en binnen enkele uren geperst. De oogst 2026/27 mat 598 mg/kg totale polyfenolen volgens IOC-methode 2 ([labrapport](/nl/certificaten/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Frantoio-olijfolie: polyfenolen, smaak en herkomst",
    description: "Frantoio, de klassieke olijf van Toscane: de smaak, het polyfenolbereik uit gepubliceerde studies en waar de variëteit vandaag groeit.",
    h1: "Frantoio, de klassieke olijf van Toscane",
    lead: "Frantoio is de belangrijkste olie-olijf van Toscane. Telers hebben haar sindsdien in olijfgebieden over de hele wereld aangeplant. De olie is kruidig en evenwichtig, met vers gemaaid gras, groene appel en een lichte peperige afdronk.",
    region: "Toscane",
    flavour: "Kruidig en evenwichtig, met vers gemaaid gras, groene appel en een lichte peperige afdronk",
    notes: ["Vers gemaaid gras", "Groene appel", "Lichte peper"],
    facts: [
      { label: "Teelt", text: "Toscane, Umbrië, Ligurië en Puglia, onder lokale namen zoals Correggiolo; ook olijfgebieden wereldwijd", source: "ioc-frantoio" },
      { label: "Rijping", text: "Middelvroeg tot laat, gespreid over meerdere weken", source: "ioc-frantoio" },
      { label: "Olieopbrengst", text: "Ongeveer 18% van het vruchtgewicht", source: "ioc-frantoio" },
      { label: "Boom", text: "Sterke groeikracht, hoge en regelmatige oogsten, sterk zelfbestuivend", source: "ioc-frantoio" },
      { label: "Ziekten, plagen en klimaat", text: "Gevoelig voor pauwenoog, olijfknobbel en de olijfvlieg; matig gevoelig voor kou", source: "ioc-frantoio" },
    ],
    sections: [
      {
        h2: "Frantoio geeft een evenwichtige olie die bij de meeste gerechten past",
        blocks: [
          { p: "Frantoio-olie is kruidig en licht fruitig, met een bitterheid en een peperige afdronk die in verhouding blijven. Ze leent zich even goed voor rauw gebruik als voor koken: salades, gegrilde vis, groenten, soep en brood." },
        ],
      },
      {
        h2: "Klassieke Toscaanse olie mengt Frantoio met Leccino en Moraiolo",
        blocks: [
          { p: "Toscaanse olijfgaarden combineren vaak drie variëteiten, die samen geplukt en geperst worden. Elk brengt iets in de blend:" },
          { ul: [
            { k: "Frantoio", t: "de kruidige, evenwichtige kern." },
            { k: "[Leccino](/nl/olijfsoorten/leccino)", t: "een mildere, zachtere olie." },
            { k: "[Moraiolo](/nl/olijfsoorten/moraiolo)", t: "bitterheid en peper." },
          ] },
          { p: "Als olie van één variëteit toont Frantoio haar eigen profiel van gras en groene appel, zonder de verzachting van Leccino." },
        ],
      },
    ],
  },

  leccino: {
    title: "Leccino-olijfolie: polyfenolen, smaak en herkomst",
    description: "Leccino, de milde olijf van Toscane: de smaak, het polyfenolbereik uit gepubliceerde studies en waarom telers haar wereldwijd aanplanten.",
    h1: "Leccino, de milde en veelzijdige olijf van Toscane",
    lead: "Leccino is een olijfvariëteit uit Toscane die een milde, zachte olie geeft met verse amandel en een licht fruitige toon. Telers planten haar ver buiten Toscane aan, omdat de boom elk jaar veel draagt. Ze is ook resistent tegen Xylella, de bacterie achter de olijfsterfte in het zuiden van Puglia.",
    region: "Toscane",
    flavour: "Mild en zacht, met verse amandel, licht fruit en een subtiele zoetheid",
    notes: ["Verse amandel", "Licht fruit", "Subtiele zoetheid"],
    facts: [
      { label: "Teelt", text: "Toscane en een groot deel van Midden-Italië; recenter aangeplant in Umbrië, Puglia en nieuwere olijflanden", source: "ioc-leccino" },
      { label: "Rijping", text: "Vroeg", source: "ioc-leccino" },
      { label: "Olieopbrengst", text: "Ongeveer 18% van het vruchtgewicht", source: "ioc-leccino" },
      { label: "Boom", text: "Sterke groeikracht, hoge en regelmatige oogsten; zelfsteriel, dus ze heeft een andere variëteit in de buurt nodig voor de bestuiving", source: "ioc-leccino" },
      { label: "Ziekten, plagen en klimaat", text: "Matig tolerant voor kou en verticilliumverwelking; matig gevoelig voor de olijfvlieg", source: "ioc-leccino" },
      { label: "Xylella", text: "Resistent tegen Xylella fastidiosa, de bacterie achter de olijfsterfte in het zuiden van Puglia", source: "surano2023" },
    ],
    sections: [
      {
        h2: "Leccino-olie is mild: zachte bitterheid, ingehouden peper",
        blocks: [
          { p: "Leccino geeft een zachte olie met verse amandel en licht fruit. De bitterheid is zacht en de peper ingehouden, zodat de olie een gerecht ondersteunt zonder het over te nemen." },
          { ul: [
            { k: "Lekker bij", t: "vis, gestoomde groenten, lichte sauzen, bakken." },
            { k: "Polyfenolen", t: "lager dan bij Frantoio of Coratina, tenzij de olijven vroeg geplukt worden." },
          ] },
        ],
      },
      {
        h2: "Leccino maakt de klassieke Toscaanse blend zachter",
        blocks: [
          { p: "In Toscane wordt Leccino meestal samen met [Frantoio](/nl/olijfsoorten/frantoio) en [Moraiolo](/nl/olijfsoorten/moraiolo) geperst. Ze brengt de milde, ronde kant van de blend." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Moraiolo-olijfolie: polyfenolen, smaak en herkomst",
    description: "Moraiolo, de olijf van Toscane en Umbrië: de bittere, peperige smaak, het polyfenolbereik uit gepubliceerde studies en haar plaats in de oliën van de streek.",
    h1: "Moraiolo, de bittere en peperige olijf van Toscane en Umbrië",
    lead: "Moraiolo is een olijfvariëteit uit de heuvels van Toscane en Umbrië. De olie is sterk peperig en bitter, met verse artisjok en groen blad.",
    region: "Umbrië en de Toscaanse heuvels",
    flavour: "Peperig en bitter, met verse artisjok, groen blad en een lange bittere afdronk",
    notes: ["Verse artisjok", "Groen blad", "Lange bitterheid"],
    facts: [
      { label: "Oorsprong", text: "Toscane", source: "muzzalupo2012" },
      { label: "Boom", text: "Gemiddelde groeikracht, geteeld voor olie", source: "muzzalupo2012" },
      { label: "Ook bekend als", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Moraiolo brengt de bitterheid en de peper in Midden-Italiaanse oliën",
        blocks: [
          { p: "In Midden-Italië groeit Moraiolo naast [Frantoio](/nl/olijfsoorten/frantoio) en [Leccino](/nl/olijfsoorten/leccino). Leccino is mild, Frantoio evenwichtig en Moraiolo de bittere, peperige van de drie. Ze geeft veel Umbrische en Toscaanse oliën hun intensiteit." },
          { p: "In een olijfgaard in de Marche waar 11 variëteiten onder dezelfde omstandigheden groeiden en geperst werden, bevatte Moraiolo-olie de meeste oleocanthal, de stof achter de peperige prikkel in de keel ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "Als olie van één variëteit is Moraiolo een intense olie om gerechten af te werken",
        blocks: [
          { ul: [
            { k: "Afwerken", t: "bonensoep, gegrild vlees, bruschetta, bittere groenten." },
            { k: "Versheid", t: "zoals elke intense olie is ze het sterkst in de maanden na de oogst in het najaar." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Nocellara del Belice-olijfolie: polyfenolen, smaak en herkomst",
    description: "Nocellara del Belice, de olijf van West-Sicilië: de smaak, de polyfenolcijfers en haar dubbele leven als tafelolijf.",
    h1: "Nocellara del Belice, de fruitige olijf van West-Sicilië",
    lead: "Nocellara del Belice is een olijfvariëteit uit de Belice-vallei in het westen van Sicilië. De olie is fruitig en rond, met groene amandel, verse kruiden en rijpe tomaat.",
    region: "Belice-vallei, West-Sicilië",
    flavour: "Fruitig en rond, met groene amandel, verse kruiden en rijpe tomaat",
    notes: ["Groene amandel", "Verse kruiden", "Rijpe tomaat"],
    facts: [
      { label: "Teelt", text: "Vooral de Belice-vallei in het westen van Sicilië", source: "ioc-nocellara" },
      { label: "Rijping", text: "Laat", source: "ioc-nocellara" },
      { label: "Olieopbrengst", text: "18–19% van het vruchtgewicht", source: "ioc-nocellara" },
      { label: "Boom", text: "Gemiddelde groeikracht, zelfsteriel", source: "ioc-nocellara" },
      { label: "Ziekten, plagen en klimaat", text: "Gevoelig voor droogte; zeer gevoelig voor de olijfvlieg, pauwenoog en olijfknobbel", source: "ioc-nocellara" },
      { label: "Tafelolijf", text: "Stevig, knapperig vruchtvlees, zeer geschikt voor groene tafelolijven", source: "ioc-nocellara" },
    ],
    sections: [
      {
        h2: "Nocellara is een olie-olijf en een van de bekendste tafelolijven van Sicilië",
        blocks: [
          { p: "De grote, felgroene olijven die in delicatessenzaken als Siciliaanse olijven verkocht worden, zijn vaak Nocellara del Belice. De olie deelt hun karakter: royaal en fruitig, met genoeg bitterheid om te tonen dat het een serieuze olie is." },
        ],
      },
      {
        h2: "Gebruik Nocellara waar de olie bij het gerecht moet passen",
        blocks: [
          { ul: [
            { k: "Rauw", t: "vis, salades, verse pasta, mozzarella." },
            { k: "Gekookt", t: "groenten uit de oven, vis, tomatensauzen." },
          ] },
        ],
      },
      {
        h2: "ATTIMO verkocht een Nocellara del Belice van de oogst 2025/26",
        blocks: [
          { p: "ATTIMO Nocellara 2025/26 mat 400 mg/kg totale polyfenolen volgens IOC-methode 1. De eigen methode van het lab mat 137 mg/kg oleocanthal en 209 mg/kg oleaceïne ([labrapport](/nl/certificaten/nocellara-2526-hplc-2025-11)). Ze is uitverkocht en komt niet terug." },
        ],
      },
    ],
  },

  picholine: {
    title: "Picholine-olijfolie: polyfenolen, smaak en herkomst",
    description: "Picholine, de olijf van Nîmes en het zuiden van Frankrijk: de smaak, de oleocanthalcijfers uit gepubliceerde studies en de Picholine-oliën in de Polyfenolindex.",
    h1: "Picholine, de frisse, grasachtige olijf van Zuid-Frankrijk",
    lead: "Picholine is een olijfvariëteit uit de Gard, rond Nîmes in de Languedoc. Ze is de belangrijkste variëteit van de beschermde olie van Nîmes. De olie is fris en grasachtig, met groene appel, artisjok en een zuivere peperige afdronk.",
    region: "Gard, Languedoc en Provence",
    flavour: "Fris en grasachtig, met groene appel, artisjok en een zuivere peperige afdronk",
    notes: ["Gras", "Groene appel", "Artisjok"],
    facts: [
      { label: "Thuisregio", text: "De Gard, rond Nîmes, waar ze eerst Collias heette", source: "culture2020" },
      { label: "Naam", text: "Mogelijk naar de gebroeders Picholini, die in de 18e eeuw bij Collias een inlegmethode ontwikkelden", source: "culture2020" },
      { label: "Beschermde olie", text: "Huile d'olive de Nîmes AOP moet minstens 70% Picholine bevatten", source: "culture2020" },
      { label: "Rijping", text: "December tot januari in de Gard", source: "grab2013" },
      { label: "Ook bekend als", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "Picholine is een tafelolijf en een olie-olijf",
        blocks: [
          { p: "De slanke groene olijven die in Frankrijk bij het aperitief op tafel komen, zijn meestal Picholine. Geperst tot olie geeft dezelfde vrucht een frisse, kruidige olie met een afgemeten bitterheid en peper." },
          { p: "Geen enkele studie die we vonden geeft een bereik voor de totale polyfenolen van Franse Picholine. Een tweejarige studie van Picholine du Languedoc, gekweekt in Marokko, mat 70–156 mg/kg oleocanthal en 82–139 mg/kg oleaceïne ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
        ],
      },
      {
        h2: "Picholine past bij de keuken van Zuid-Frankrijk",
        blocks: [
          { ul: [
            { k: "Rauw", t: "salade niçoise, verse geitenkaas, gegrilde vis." },
            { k: "Gekookt", t: "ratatouille, groenten, vis." },
          ] },
          { p: "Picholine marocaine, de belangrijkste olijf van Marokko, is ondanks de naam een andere variëteit." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Koroneiki-olijfolie: polyfenolen, smaak en herkomst",
    description: "Koroneiki, de belangrijkste olijf van Griekenland: de smaak, de polyfenolen van 2.649 Griekse oliën en elke Koroneiki-olie in de Polyfenolindex met haar labcijfers.",
    h1: "Koroneiki, de kleine olijf achter de meeste Griekse olijfolie",
    lead: "Koroneiki is de belangrijkste olijfvariëteit van Griekenland, geteeld op de Peloponnesos en Kreta, op de helft of meer van het olijfareaal van het land. De kleine vrucht geeft een intense olie: fruitig, bitter en peperig, met groene kruiden.",
    region: "Messenië (Peloponnesos) en Kreta",
    flavour: "Intens fruitig, bitter en peperig, met groene kruiden en soms een vleugje tropisch fruit",
    notes: ["Groene kruiden", "Tropisch fruit", "Peper"],
    facts: [
      { label: "Areaal", text: "50–60% van het olijfareaal van Griekenland, vooral op Kreta en de Peloponnesos", source: "ioc-koroneiki" },
      { label: "Aandeel in Griekse olie", text: "Ongeveer 70% van de Griekse olijfolie, volgens een schatting in de grootste studie van Griekse oliën", source: "diamantakos2021" },
      { label: "Rijping", text: "Vroeg tot middelvroeg", source: "ioc-koroneiki" },
      { label: "Boom", text: "Gemiddelde groeikracht, kleine vrucht, hoge en regelmatige oogsten; ook aangeplant in haagteelt", source: "ioc-koroneiki" },
      { label: "Ziekten, plagen en klimaat", text: "Verdraagt droogte; gevoelig voor kou; resistent tegen pauwenoog; zeer gevoelig voor olijfknobbel", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "Koroneiki brengt haar bitterheid in evenwicht met fruit",
        blocks: [
          { p: "Koroneiki-olijven zijn klein. Hun olie is bitter en peperig, met een fruitigheid eronder die haar rondheid geeft: groene kruiden en, in sommige oogsten, een vleugje tropisch fruit." },
          { p: "Naast 43 andere variëteiten gekweekt in één Spaanse olijfgaard maakte Koroneiki meer oleocanthal en oleaceïne, de twee best onderzochte polyfenolen in olijfolie, dan Coratina, Frantoio of Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Koroneiki-oliën gaan van bijna geen polyfenolen tot meer dan 2.600 mg/kg",
        blocks: [
          { p: "Over 2.649 Griekse Koroneiki-oliën, gemeten met NMR, lag het gemiddelde op 434 mg/kg en liepen afzonderlijke oliën van bijna nul tot 2.637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Het oogstmoment verklaart een groot deel van die spreiding, omdat de polyfenolen dalen naarmate de olijven rijpen." },
          { ul: [
            { k: "Afwerken", t: "Griekse salade, gegrilde vis, lam, bonen." },
            { k: "Let op", t: "een oogstdatum en een labrapport met de polyfenolen." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Manaki-olijfolie: polyfenolen, smaak en herkomst",
    description: "Manaki, de olijf van Korinthië, Argolis en Arcadië: de delicate, bloemige olie en de polyfenolen van 261 Griekse oliën.",
    h1: "Manaki, de delicate en bloemige olijf van de Peloponnesos",
    lead: "Manaki is een olijfvariëteit van de Peloponnesos in Griekenland, vooral geteeld in Korinthië, Argolis en Arcadië. De olie is delicaat en bloemig, met kamille, verse kruiden en amandel.",
    region: "Korinthië, Argolis en Arcadië, Peloponnesos",
    flavour: "Delicaat en bloemig, met kamille, verse kruiden, amandel en zacht fruit",
    notes: ["Kamille", "Verse kruiden", "Amandel"],
    facts: [
      { label: "Teelt", text: "De Peloponnesos, vooral Korinthië, Argolis en Arcadië", source: "revelou2021" },
      { label: "Polyfenolen", text: "Het laagste gemiddelde van 13 Griekse variëteiten in een studie van bijna 5.000 Griekse oliën", source: "diamantakos2021" },
    ],
    sections: [
      {
        h2: "Manaki smaakt naar bloemen, wat zeldzaam is in olijfolie",
        blocks: [
          { p: "De meeste olijfoliën worden beschreven naar hun bitterheid, peper en fruit. Manaki ruikt en smaakt naar kamille en weidekruiden, met een zachte afdronk van amandel." },
          { ul: [
            { k: "Lekker bij", t: "vis, verse kaas, lichte salades." },
          ] },
        ],
      },
      {
        h2: "Manaki bevat de minste polyfenolen van de Griekse variëteiten",
        blocks: [
          { p: "In de grootste studie van Griekse olijfoliën kwamen 261 Manaki-oliën gemiddeld uit op 260 mg/kg polyfenolen, gemeten met NMR, het laagste van 13 Griekse variëteiten ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Dat past bij de milde smaak: polyfenolen maken olijfolie bitter en peperig." },
          { p: "[Koroneiki](/nl/olijfsoorten/koroneiki) domineert de Griekse aanplant, dus olie van alleen Manaki is buiten Griekenland moeilijk te vinden." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Kalamon-olijfolie (Kalamata): polyfenolen, smaak en herkomst",
    description: "Kalamon, de Kalamata-olijf: de Griekse variëteit met de meeste oleocanthal, haar polyfenolen uit gepubliceerde studies en elke Kalamon-olie in de Polyfenolindex.",
    h1: "Kalamon, de Kalamata-olijf, met de meeste oleocanthal van alle Griekse variëteiten",
    lead: "Kalamon is de variëteit achter de donkere, amandelvormige Kalamata-olijf van de Peloponnesos in Griekenland. Ze wordt vooral voor de tafel geteeld, maar geeft ook een olie die rijker is aan oleocanthal dan die van elke andere Griekse variëteit.",
    region: "Messenië en Lakonië, Peloponnesos",
    flavour: "Vol en fruitig, met rijp fruit, tomaat en een sterke peperige afdronk",
    notes: ["Rijp fruit", "Tomaat", "Sterke peper"],
    facts: [
      { label: "Teelt", text: "Messenië, Lakonië, Arcadië, Ilia, Etolië-Akarnanië en Fthiotis", source: "ioc-kalamon" },
      { label: "Tafelolijf", text: "Ongeveer 24% van het Griekse areaal voor tafelolijven, vooral geteeld voor zwarte olijven op Griekse wijze", source: "ioc-kalamon" },
      { label: "Rijping", text: "Laat", source: "ioc-kalamon" },
      { label: "Boom", text: "Sterke groeikracht, grote vrucht, een gemiddelde olieopbrengst", source: "ioc-kalamon" },
      { label: "Ziekten, plagen en klimaat", text: "Resistent tegen zout; matig resistent tegen kou; gevoelig voor extreme hitte", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "Kalamon-olie bevat meer oleocanthal dan die van elke andere Griekse variëteit",
        blocks: [
          { p: "Oleocanthal is het polyfenol achter de peperige prikkel in de keel. Over 59 Griekse Kalamon-oliën lag het gemiddelde op 483 mg/kg, gemeten met NMR, het hoogste van 13 Griekse variëteiten ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). De hoogste afzonderlijke Griekse olie in die studie, met 4.003 mg/kg totale polyfenolen, was een Kalamon." },
          { p: "Gekweekt in één Spaanse olijfgaard naast 43 andere variëteiten maakte Kalamon opnieuw de meeste oleocanthal van alle 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Olie van alleen Kalamon is zeldzaam, omdat de meeste vruchten ingelegd worden",
        blocks: [
          { p: "Kalamon wordt vooral geteeld voor zwarte tafelolijven, verkocht als Kalamata-olijven. Kalamon-olie is de uitzondering, en daarom verkopen weinig producenten ze." },
          { ul: [
            { k: "Afwerken", t: "gegrild vlees en gegrilde vis, tomaten, bonen, brood." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Picual-olijfolie: polyfenolen, smaak en herkomst",
    description: "Picual, de olijf van Jaén en de belangrijkste variëteit van Spanje: de smaak, de polyfenolen uit gepubliceerde studies en elke Picual-olie in de Polyfenolindex met haar labcijfers.",
    h1: "Picual, de belangrijkste olijf van Spanje, intens als ze vroeg geplukt wordt",
    lead: "Picual is de belangrijkste olijfvariëteit van Spanje, geteeld op meer dan 850.000 hectare in Andalusië en in bijna elke olijfgaard in Jaén. Vroeg geplukt geeft ze een intense olie met groene vijg, tomatenblad en een bittere afdronk.",
    region: "Jaén, Andalusië",
    flavour: "Intens en licht houtig, met groene vijg, tomatenblad en een bittere, licht peperige afdronk",
    notes: ["Groene vijg", "Tomatenblad", "Hout"],
    facts: [
      { label: "Areaal", text: "Meer dan 850.000 ha in Andalusië: 97% van het olijfareaal in Jaén, ongeveer 40% in Córdoba en Granada", source: "ioc-picual" },
      { label: "Wereldwijd", text: "De meest aangeplante olijfvariëteit ter wereld, ongeveer een vijfde van alle olijfgaarden", source: "olivaterm" },
      { label: "Rijping", text: "Vroeg; de vrucht laat makkelijk los van de boom, wat geschikt is voor machinale oogst", source: "ioc-picual" },
      { label: "Boom", text: "Gemiddelde groeikracht, komt vroeg in productie, hoge en regelmatige oogsten", source: "ioc-picual" },
      { label: "Ziekten, plagen en klimaat", text: "Verdraagt kou, zout en natte bodems; zeer gevoelig voor pauwenoog en verticilliumverwelking", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "Picual staat bekend als olie om mee te koken, omdat ze meestal laat geplukt wordt",
        blocks: [
          { p: "De Picual die de meeste mensen kennen, is rijp geplukt, wanneer de vrucht de meeste olie geeft. Laat geoogste Picual is mild en bevat minder polyfenolen. Ze is goed om mee te koken." },
          { p: "Groen geplukt geeft dezelfde variëteit een intense olie. De bitterheid wordt dieper; de smaak wordt vol en licht houtig." },
        ],
      },
      {
        h2: "Picual is eerder bitter dan peperig",
        blocks: [
          { p: "De meeste polyfenolen van Picual zijn bittere stoffen die verwant zijn aan oleuropeïne. Oleocanthal, de stof achter de peperige prikkel, is laag: in één Spaanse olijfgaard met 44 variëteiten had Picual er een van de laagste gehaltes ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "ATTIMO Picual is een vroeg geoogste Picual uit Jaén",
        blocks: [
          { p: "[ATTIMO Picual](/nl/product/picual) komt van een kleine familie-olijfgaard in Jaén en wordt vroeg geplukt om de intensiteit te bewaren. De oogst 2026/27 mat 389 mg/kg totale polyfenolen volgens IOC-methode 1 ([labrapport](/nl/certificaten/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Arbequina-olijfolie: polyfenolen, smaak en herkomst",
    description: "Arbequina, de olijf van Catalonië: de milde, boterige olie, de polyfenolen uit gepubliceerde studies en waarom haagteelt haar aanplant.",
    h1: "Arbequina, de milde olijf van Catalonië, wereldwijd aangeplant in haagteelt",
    lead: "Arbequina is een olijfvariëteit uit Arbeca in Catalonië. De olie is mild en boterig, met groene banaan, appel en verse amandel. Ze heeft bijna geen bitterheid.",
    region: "Arbeca, Catalonië",
    flavour: "Mild en boterig, met groene banaan, appel en verse amandel",
    notes: ["Groene banaan", "Appel", "Verse amandel"],
    facts: [
      { label: "Areaal", text: "De belangrijkste variëteit van Catalonië; basis van de beschermde oliën van Les Garrigues en Siurana", source: "ioc-arbequina" },
      { label: "Boom", text: "Zwakke groeikracht, komt vroeg in productie, hoge en regelmatige oogsten", source: "ioc-arbequina" },
      { label: "Haagteelt", text: "De belangrijkste variëteit van superintensieve haagteelt, machinaal geoogst", source: "diez2016" },
      { label: "Olie", text: "Hoge olieopbrengst; de olie houdt minder goed dan de meeste", source: "ioc-arbequina" },
      { label: "Ziekten, plagen en klimaat", text: "Bestand tegen kou; verdraagt zout en pauwenoog; gevoelig voor de olijfvlieg en verticilliumverwelking", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "Arbequina is de olijfolie die het makkelijkst in de smaak valt",
        blocks: [
          { p: "Arbequina is zacht en licht zoet, met bijna geen bitterheid. Haar peper is een vage kriebel. Mensen die denken dat ze niet van olijfolie houden, vinden Arbequina vaak lekker." },
          { p: "Daar staan minder polyfenolen tegenover. In een studie in Extremadura in 2023/24 daalde Arbequina-olie van 323 mg/kg uit groene olijven naar 150 mg/kg uit rijpe, in elk stadium onder Picual uit hetzelfde gebied ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "Door haar kleine bomen werd Arbequina de variëteit van moderne haagteelt",
        blocks: [
          { p: "Arbequina-bomen groeien traag en blijven compact, zodat ze dicht op elkaar geplant kunnen worden in rijen die een machine oogst. Ze is de belangrijkste variëteit van deze superintensieve olijfgaarden ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Lekker bij", t: "bakken, licht sauteren, mayonaise, gerechten waarin de olie op de achtergrond moet blijven." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Hojiblanca-olijfolie: polyfenolen, smaak en herkomst",
    description: "Hojiblanca, de olijf van Córdoba en Málaga: de evenwichtige olie, de polyfenolen uit gepubliceerde studies en het gebruik als tafelolijf.",
    h1: "Hojiblanca, de allround olijf van Andalusië",
    lead: "Hojiblanca is een olijfvariëteit uit de provincies Córdoba en Málaga in Andalusië. Naar aangeplant areaal is ze de derde variëteit van Spanje. De olie is evenwichtig, met verse kruiden, groene amandel en een licht zoete afdronk.",
    region: "Córdoba en Málaga, Andalusië",
    flavour: "Evenwichtig, met verse kruiden, groene amandel en een licht zoete afdronk",
    notes: ["Verse kruiden", "Groene amandel", "Zoetheid"],
    facts: [
      { label: "Areaal", text: "Meer dan 265.000 ha: Córdoba 43%, Málaga 30%, Sevilla 17%, Granada 10%", source: "ioc-hojiblanca" },
      { label: "Naam", text: "Hoja blanca, wit blad, naar de bleke onderkant van haar bladeren", source: "olivaterm" },
      { label: "Rijping", text: "Laat; de vrucht zit stevig vast aan de boom, wat machinaal oogsten moeilijk maakt", source: "ioc-hojiblanca" },
      { label: "Tafelolijf", text: "Geteeld voor olie en als zwarte tafelolijf", source: "ioc-hojiblanca" },
      { label: "Ziekten, plagen en klimaat", text: "Bestand tegen droogte, kalkrijke bodems en winterkou; gevoelig voor pauwenoog, olijfknobbel en verticilliumverwelking", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "Hojiblanca doet de meeste keukentaken goed",
        blocks: [
          { p: "Hojiblanca-olie is kruidig en licht fruitig, met een vleugje zoetheid en een zachte peperige afdronk. Ze zit tussen de milde Arbequina en de intense Picual in." },
          { ul: [
            { k: "Rauw", t: "salades, tomaten, brood." },
            { k: "Gekookt", t: "groenten, vis, vlees, bakken." },
          ] },
        ],
      },
      {
        h2: "Hojiblanca bevat meer polyfenolen dan Arbequina",
        blocks: [
          { p: "In oliën van dezelfde molens bij Estepa, over twee oogsten, mat Hojiblanca 367–405 mg/kg polyfenolen, tegenover 222–231 mg/kg voor Arbequina ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Chétoui-olijfolie: polyfenolen, smaak en herkomst",
    description: "Chétoui, de olijf van het noorden van Tunesië: de intense, bittere olie en de polyfenolen uit gepubliceerde studies.",
    h1: "Chétoui, de bittere olijf van het noorden van Tunesië",
    lead: "Chétoui is een olijfvariëteit uit Manouba in het noorden van Tunesië en, na Chemlali, de tweede olievariëteit van het land. De olie is bitter, peperig en kruidig, met groene kruiden en wilde rucola.",
    region: "Noord-Tunesië",
    flavour: "Bitter, peperig en kruidig, met verse groene kruiden en wilde rucola",
    notes: ["Groene kruiden", "Wilde rucola", "Peper"],
    facts: [
      { label: "Oorsprong", text: "Manouba, ten noorden van Tunis", source: "ioc-chetoui" },
      { label: "Areaal", text: "Ongeveer 12% van het olijfareaal van Tunesië en 30% van de olijfbomen; de tweede olievariëteit van Tunesië", source: "ioc-chetoui" },
      { label: "Rijping", text: "Middelvroeg", source: "ioc-chetoui" },
      { label: "Klimaat", text: "Geschikt voor de koude winters van het noorden; draagt slecht in het hete midden en zuiden", source: "ioc-chetoui" },
      { label: "Ziekten en plagen", text: "Extreem gevoelig voor verticilliumverwelking", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "Chétoui geeft een van de bitterste oliën van de Middellandse Zee",
        blocks: [
          { p: "Bitterheid in olijfolie komt vooral van stoffen die verwant zijn aan oleuropeïne. Gekweekt in één Spaanse olijfgaard naast 43 andere variëteiten maakte Chétoui er de meeste van, van alle 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "In een Tunesische studie van lokale en geïmporteerde variëteiten bevatte Chétoui uit Zaghouan de meeste polyfenolen, 446 mg/kg, vóór Koroneiki met 403 mg/kg. Chétoui uit Béja bevatte 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "Afwerken", t: "gegrild vlees, couscous, kikkererwten, bittere groenten." },
          ] },
        ],
      },
      {
        h2: "De meeste Tunesische olie wordt in bulk verkocht, zonder variëteit",
        blocks: [
          { p: "Tunesië is een van de grootste olijfolieproducenten ter wereld. Veel van de olie verlaat het land in bulk, om elders gemengd en gebotteld te worden. De variëteit komt zelden op het etiket, dus olie van alleen Chétoui is ongewoon in Europese winkels." },
        ],
      },
    ],
  },

  galega: {
    title: "Galega-olijfolie: smaak en herkomst",
    description: "Galega, de traditionele olijf van Portugal: de milde, zoete olie, waar de variëteit groeit en waarom ze zeldzamer wordt.",
    h1: "Galega, de traditionele olijf van Portugal",
    lead: "Galega is de traditionele olijfvariëteit van Portugal, met ongeveer 60% van de olijfbomen van het land. Vijf van de zes beschermde oliën van Portugal noemen haar bij hun variëteiten. De olie is mild en zoet, met rijpe appel en verse amandel.",
    region: "Midden en zuiden",
    flavour: "Mild en fruitig, met rijpe appel, verse amandel en een zachte zoetheid",
    notes: ["Rijpe appel", "Verse amandel", "Zoetheid"],
    facts: [
      { label: "Aandeel", text: "Ongeveer 60% van de olijfbomen van Portugal; verbonden aan 5 van de 6 beschermde oliën van het land", source: "sales2020" },
      { label: "Rijping", text: "Vroeg, een van de vroegste Portugese variëteiten", source: "sales2020" },
      { label: "Olieopbrengst", text: "Laag, onder 18% van het vruchtgewicht", source: "sales2020" },
      { label: "Ziekten, plagen en klimaat", text: "Bestand tegen droogte; zeer gevoelig voor antracnose, olijfknobbel en de olijfvlieg", source: "sales2020" },
      { label: "Tafelolijf", text: "Geteeld voor olie en voor tafelolijven", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "Galega geeft een zachte, zoete olie",
        blocks: [
          { p: "Galega-olie is zacht en fruitig, met een milde bitterheid en een ingetogen peper. Ze hoort bij de Portugese keuken: gegrilde vis, bakkeljauw, aardappelen, groenten." },
          { p: "Extra vierge Galega-oliën uit Beira Baixa, geplukt vóór volle rijpheid, bevatten 352 tot 681 mg/kg polyfenolen ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). In oliën uit Castelo Branco waren de fenolen het hoogst bij vroeg geplukte olijven en daalden ze naarmate de vrucht rijpte ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "Nieuwe Portugese olijfgaarden planten andere variëteiten, dus Galega wordt zeldzamer",
        blocks: [
          { p: "Galega-bomen in traditionele, niet-geïrrigeerde olijfgaarden geven 3 tot 5 ton olijven per hectare. Intensieve olijfgaarden met geïmporteerde variëteiten zoals [Arbequina](/nl/olijfsoorten/arbequina) geven er 8 tot 13, dus de meeste nieuwe aanplant gebruikt die ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },

  bjelica: {
    title: "Istarska Bjelica-olijfolie: polyfenolen, smaak en herkomst",
    description: "Istarska Bjelica, de koudebestendige olijf van Istrië: de bittere, peperige olie, de polyfenolen en de beschermde olie die haar voorschrijft.",
    h1: "Istarska Bjelica, de koudebestendige olijf van Istrië",
    lead: "Istarska Bjelica is de belangrijkste olijfvariëteit van Istrië, het schiereiland dat Kroatië en Slovenië delen. Ze groeit dicht bij de noordgrens van het olijfgebied en verdraagt kou beter dan de meeste variëteiten. De olie ruikt naar verse olijven en gemaaid gras, met een bittere smaak en een peperige afdronk.",
    region: "Istrië",
    flavour: "Verse groene olijf en gemaaid gras, met een bittere smaak en een peperige afdronk",
    notes: ["Gemaaid gras", "Groene tomaat", "Artisjok"],
    facts: [
      { label: "Oorsprong", text: "Istrië; volgens de overlevering uit Dolina, bij Triëst", source: "ioc-bjelica" },
      { label: "Aandeel", text: "Ongeveer 70% van de olijfaanplant van Slovenië", source: "govsi" },
      { label: "Rijping", text: "Laat; nu geplukt vanaf half oktober", source: "ioc-bjelica" },
      { label: "Klimaat", text: "Verdraagt kou goed", source: "ioc-bjelica" },
      { label: "Ziekten en plagen", text: "Zeer gevoelig voor de olijfvlieg", source: "ioc-bjelica" },
    ],
    sections: [
      {
        h2: "Olie uit Sloveens Istrië moet minstens 30% Istarska Bjelica bevatten",
        blocks: [
          { p: "De beschermde olie van Sloveens Istrië moet minstens 30% Istrska belica bevatten, zoals de variëteit in Slovenië heet. De regels geven de reden: haar oliën bevatten veel meer polyfenolen dan de andere lokale variëteiten ([Slovenian Istria PDO, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))." },
          { p: "Op dezelfde oktoberdag in Istrië geplukt bevatte haar olie 642 mg/kg polyfenolen. [Leccino](/nl/olijfsoorten/leccino) van dezelfde oogst bevatte 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))." },
          { ul: [
            { k: "Afwerken", t: "gegrilde vis, bonen, bittere groenten, rauwe groenten." },
          ] },
        ],
      },
      {
        h2: "Istarska Bjelica verspreidde zich over Istrië na de vorst van 1956",
        blocks: [
          { p: "Na de strenge vorst van 1956 verspreidde Istarska Bjelica zich snel over Istrië, omdat ze lage temperaturen goed verdraagt ([IOC-catalogus](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Door de klimaatverandering is de oogst sindsdien verschoven van half november naar half oktober." },
        ],
      },
    ],
  },

  oblica: {
    title: "Oblica-olijfolie: polyfenolen, smaak en herkomst",
    description: "Oblica, de belangrijkste olijf van Kroatië: de fruitige olie met tonen van banaan en tomaat, de polyfenolen en de eilanden Brač en Šolta.",
    h1: "Oblica, de belangrijkste olijf van Kroatië",
    lead: "Oblica is de meest aangeplante olijfvariëteit van Kroatië, geteeld in 60 tot 75% van de olijfgaarden van het land. Ze komt uit Midden-Dalmatië en de eilanden daar. De olie is fruitig, met banaan, tomaat en groene appel. De bitterheid is evenwichtig.",
    region: "Midden-Dalmatië",
    flavour: "Fruitig, met banaan, tomaat en groene appel; evenwichtige bitterheid en peper",
    notes: ["Banaan", "Tomaat", "Groene appel"],
    facts: [
      { label: "Aandeel", text: "60–75% van de olijfgaarden van Kroatië", source: "ioc-oblica" },
      { label: "Rijping", text: "Vroeg; geplukt vanaf eind september", source: "pdo-brac" },
      { label: "Vrucht", text: "Ongeveer 5 g, gebruikt voor olie en tafelolijven", source: "zanetic2021" },
      { label: "Bestuiving", text: "Kan zichzelf niet bestuiven", source: "vuletin2021" },
      { label: "Klimaat", text: "Verdraagt droogte; gevoelig voor kou in de lente", source: "ioc-oblica" },
    ],
    sections: [
      {
        h2: "Oblica-olie ruikt naar banaan, tomaat en groene appel",
        blocks: [
          { p: "In een vergelijking van vier Dalmatische oliën van één variëteit rook alleen Oblica naar banaan, naast tomaat en appel. Ze was ook de minst wrange ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))." },
          { p: "Haar polyfenolen hangen af van waar en wanneer de olijven geplukt worden. Over drie oogsten in Dalmatië liepen de oliën van 185 tot 760 mg/kg. Olijfgaarden in het binnenland gaven ongeveer twee keer zoveel als olijfgaarden aan de kust, waar het cijfer halveerde naarmate de vrucht rijpte ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))." },
        ],
      },
      {
        h2: "Telers op Šolta enten een tweede variëteit op Oblica-bomen",
        blocks: [
          { p: "Oblica kan geen vrucht zetten met haar eigen stuifmeel: in een Dalmatische olijfgaard kwam geen enkele van haar zaden uit zelfbestuiving ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))." },
          { p: "Op het eiland Šolta enten telers een tak van Levantinka op Oblica-bomen. De geënte tak verbetert de vruchtbaarheid en de opbrengst van de boom ([Šolta PDO, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))." },
        ],
      },
    ],
  },

  memecik: {
    title: "Memecik-olijfolie: polyfenolen, smaak en herkomst",
    description: "Memecik, de olijf van de Egeïsche kust van Turkije: de intense olie, waarom de polyfenolen afhangen van de oogstdatum, en de tafelolijven.",
    h1: "Memecik, de olijf van de Egeïsche kust van Turkije",
    lead: "Memecik is de belangrijkste olijfvariëteit van de zuidelijke Egeïsche kust van Turkije, rond Aydın, İzmir en Muğla. Ze maakt ongeveer 19% van de olijfbomen van het land uit. Vroeg geoogst geeft ze een intense olie: groene amandel, groene appel en gemaaid gras, met een sterke bitterheid en peper.",
    region: "Aydın en Muğla",
    flavour: "Groene amandel, groene appel en gemaaid gras, met een uitgesproken bitterheid en peper",
    notes: ["Groene amandel", "Groene appel", "Gemaaid gras"],
    facts: [
      { label: "Oorsprong", text: "Provincie Muğla", source: "ioc-memecik" },
      { label: "Aandeel", text: "Ongeveer 19% van de olijfbomen van Turkije", source: "ioc-memecik" },
      { label: "Rijping", text: "De vrucht rijpt van half november tot half december", source: "ioc-memecik" },
      { label: "Klimaat", text: "Zeer droogtetolerant; geschikt voor niet-geïrrigeerde olijfgaarden", source: "ioc-memecik" },
      { label: "Tafelolijf", text: "Beschermd als Aydın Memecik-olijven, groen, roze en zwart verkocht", source: "pdo-aydin-table" },
    ],
    sections: [
      {
        h2: "De polyfenolen van Memecik dalen met meer dan 90% tussen oktober en januari",
        blocks: [
          { p: "In een olijfgaard bij İzmir bevatte olie van groene Memecik-olijven, half oktober geplukt, 615 mg/kg polyfenolen. Olie van dezelfde bomen in januari, van volledig rijpe vruchten, bevatte 53 mg/kg. De bitterheid daalde mee ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))." },
          { p: "De beschermde oliën van Milas en Aydın worden gemaakt van alleen Memecik, of van minstens 95% Memecik ([Milas PDO, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))." },
        ],
      },
      {
        h2: "Memecik is genoemd naar de kleine punt op de vrucht",
        blocks: [
          { p: "Memecik dankt haar naam aan de kleine, tepelvormige punt aan het uiteinde van de vrucht, het kenmerk dat haar onderscheidt van andere variëteiten ([Aydın Memecik table olive PDO, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))." },
          { p: "Andere namen zijn onder meer Aşı Yeli, Tekir en Yağlık. Yağlık betekent olierijk en wordt ook gebruikt voor andere Turkse variëteiten." },
        ],
      },
    ],
  },

  cornicabra: {
    title: "Cornicabra-olijfolie: polyfenolen, smaak en herkomst",
    description: "Cornicabra, de olijf van Midden-Spanje: de bittere olie met amandelgeur en een van de hoogste polyfenolgehaltes van alle variëteiten.",
    h1: "Cornicabra, de olijf van Midden-Spanje",
    lead: "Cornicabra is de belangrijkste olijfvariëteit van Castilië-La Mancha, rond Toledo en Ciudad Real. Ze is de op drie na meest aangeplante variëteit van Spanje, op 225.799 ha. De olie is fruitig, met amandel en groene kruiden. Ze eindigt op een bittere toon.",
    region: "Toledo en Ciudad Real",
    flavour: "Medium tot intens fruitig, met amandel, groene kruiden en een bittere afdronk",
    notes: ["Amandel", "Groene kruiden", "Bittere afdronk"],
    facts: [
      { label: "Oorsprong", text: "Mora, in de provincie Toledo", source: "pdo-montes-de-toledo" },
      { label: "Areaal", text: "225.799 ha, 8% van de olijfgaarden van Spanje (2024)", source: "esyrce2024" },
      { label: "Rijping", text: "Laat", source: "ioc-cornicabra" },
      { label: "Klimaat", text: "Verdraagt droogte, vorst en arme bodems", source: "ioc-cornicabra" },
      { label: "Ziekten en plagen", text: "Extreem gevoelig voor verticilliumverwelking", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Cornicabra maakte de op één na meeste polyfenolen van 44 variëteiten die naast elkaar groeiden",
        blocks: [
          { p: "In een olijfgaard in Córdoba waar 44 variëteiten onder dezelfde omstandigheden groeiden, bevatte Cornicabra-olie over drie oogsten het op één na hoogste gehalte aan polyfenolen ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "In een Marokkaanse olijfgaard met 13 variëteiten bevatte ze in beide seizoenen de meeste van de polyfenolen achter bitterheid en peper ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
          { ul: [
            { k: "Afwerken", t: "geroosterd lam, wild, peulvruchten, tomatensalades." },
          ] },
        ],
      },
      {
        h2: "Olie uit Montes de Toledo is alleen Cornicabra",
        blocks: [
          { p: "De beschermde olie van Montes de Toledo mag alleen van Cornicabra gemaakt worden. In 1977 besloeg de variëteit 99,6% van de olijfgaarden van de provincie Toledo ([Montes de Toledo PDO](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))." },
          { p: "De naam betekent geitenhoorn, naar de gebogen, hoornvormige vrucht." },
        ],
      },
    ],
  },

  arbosana: {
    title: "Arbosana-olijfolie: polyfenolen, smaak en herkomst",
    description: "Arbosana, de Catalaanse olijf van de haagteelt: de polyfenolen, waarom ze naast Arbequina geplant wordt, en haar ouders.",
    h1: "Arbosana, de haagteeltolijf uit Catalonië",
    lead: "Arbosana is een olijfvariëteit uit de Penedès in Catalonië. Het is een kleine boom die vroeg en elk jaar draagt. Telers planten haar in haagteelt, dicht geplante rijen die machinaal geplukt worden, in Spanje, Californië en daarbuiten.",
    region: "Penedès, Catalonië",
    flavour: "",
    notes: [],
    facts: [
      { label: "Oorsprong", text: "Penedès, Catalonië", source: "ioc-arbosana" },
      { label: "Areaal", text: "16.681 ha in Spanje (2024)", source: "esyrce2024" },
      { label: "Rijping", text: "Laat", source: "ioc-arbosana" },
      { label: "Boom", text: "Klein en dicht; draagt zeer vroeg, veel en elk jaar", source: "ioc-arbosana" },
      { label: "Ziekten en plagen", text: "Zeer resistent tegen pauwenoog", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Arbosana wordt samen met Arbequina in haagteelt geplant",
        blocks: [
          { p: "Arbequina en Arbosana zijn de twee traditionele variëteiten die het meest in haagteelt geplant worden ([IOC-catalogus](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). De twee horen bij tegenovergestelde bestuivingsgroepen, dus ze bestuiven elkaar ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))." },
          { p: "[Arbequina](/nl/olijfsoorten/arbequina) is ook de moeder van Arbosana. De vader is waarschijnlijk Vaneta, een lokale variëteit uit hetzelfde gebied ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Arbosana-olie bevat de meeste polyfenolen als ze vroeg geplukt wordt",
        blocks: [
          { p: "In een Californische haagteeltgaard bevatte Arbosana-olie tot 420 mg/kg polyfenolen bij de vroegste oogsten en ongeveer 110 mg/kg begin december ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))." },
          { p: "In de olijfgaard in Córdoba met 44 variëteiten, allemaal bij dezelfde rijpheid geplukt, eindigde ze op de 41e plaats ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
    ],
  },

  "picholine-marocaine": {
    title: "Picholine marocaine-olijfolie: polyfenolen, smaak en herkomst",
    description: "Picholine marocaine, de olijf van de meeste Marokkaanse olijfgaarden: de olie, de tafelolijven en het verschil met de Franse Picholine.",
    h1: "Picholine marocaine, de olijf van Marokko",
    lead: "Picholine marocaine is de belangrijkste olijfvariëteit van Marokko en staat op de meeste olijfbomen van het land. Ze groeit van de bergen tot het droge zuiden en geeft zowel olie als tafelolijven. De olie is medium fruitig en evenwichtig, met tomaat en kardoen.",
    region: "Heel Marokko",
    flavour: "Medium fruitig en evenwichtig, met tomaat en kardoen en een zachte textuur",
    notes: ["Tomaat", "Kardoen", "Zachte textuur"],
    facts: [
      { label: "Aandeel", text: "Ongeveer 80% van de olijfgaarden van Marokko volgens de IOC-catalogus; meer dan 96% van de bomen volgens het IOC-overzicht van 2012", source: "ioc-picholine-marocaine" },
      { label: "Klimaat", text: "Verdraagt droogte en hitte", source: "ioc-drought" },
      { label: "Tafelolijf", text: "Groen, halfrijp en zwart gebruikt", source: "ioc-picholine-marocaine" },
      { label: "Bestuiving", text: "Geeft veel stuifmeel; een goede bestuiver", source: "ioc-picholine-marocaine" },
      { label: "Ziekten en plagen", text: "Zeer gevoelig voor pauwenoog", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Picholine marocaine en de Franse Picholine zijn verschillende variëteiten",
        blocks: [
          { p: "Picholine marocaine deelt haar naam met [Picholine](/nl/olijfsoorten/picholine) uit de Languedoc, in Frankrijk. Het DNA onderscheidt de twee; ze horen ook bij tegenovergestelde bestuivingsgroepen ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Een DNA-studie uit 2026 noemt als ouders twee Andalusische variëteiten, Gordal Sevillana en Lechín de Granada. [Cornicabra](/nl/olijfsoorten/cornicabra) heeft dezelfde twee ouders ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Olie uit Ouezzane is alleen Picholine marocaine",
        blocks: [
          { p: "De beschermde olie van Ouezzane, in het noorden van Marokko, mag alleen van Picholine marocaine gemaakt worden. Ze moet minstens 200 mg/kg polyfenolen bevatten ([Ouezzane IG, 2013](https://www.wipo.int/wipolex/fr/text/580719))." },
          { p: "De olie blijft vloeibaar tot −12 °C ([IOC-catalogus](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))." },
        ],
      },
    ],
  },

  cobrancosa: {
    title: "Cobrançosa-olijfolie: polyfenolen, smaak en herkomst",
    description: "Cobrançosa, de olijf van Trás-os-Montes: de groene, peperige olie en de polyfenolen, bij de hoogste van de Portugese variëteiten.",
    h1: "Cobrançosa, de olijf van het noorden van Portugal",
    lead: "Cobrançosa is een olijfvariëteit uit Trás-os-Montes in het noordoosten van Portugal en wordt nu in het hele land geteeld. De olie is groen en fruitig, met tomaat, kool en groene appel. De bitterheid is medium en de peper duidelijk.",
    region: "Trás-os-Montes",
    flavour: "Groen fruit met tomaat, kool en groene appel; medium bitterheid en peper",
    notes: ["Tomaat", "Kool", "Groene appel"],
    facts: [
      { label: "Oorsprong", text: "Trás-os-Montes, noordoosten van Portugal", source: "oliveira2025" },
      { label: "Rijping", text: "Middelvroeg; ongeveer twee weken na Galega", source: "ferro2020" },
      { label: "Olieopbrengst", text: "18–22% van het vruchtgewicht", source: "oliveira2025" },
      { label: "Klimaat", text: "Verdraagt hitte en kou; gevoelig voor droogte en zout", source: "ioc-portugal2012" },
      { label: "Boom", text: "Draagt veel en bestuift zichzelf", source: "ioc-portugal2012" },
    ],
    sections: [
      {
        h2: "Cobrançosa had de meeste polyfenolen van 7 Portugese variëteiten",
        blocks: [
          { p: "In oliën die in het lab geperst werden uit vruchten uit Trás-os-Montes en Beira Interior, bevatte Cobrançosa ongeveer 700 mg/kg polyfenolen, het meest van 7 geteste Portugese variëteiten. Ze had ook het sterkste groene fruit ([Oliveira, masterscriptie](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))." },
          { ul: [
            { k: "Afwerken", t: "gegrilde vis, bakkeljauw, tomatensalades, groenten." },
          ] },
        ],
      },
      {
        h2: "Cobrançosa wordt in de beschermde oliën van Portugal met Galega gemengd",
        blocks: [
          { p: "Olie uit Ribatejo moet minstens 55% [Galega](/nl/olijfsoorten/galega) bevatten, met hoogstens 45% Cobrançosa ([Ribatejo PDO](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))." },
          { p: "Op een boerderij in de Alentejo werd Cobrançosa twee weken na Galega geplukt, met vruchten die bijna twee keer zo groot waren ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))." },
        ],
      },
    ],
  },

  chemlali: {
    title: "Chemlali-olijfolie: polyfenolen, smaak en herkomst",
    description: "Chemlali, de olijf van Sfax en het grootste deel van Tunesië: de milde olie, de piepkleine vrucht en het olijfwoud van Sfax.",
    h1: "Chemlali, de olijf van Sfax",
    lead: "Chemlali is de belangrijkste olijfvariëteit van Tunesië, op 56% van het olijfareaal. Ze komt uit Sfax. Ze groeit in het midden en zuiden van Tunesië, waar ze droogte, hitte en zout verdraagt. De vrucht weegt ongeveer 1 g. De olie is fruitig en mild, met groene amandel.",
    region: "Sfax, Midden-Tunesië",
    flavour: "Fruitig en mild, met groene amandel en soms tomaat",
    notes: ["Groene amandel", "Tomaat"],
    facts: [
      { label: "Aandeel", text: "56% van het olijfareaal van Tunesië en 69% van de olijfbomen", source: "ioc-chemlali" },
      { label: "Rijping", text: "Vroeg; geplukt vanaf oktober", source: "ioc-chemlali" },
      { label: "Vrucht", text: "Ongeveer 1 g, een van de kleinste van alle variëteiten", source: "zarrouk2009" },
      { label: "Klimaat", text: "Verdraagt droogte, hitte en zout", source: "ioc-chemlali" },
      { label: "Ziekten en plagen", text: "Extreem gevoelig voor verticilliumverwelking", source: "ioc-chemlali" },
    ],
    sections: [
      {
        h2: "Chemlali groeit in het olijfwoud van Sfax, 17 bomen per hectare",
        blocks: [
          { p: "Rond Sfax groeien Chemlali-bomen zonder irrigatie op 24 m van elkaar, ongeveer 17 bomen per hectare. Deze aanplant staat bekend als het olijfwoud van Sfax ([IOC-catalogus](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))." },
          { p: "De variëteit is ouder van andere variëteiten: een DNA-studie uit 2026 noemt haar als ouder van de Israëlische Barnea en van zes Egyptische variëteiten ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Chemlali-olie van een oogst in oktober bevatte 730 tot 890 mg/kg polyfenolen",
        blocks: [
          { p: "In een olijfgaard in Midden-Tunesië, geplukt in oktober, bevatte Chemlali-olie 730 tot 890 mg/kg polyfenolen ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))." },
          { p: "De beschermde olie van Monastir, aan de oostkust van Tunesië, moet minstens 98% Chemlali bevatten ([Monastir IP, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))." },
        ],
      },
    ],
  },

  tsounati: {
    title: "Tsounati-olijfolie: polyfenolen, smaak en herkomst",
    description: "Tsounati, de bergolijf van West-Kreta: de late oogst, de koudebestendigheid en de olie.",
    h1: "Tsounati, de bergolijf van Kreta",
    lead: "Tsounati is een olijfvariëteit van West-Kreta en de zuidelijke Peloponnesos, ook bekend als Mastoidis en, in Lakonië, Athinolia. Ze verdraagt kou, dus op Kreta groeit ze hoger dan Koroneiki. De olijven worden laat geplukt, vanaf eind december.",
    region: "West-Kreta",
    flavour: "Fruitig, met een fruitig olijfaroma en milde bitterheid en peper",
    notes: [],
    facts: [
      { label: "Aandeel", text: "15–20% van de olijfgaarden van Griekenland, volgens een schatting van het IOC", source: "ioc-tsounati" },
      { label: "Rijping", text: "Laat; geplukt vanaf eind december, in de bergen tot april", source: "pdo-selino" },
      { label: "Klimaat", text: "Verdraagt kou; gevoelig voor hitte", source: "ioc-tsounati" },
      { label: "Tafelolijf", text: "Groen gebruikt en als gezouten zwarte olijven", source: "ioc-tsounati" },
      { label: "Ziekten en plagen", text: "Extreem gevoelig voor verticilliumverwelking", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Tsounati groeit op Kreta boven 500 m, waar Koroneiki ophoudt",
        blocks: [
          { p: "In Selino, in West-Kreta, wordt [Koroneiki](/nl/olijfsoorten/koroneiki) geteeld tot ongeveer 500 m. Hoger planten telers Tsounati, omdat ze de kou verdraagt ([Selino PDO, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))." },
          { p: "De oogst begint eind december, ligt stil in de koudste weken en eindigt in april. De beschermde olie van Selino bevat minstens 60% Tsounati en hoogstens 40% Koroneiki." },
        ],
      },
      {
        h2: "Griekse oliën die als Athinolia verkocht worden, bevatten gemiddeld meer polyfenolen dan Koroneiki",
        blocks: [
          { p: "Gemeten met NMR, een methode die specifieke polyfenolen telt, kwamen Griekse oliën die als Athinolia verkocht worden gemiddeld uit op 585 mg/kg. Koroneiki-oliën kwamen gemiddeld uit op 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))." },
          { p: "De IOC-fiche voor Tsounati vermeldt dat Kreta veel olijfbomen heeft die duizenden jaren oud zijn en nog vrucht dragen ([IOC-catalogus](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))." },
        ],
      },
    ],
  },

  taggiasca: {
    title: "Taggiasca-olijfolie: polyfenolen, smaak en herkomst",
    description: "Taggiasca, de olijf van Ligurië: de milde olie met amandel, de polyfenolen uit gepubliceerde studies en het DNA dat ze deelt met Frantoio.",
    h1: "Taggiasca, de olijf van Ligurië",
    lead: "Taggiasca is de belangrijkste olijfvariëteit van West-Ligurië, de kust tussen Savona en de Franse grens. Ze geeft zowel olie als tafelolijven. De olie smaakt naar verse amandel, met wat gras en artisjok. De bitterheid en de peper zijn licht.",
    region: "West-Ligurië",
    flavour: "Verse amandel, met wat gras en artisjok; lichte bitterheid en peper",
    notes: ["Verse amandel", "Gras", "Artisjok"],
    facts: [
      { label: "Aandeel", text: "Ongeveer 90% van de olijfbomen in de provincie Imperia", source: "rellini2022" },
      { label: "Rijping", text: "Laat en traag; geplukt van november tot februari", source: "italia-taggiasca" },
      { label: "Boom", text: "Hoge, regelmatige oogsten; bestuift zichzelf gedeeltelijk", source: "oleadb-taggiasca" },
      { label: "Klimaat", text: "Gevoelig voor vorst", source: "pgi-taggiasche" },
      { label: "Ziekten en plagen", text: "Gevoelig voor de olijfvlieg, pauwenoog en olijfknobbel", source: "liguria2006" },
    ],
    sections: [
      {
        h2: "Bijna alle Riviera Ligure-olie komt van Taggiasca",
        blocks: [
          { p: "Riviera Ligure is de beschermde olie van Ligurië. In een gemiddeld jaar wordt ze bijna volledig van Taggiasca geperst ([Riviera Ligure PDO, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). De telers plukken er van oudsher tot laat in het seizoen, wat de olie milder maakt." },
          { ul: [{ k: "Rauw", t: "pesto, salades, gestoomde vis." }, { k: "Koken en bakken", t: "groenten, marinades, cake." }] },
        ],
      },
      {
        h2: "Taggiasca en Frantoio hebben hetzelfde DNA",
        blocks: [
          { p: "2 DNA-studies van Italiaanse olijven konden Taggiasca niet onderscheiden van [Frantoio](/nl/olijfsoorten/frantoio), de belangrijkste olie-olijf van Toscane ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283); [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). In Ligurië is de olijf genoemd naar het stadje Taggia, waar benedictijner monniken in de 10e eeuw de eerste bomen plantten ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
      {
        h2: "Tafelolijven van Taggiasca hebben sinds 2025 een eigen beschermde naam",
        blocks: [
          { p: "Olive taggiasche liguri zijn Taggiasca-olijven die in Ligurië groeien en minstens 45 dagen in pekel rijpen. Ze smaken zoet met een lichte bitterheid, en het vruchtvlees komt makkelijk los van de pit ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
    ],
  },
  carolea: {
    title: "Carolea-olijfolie: polyfenolen, smaak en herkomst",
    description: "Carolea, de belangrijkste olijf van Calabrië: de grasachtige olie, de tafelolijven en de olie van Lametia die bijna volledig van haar gemaakt wordt.",
    h1: "Carolea, de olijf van Calabrië",
    lead: "Carolea is de belangrijkste olijfvariëteit van Calabrië, op meer dan 50.000 ha, vooral rond Catanzaro. Ze geeft zowel olie als tafelolijven. De olie is medium fruitig en grasachtig, met artisjok en verse amandel. De bitterheid en de peper zijn zacht.",
    region: "Vlakte van Lamezia, Calabrië",
    flavour: "Grasachtig, met artisjok en verse amandel; zachte bitterheid en peper",
    notes: ["Gras", "Artisjok", "Verse amandel"],
    facts: [
      { label: "Areaal", text: "Meer dan 50.000 ha", source: "ioc-carolea" },
      { label: "Rijping", text: "Laat; geplukt in november en december", source: "pdo-lametia" },
      { label: "Olieopbrengst", text: "18–22% van het vruchtgewicht", source: "ioc-carolea" },
      { label: "Klimaat", text: "Verdraagt kou en droogte", source: "ioc-carolea" },
      { label: "Ziekten en plagen", text: "Gevoelig voor de olijfvlieg", source: "ioc-carolea" },
    ],
    sections: [
      {
        h2: "Olie uit Lametia moet minstens 90% Carolea bevatten",
        blocks: [
          { p: "De beschermde olie van Lametia, uit de vlakte rond Lamezia Terme, moet minstens 90% Carolea bevatten. De rest komt van bomen die tussen de Carolea geplant zijn om haar te bestuiven ([Lametia PDO, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))." },
          { p: "Volgens dezelfde regels ontstond de variëteit bij Nicastro, nu een deel van Lamezia Terme. Daar komt een van haar andere namen vandaan, Nicastrese." },
        ],
      },
      {
        h2: "De polyfenolen van Carolea zijn het hoogst vroeg in het seizoen",
        blocks: [
          { p: "Calabrische Carolea-olie van een oogst in november bevatte 716 mg/kg polyfenolen. De oogst van december gaf 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))." },
          { p: "Commerciële Carolea-oliën in de Italiaanse databank van oliën van één variëteit liepen van 218 tot 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))." },
        ],
      },
    ],
  },

  maurino: {
    title: "Maurino-olijfolie: polyfenolen, smaak en herkomst",
    description: "Maurino, de Toscaanse bestuiver: waarom ze tussen Frantoio, Leccino en Moraiolo geplant wordt, haar olie en haar polyfenolen.",
    h1: "Maurino, de bestuiver van Toscane",
    lead: "Maurino is een olijfvariëteit uit Toscane, een van de vijf meest aangeplante van de regio. Telers planten haar tussen Frantoio, Leccino en Moraiolo, omdat ze alle drie bestuift. De olie is groen en fruitig, met verse amandel, gras en artisjok. De bitterheid en de peper zijn medium.",
    region: "Toscane",
    flavour: "Groen fruit met verse amandel, gras en artisjok; medium bitterheid en peper",
    notes: ["Verse amandel", "Gras", "Artisjok"],
    facts: [
      { label: "Rijping", text: "Vroeg", source: "ioc-maurino" },
      { label: "Olieopbrengst", text: "Laag, 13–16% van het vruchtgewicht", source: "ioc-maurino" },
      { label: "Boom", text: "Zwakke groeikracht; draagt vroeg, veel en elk jaar", source: "ioc-maurino" },
      { label: "Bestuiving", text: "Heeft andere variëteiten nodig; bestuift Frantoio, Leccino en Moraiolo", source: "saumitou2017" },
      { label: "Ziekten en plagen", text: "Bestand tegen pauwenoog en olijfknobbel", source: "ioc-maurino" },
    ],
    sections: [
      {
        h2: "Maurino bestuift Frantoio, Leccino en Moraiolo",
        blocks: [
          { p: "Olijfvariëteiten vallen in twee bestuivingsgroepen: een bloem zet alleen vrucht met stuifmeel uit de andere groep. [Frantoio](/nl/olijfsoorten/frantoio), [Leccino](/nl/olijfsoorten/leccino) en [Moraiolo](/nl/olijfsoorten/moraiolo) horen alle drie bij de eerste groep. Maurino hoort bij de tweede, dus ze kan alle drie bestuiven ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Het IOC noemt haar als eerste bestuiver van Moraiolo en van Leccino ([IOC, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))." },
        ],
      },
      {
        h2: "Maurino is een van de weinige oude Italiaanse variëteiten die geschikt zijn voor haagteelt",
        blocks: [
          { p: "Maurino draagt vroeg en geeft elk jaar een oogst op een boom met zwakke groeikracht. In een haagteeltgaard in Umbrië, met ongeveer 1.480 bomen per hectare, gaf ze in haar vierde jaar meer olijven per boom dan Leccino en [Arbequina](/nl/olijfsoorten/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))." },
        ],
      },
    ],
  },
};
