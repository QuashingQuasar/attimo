// Copy for the new-harvest page (/new-harvest). English first; the other
// locales are translated from this file once Gilles has signed it off.
// Dates match the homepage timeline (dict.upcoming.steps); production status
// and new lab values come from harvestStatus.ts. Last season's numbers are
// from the certificates collection (src/content/certificates).

export type NewHarvestContent = {
  lang: string;
  meta: { title: string; description: string };
  nav: { status: string; oils: string; freshness: string; faq: string };
  hero: { eyebrow: string; h1: string; lead: string; now: string; updated: string };
  status: {
    eyebrow: string; h2: string;
    states: { done: string; now: string; next: string };
    details: string[]; // one per dict.upcoming.steps entry, same order
  };
  oils: {
    eyebrow: string; h2: string; lead: string;
    table: {
      caption: string;
      cols: { oil: string; origin: string; taste: string; last: string; method: string; now: string };
      newOil: string;
      note: string;
      certificates: string;
      methods: string;
    };
  };
  freshness: {
    eyebrow: string; h2: string; body1: string; body2: string;
    chart: { title: string; fresh: string; pressed: string; oneYear: string; caption: string };
  };
  // `link.text` must appear verbatim in `answer`; that span becomes the link.
  faq: { heading: string; items: { question: string; answer: string; link?: { text: string; href: string } }[] };
  closing: { h2: string; lead: string };
};

const en: NewHarvestContent = {
  lang: "en",
  meta: {
    title: "New Harvest Olive Oil 26/27: Status and Shipping Date | ATTIMO",
    description:
      "Where ATTIMO's 26/27 early-harvest olive oil stands today: pressing from mid-October, lab analysis in mid-November, shipping from early January. Coratina, Peranzana and Picual.",
  },
  nav: { status: "Status", oils: "Oils", freshness: "Freshness", faq: "FAQ" },
  hero: {
    eyebrow: "Harvest 26/27",
    h1: "New harvest olive oil: pressed in October, shipping early January",
    lead: "Three high-polyphenol olive oils, harvested early and pressed within hours. Follow every step from the press to your door, and be the first to get them.",
    now: "Now",
    updated: "Updated {date}",
  },
  status: {
    eyebrow: "Status",
    h2: "Where the 26/27 harvest stands today",
    states: { done: "Done", now: "Now", next: "Next" },
    details: [
      "The olives are picked while still green and pressed within hours. Green olives give less oil and more polyphenols.",
      "A sample of each oil goes to an independent lab before bottling. Last season's Coratina was tested by HPLC at an ISO 17025 lab recognised by the International Olive Council.",
      "Each oil is bottled once its lab result is in.",
      "Everyone on the list gets an email the day orders open.",
      "Orders ship in the order they come in.",
    ],
  },
  oils: {
    eyebrow: "The oils",
    h2: "Three oils this harvest, one of them new",
    lead: "Coratina and Picual return. Peranzana is new and takes the gentle, fruity place Nocellara held last season.",
    table: {
      caption: "Polyphenols, last season and this season",
      cols: { oil: "Oil", origin: "Origin", taste: "Taste", last: "Polyphenols 25/26", method: "Method 25/26", now: "Polyphenols 26/27" },
      newOil: "New this harvest",
      note: "Totals measured by different methods are not like for like. Coratina 25/26 was measured by IOC Method 1, Coratina 26/27 by IOC Method 2, the International Olive Council's current method.",
      certificates: "Lab certificates",
      methods: "How polyphenols are measured",
    },
  },
  freshness: {
    eyebrow: "Freshness",
    h2: "Why we wait for the new harvest",
    body1: "Polyphenols start to fall the day an oil is pressed. Light, heat and air speed it up, and nothing stops it.",
    body2: "So we only sell the latest harvest. The 26/27 oil ships from early January.",
    chart: {
      title: "Polyphenols fade after pressing",
      fresh: "Just pressed",
      pressed: "Pressed",
      oneYear: "one year on the shelf",
      caption: "Illustrative. How fast polyphenols fall depends on the oil and on how it is stored.",
    },
  },
  faq: {
    heading: "New harvest FAQ",
    items: [
      {
        question: "When does the 26/27 harvest ship?",
        answer: "From early January 2027. Pressing started in mid-October, lab analysis follows in mid-November and orders open in late December. These are estimates, and this page is updated as the oil moves.",
      },
      {
        question: "Which oils are in the 26/27 harvest?",
        answer: "Three single-variety oils: Coratina from Puglia (bold and punchy), Peranzana from Puglia (gentle and fruity, new this harvest) and Picual from Andalusia (green and grassy).",
      },
      {
        question: "When can I order the new harvest?",
        answer: "Orders open in late December. Leave your email on this page and you get an email the day they open.",
      },
      {
        question: "Will there be a new Nocellara for the next harvest?",
        answer: "No. Peranzana takes Nocellara's place as the gentle, fruity oil of the 26/27 harvest.",
      },
      {
        question: "Will the polyphenol levels be published?",
        answer: "Yes. Each oil is lab-tested before bottling, and the results are published on this page and on the certificate pages, with the lab and method named. Last season's Coratina measured 847 mg/kg total polyphenols by HPLC.",
      },
      {
        question: "Why wait for the new harvest instead of buying now?",
        answer: "Polyphenols fall from the day an oil is pressed. An early-harvest oil is at its peak in the months after pressing, which is why ATTIMO only sells the latest harvest.",
      },
    ],
  },
  closing: {
    h2: "Be the first to get the 26/27 harvest",
    lead: "We email you the day orders open.",
  },
};


// ── Translations, made from the English above (signed off 2026-10-26). Terms
// follow the homepage harvest section (dict.upcoming) and the certificate
// pages: DE du, FR vous, FR "oléocanthal"/"oléacéine", NL je.

const de: NewHarvestContent = {
  lang: "de",
  meta: {
    title: "Olivenöl aus neuer Ernte 26/27: Status und Versanddatum | ATTIMO",
    description:
      "Wo das Olivenöl aus früher Ernte 26/27 von ATTIMO heute steht: Pressen ab Mitte Oktober, Laboranalyse Mitte November, Versand ab Anfang Januar. Coratina, Peranzana und Picual.",
  },
  nav: { status: "Status", oils: "Öle", freshness: "Frische", faq: "FAQ" },
  hero: {
    eyebrow: "Ernte 26/27",
    h1: "Olivenöl aus neuer Ernte: gepresst im Oktober, Versand ab Anfang Januar",
    lead: "Drei Olivenöle mit hohem Polyphenolgehalt, früh geerntet und innerhalb weniger Stunden gepresst. Verfolge jeden Schritt von der Presse bis zu deiner Haustür und hol sie dir zuerst.",
    now: "Jetzt",
    updated: "Aktualisiert am {date}",
  },
  status: {
    eyebrow: "Status",
    h2: "Wo die Ernte 26/27 heute steht",
    states: { done: "Erledigt", now: "Jetzt", next: "Als Nächstes" },
    details: [
      "Die Oliven werden noch grün gepflückt und innerhalb weniger Stunden gepresst. Grüne Oliven geben weniger Öl und mehr Polyphenole.",
      "Eine Probe jedes Öls geht vor der Abfüllung an ein unabhängiges Labor. Die Coratina der letzten Saison wurde per HPLC in einem ISO-17025-Labor getestet, das vom Internationalen Olivenrat anerkannt ist.",
      "Jedes Öl wird abgefüllt, sobald sein Laborergebnis vorliegt.",
      "Alle auf der Liste bekommen eine E-Mail, sobald die Bestellungen öffnen.",
      "Bestellungen werden in der Reihenfolge ihres Eingangs verschickt.",
    ],
  },
  oils: {
    eyebrow: "Die Öle",
    h2: "Drei Öle in dieser Ernte, eines davon neu",
    lead: "Coratina und Picual kommen zurück. Peranzana ist neu und übernimmt den milden, fruchtigen Platz, den Nocellara in der letzten Saison hatte.",
    table: {
      caption: "Polyphenole, letzte Saison und diese Saison",
      cols: { oil: "Öl", origin: "Herkunft", taste: "Geschmack", last: "Polyphenole 25/26", method: "Methode 25/26", now: "Polyphenole 26/27" },
      newOil: "Neu in dieser Ernte",
      note: "Gesamtwerte aus unterschiedlichen Methoden lassen sich nicht miteinander vergleichen. Die Coratina der letzten Saison hatte außerdem 807 mg/kg Oleocanthal und Oleacein zusammen.",
      certificates: "Laborzertifikate",
      methods: "So werden Polyphenole gemessen",
    },
  },
  freshness: {
    eyebrow: "Frische",
    h2: "Warum wir auf die neue Ernte warten",
    body1: "Polyphenole beginnen an dem Tag zu sinken, an dem ein Öl gepresst wird. Licht, Wärme und Luft beschleunigen das, und nichts hält es auf.",
    body2: "Deshalb verkaufen wir nur die neueste Ernte. Das Öl der Ernte 26/27 wird ab Anfang Januar verschickt.",
    chart: {
      title: "Polyphenole sinken nach dem Pressen",
      fresh: "Frisch gepresst",
      pressed: "Gepresst",
      oneYear: "ein Jahr im Regal",
      caption: "Illustrativ. Wie schnell Polyphenole sinken, hängt vom Öl und von der Lagerung ab.",
    },
  },
  faq: {
    heading: "FAQ zur neuen Ernte",
    items: [
      {
        question: "Wann wird die Ernte 26/27 verschickt?",
        answer: "Ab Anfang Januar 2027. Gepresst wird seit Mitte Oktober, die Laboranalyse folgt Mitte November und die Bestellungen öffnen Ende Dezember. Das sind Schätzungen, und diese Seite wird aktualisiert, während das Öl unterwegs ist.",
      },
      {
        question: "Welche Öle gibt es in der Ernte 26/27?",
        answer: "Drei sortenreine Öle: Coratina aus Apulien (kräftig und intensiv), Peranzana aus Apulien (mild und fruchtig, neu in dieser Ernte) und Picual aus Andalusien (grün und grasig).",
      },
      {
        question: "Wann kann ich die neue Ernte bestellen?",
        answer: "Die Bestellungen öffnen Ende Dezember. Trag deine E-Mail-Adresse auf dieser Seite ein, dann bekommst du am Tag der Öffnung eine E-Mail.",
      },
      {
        question: "Gibt es in der nächsten Ernte eine neue Nocellara?",
        answer: "Nein. Peranzana übernimmt in der Ernte 26/27 den Platz von Nocellara als mildes, fruchtiges Öl.",
      },
      {
        question: "Werden die Polyphenolwerte veröffentlicht?",
        answer: "Ja. Jedes Öl wird vor der Abfüllung im Labor getestet, und die Ergebnisse erscheinen auf dieser Seite und auf den Zertifikatsseiten, mit Labor und Methode. Die Coratina der letzten Saison hatte 847 mg/kg Gesamtpolyphenole, gemessen per HPLC.",
      },
      {
        question: "Warum auf die neue Ernte warten, statt jetzt zu kaufen?",
        answer: "Polyphenole sinken ab dem Tag, an dem ein Öl gepresst wird. Ein Öl aus früher Ernte ist in den Monaten nach dem Pressen auf seinem Höhepunkt, deshalb verkauft ATTIMO nur die neueste Ernte.",
      },
    ],
  },
  closing: {
    h2: "Sichere dir die Ernte 26/27 zuerst",
    lead: "Wir schicken dir eine E-Mail, sobald die Bestellungen öffnen.",
  },
};

const fr: NewHarvestContent = {
  lang: "fr",
  meta: {
    title: "Huile d'olive de nouvelle récolte 26/27 : statut et date d'expédition | ATTIMO",
    description:
      "Où en est l'huile d'olive de récolte précoce 26/27 d'ATTIMO : pressage dès la mi-octobre, analyse en laboratoire mi-novembre, expédition à partir de début janvier. Coratina, Peranzana et Picual.",
  },
  nav: { status: "Statut", oils: "Huiles", freshness: "Fraîcheur", faq: "FAQ" },
  hero: {
    eyebrow: "Récolte 26/27",
    h1: "Huile d'olive de nouvelle récolte : pressée en octobre, expédiée dès début janvier",
    lead: "Trois huiles d'olive riches en polyphénols, récoltées tôt et pressées en quelques heures. Suivez chaque étape, du pressoir à votre porte, et recevez-les en premier.",
    now: "En cours",
    updated: "Mis à jour le {date}",
  },
  status: {
    eyebrow: "Statut",
    h2: "Où en est la récolte 26/27 aujourd'hui",
    states: { done: "Terminé", now: "En cours", next: "À venir" },
    details: [
      "Les olives sont cueillies encore vertes et pressées en quelques heures. Les olives vertes donnent moins d'huile et plus de polyphénols.",
      "Un échantillon de chaque huile part dans un laboratoire indépendant avant la mise en bouteille. La Coratina de la saison dernière a été analysée par HPLC dans un laboratoire ISO 17025 reconnu par le Conseil oléicole international.",
      "Chaque huile est mise en bouteille dès que son résultat de laboratoire est disponible.",
      "Toutes les personnes inscrites reçoivent un e-mail le jour de l'ouverture des commandes.",
      "Les commandes sont expédiées dans leur ordre d'arrivée.",
    ],
  },
  oils: {
    eyebrow: "Les huiles",
    h2: "Trois huiles cette récolte, dont une nouvelle",
    lead: "La Coratina et la Picual reviennent. La Peranzana est nouvelle et prend la place douce et fruitée qu'occupait la Nocellara la saison dernière.",
    table: {
      caption: "Polyphénols, saison dernière et cette saison",
      cols: { oil: "Huile", origin: "Origine", taste: "Goût", last: "Polyphénols 25/26", method: "Méthode 25/26", now: "Polyphénols 26/27" },
      newOil: "Nouvelle cette récolte",
      note: "Des totaux mesurés par des méthodes différentes ne sont pas comparables entre eux. La Coratina de la saison dernière affichait aussi 807 mg/kg d'oléocanthal et d'oléacéine combinés.",
      certificates: "Certificats de laboratoire",
      methods: "Comment on mesure les polyphénols",
    },
  },
  freshness: {
    eyebrow: "Fraîcheur",
    h2: "Pourquoi nous attendons la nouvelle récolte",
    body1: "Les polyphénols commencent à baisser le jour où une huile est pressée. La lumière, la chaleur et l'air accélèrent cette baisse, et rien ne l'arrête.",
    body2: "C'est pourquoi nous ne vendons que la dernière récolte. L'huile 26/27 est expédiée à partir de début janvier.",
    chart: {
      title: "Les polyphénols baissent après le pressage",
      fresh: "Tout juste pressée",
      pressed: "Pressage",
      oneYear: "un an en rayon",
      caption: "Illustration. La vitesse de la baisse dépend de l'huile et de sa conservation.",
    },
  },
  faq: {
    heading: "FAQ nouvelle récolte",
    items: [
      {
        question: "Quand la récolte 26/27 sera-t-elle expédiée ?",
        answer: "À partir de début janvier 2027. Le pressage a commencé mi-octobre, l'analyse en laboratoire suit mi-novembre et les commandes ouvrent fin décembre. Ce sont des estimations, et cette page est mise à jour au fil du parcours de l'huile.",
      },
      {
        question: "Quelles huiles compte la récolte 26/27 ?",
        answer: "Trois huiles monovariétales : la Coratina des Pouilles (corsée et intense), la Peranzana des Pouilles (douce et fruitée, nouvelle cette récolte) et la Picual d'Andalousie (verte et herbacée).",
      },
      {
        question: "Quand puis-je commander la nouvelle récolte ?",
        answer: "Les commandes ouvrent fin décembre. Laissez votre e-mail sur cette page et vous recevrez un e-mail le jour de leur ouverture.",
      },
      {
        question: "Y aura-t-il une nouvelle Nocellara pour la prochaine récolte ?",
        answer: "Non. La Peranzana prend la place de la Nocellara comme huile douce et fruitée de la récolte 26/27.",
      },
      {
        question: "Les teneurs en polyphénols seront-elles publiées ?",
        answer: "Oui. Chaque huile est analysée en laboratoire avant la mise en bouteille, et les résultats sont publiés sur cette page et sur les pages de certificats, avec le laboratoire et la méthode. La Coratina de la saison dernière affichait 847 mg/kg de polyphénols totaux, mesurés par HPLC.",
      },
      {
        question: "Pourquoi attendre la nouvelle récolte au lieu d'acheter maintenant ?",
        answer: "Les polyphénols baissent dès le jour où une huile est pressée. Une huile de récolte précoce est à son meilleur dans les mois qui suivent le pressage, c'est pourquoi ATTIMO ne vend que la dernière récolte.",
      },
    ],
  },
  closing: {
    h2: "Recevez la récolte 26/27 en premier",
    lead: "Nous vous écrivons le jour de l'ouverture des commandes.",
  },
};

const nl: NewHarvestContent = {
  lang: "nl",
  meta: {
    title: "Olijfolie van de nieuwe oogst 26/27: status en verzenddatum | ATTIMO",
    description:
      "Waar de olijfolie van vroege oogst 26/27 van ATTIMO vandaag staat: persen vanaf half oktober, labanalyse half november, verzending vanaf begin januari. Coratina, Peranzana en Picual.",
  },
  nav: { status: "Status", oils: "Oliën", freshness: "Versheid", faq: "FAQ" },
  hero: {
    eyebrow: "Oogst 26/27",
    h1: "Olijfolie van de nieuwe oogst: geperst in oktober, verzonden vanaf begin januari",
    lead: "Drie olijfoliën rijk aan polyfenolen, vroeg geoogst en binnen enkele uren geperst. Volg elke stap van de pers tot aan je deur, en krijg ze als eerste.",
    now: "Nu",
    updated: "Bijgewerkt op {date}",
  },
  status: {
    eyebrow: "Status",
    h2: "Waar de oogst 26/27 vandaag staat",
    states: { done: "Klaar", now: "Nu", next: "Straks" },
    details: [
      "De olijven worden nog groen geplukt en binnen enkele uren geperst. Groene olijven geven minder olie en meer polyfenolen.",
      "Een monster van elke olie gaat vóór het bottelen naar een onafhankelijk lab. De Coratina van vorig seizoen werd met HPLC getest in een ISO 17025-lab dat erkend is door de Internationale Olijfraad.",
      "Elke olie wordt gebotteld zodra het labresultaat binnen is.",
      "Iedereen op de lijst krijgt een e-mail op de dag dat de bestellingen openen.",
      "Bestellingen worden verzonden in de volgorde waarin ze binnenkomen.",
    ],
  },
  oils: {
    eyebrow: "De oliën",
    h2: "Drie oliën deze oogst, waarvan één nieuw",
    lead: "Coratina en Picual komen terug. Peranzana is nieuw en neemt de zachte, fruitige plaats in die Nocellara vorig seizoen had.",
    table: {
      caption: "Polyfenolen, vorig seizoen en dit seizoen",
      cols: { oil: "Olie", origin: "Herkomst", taste: "Smaak", last: "Polyfenolen 25/26", method: "Methode 25/26", now: "Polyfenolen 26/27" },
      newOil: "Nieuw deze oogst",
      note: "Totalen gemeten met verschillende methoden zijn onderling niet vergelijkbaar. De Coratina van vorig seizoen had daarnaast 807 mg/kg oleocanthal en oleaceïne samen.",
      certificates: "Labcertificaten",
      methods: "Zo worden polyfenolen gemeten",
    },
  },
  freshness: {
    eyebrow: "Versheid",
    h2: "Waarom we op de nieuwe oogst wachten",
    body1: "Polyfenolen beginnen te dalen op de dag dat een olie geperst wordt. Licht, warmte en lucht versnellen dat, en niets houdt het tegen.",
    body2: "Daarom verkopen we alleen de nieuwste oogst. De olie van 26/27 wordt verzonden vanaf begin januari.",
    chart: {
      title: "Polyfenolen dalen na het persen",
      fresh: "Net geperst",
      pressed: "Geperst",
      oneYear: "een jaar in het schap",
      caption: "Illustratief. Hoe snel polyfenolen dalen, hangt af van de olie en van hoe ze bewaard wordt.",
    },
  },
  faq: {
    heading: "FAQ nieuwe oogst",
    items: [
      {
        question: "Wanneer wordt de oogst 26/27 verzonden?",
        answer: "Vanaf begin januari 2027. Het persen begon half oktober, de labanalyse volgt half november en de bestellingen openen eind december. Dit zijn schattingen, en deze pagina wordt bijgewerkt naarmate de olie vordert.",
      },
      {
        question: "Welke oliën zitten in de oogst 26/27?",
        answer: "Drie oliën van één olijfras: Coratina uit Apulië (krachtig en pittig), Peranzana uit Apulië (zacht en fruitig, nieuw deze oogst) en Picual uit Andalusië (groen en grassig).",
      },
      {
        question: "Wanneer kan ik de nieuwe oogst bestellen?",
        answer: "De bestellingen openen eind december. Laat je e-mailadres achter op deze pagina, dan krijg je een e-mail op de dag dat ze opent.",
      },
      {
        question: "Komt er een nieuwe Nocellara bij de volgende oogst?",
        answer: "Nee. Peranzana neemt de plaats van Nocellara in als zachte, fruitige olie van de oogst 26/27.",
      },
      {
        question: "Worden de polyfenolwaarden gepubliceerd?",
        answer: "Ja. Elke olie wordt vóór het bottelen in een lab getest, en de resultaten verschijnen op deze pagina en op de certificaatpagina's, met lab en methode erbij. De Coratina van vorig seizoen had 847 mg/kg totale polyfenolen, gemeten met HPLC.",
      },
      {
        question: "Waarom wachten op de nieuwe oogst in plaats van nu te kopen?",
        answer: "Polyfenolen dalen vanaf de dag dat een olie geperst wordt. Een olie van vroege oogst is op zijn best in de maanden na het persen, daarom verkoopt ATTIMO alleen de nieuwste oogst.",
      },
    ],
  },
  closing: {
    h2: "Krijg de oogst 26/27 als eerste",
    lead: "We mailen je op de dag dat de bestellingen openen.",
  },
};

const da: NewHarvestContent = {
  lang: "da",
  meta: {
    title: "Olivenolie fra ny høst 26/27: status og afsendelsesdato | ATTIMO",
    description:
      "Hvor ATTIMOs olivenolie fra tidlig høst 26/27 står i dag: presning fra midt i oktober, laboratorieanalyse i midten af november, forsendelse fra starten af januar. Coratina, Peranzana og Picual.",
  },
  nav: { status: "Status", oils: "Olier", freshness: "Friskhed", faq: "FAQ" },
  hero: {
    eyebrow: "Høst 26/27",
    h1: "Olivenolie fra ny høst: presset i oktober, afsendes fra starten af januar",
    lead: "Tre olivenolier med højt indhold af polyfenoler, høstet tidligt og presset inden for få timer. Følg hvert trin fra pressen til din dør, og få dem først.",
    now: "Nu",
    updated: "Opdateret {date}",
  },
  status: {
    eyebrow: "Status",
    h2: "Hvor høsten 26/27 står i dag",
    states: { done: "Færdig", now: "Nu", next: "Næste" },
    details: [
      "Oliverne plukkes, mens de stadig er grønne, og presses inden for få timer. Grønne oliven giver mindre olie og flere polyfenoler.",
      "En prøve af hver olie sendes til et uafhængigt laboratorium før aftapning. Sidste sæsons Coratina blev testet med HPLC på et ISO 17025-laboratorium, der er anerkendt af Det Internationale Olivenråd.",
      "Hver olie aftappes, når laboratorieresultatet foreligger.",
      "Alle på listen får en e-mail den dag, bestillingerne åbner.",
      "Bestillinger sendes i den rækkefølge, de kommer ind.",
    ],
  },
  oils: {
    eyebrow: "Olierne",
    h2: "Tre olier i denne høst, én af dem ny",
    lead: "Coratina og Picual vender tilbage. Peranzana er ny og overtager den milde, frugtige plads, som Nocellara havde sidste sæson.",
    table: {
      caption: "Polyfenoler, sidste sæson og denne sæson",
      cols: { oil: "Olie", origin: "Oprindelse", taste: "Smag", last: "Polyfenoler 25/26", method: "Metode 25/26", now: "Polyfenoler 26/27" },
      newOil: "Ny i denne høst",
      note: "Totaler målt med forskellige metoder kan ikke sammenlignes med hinanden. Sidste sæsons Coratina målte desuden 807 mg/kg oleocanthal og oleacein tilsammen.",
      certificates: "Laboratoriecertifikater",
      methods: "Sådan måles polyfenoler",
    },
  },
  freshness: {
    eyebrow: "Friskhed",
    h2: "Hvorfor vi venter på den nye høst",
    body1: "Polyfenoler begynder at falde den dag, en olie presses. Lys, varme og luft får det til at gå hurtigere, og intet stopper det.",
    body2: "Derfor sælger vi kun den nyeste høst. Olien fra 26/27 sendes fra starten af januar.",
    chart: {
      title: "Polyfenoler falder efter presning",
      fresh: "Nypresset",
      pressed: "Presset",
      oneYear: "et år på hylden",
      caption: "Illustrativ. Hvor hurtigt polyfenoler falder, afhænger af olien og af, hvordan den opbevares.",
    },
  },
  faq: {
    heading: "FAQ om den nye høst",
    items: [
      {
        question: "Hvornår sendes høsten 26/27?",
        answer: "Fra starten af januar 2027. Presningen begyndte midt i oktober, laboratorieanalysen følger i midten af november, og bestillingerne åbner i slutningen af december. Det er estimater, og siden opdateres, efterhånden som olien er på vej.",
      },
      {
        question: "Hvilke olier er med i høsten 26/27?",
        answer: "Tre olier af én sort: Coratina fra Apulien (kraftig og intens), Peranzana fra Apulien (mild og frugtig, ny i denne høst) og Picual fra Andalusien (grøn og græsagtig).",
      },
      {
        question: "Hvornår kan jeg bestille den nye høst?",
        answer: "Bestillingerne åbner i slutningen af december. Skriv din e-mail på denne side, så får du en e-mail den dag, den åbner.",
      },
      {
        question: "Kommer der en ny Nocellara i den næste høst?",
        answer: "Nej. Peranzana overtager Nocellaras plads som den milde, frugtige olie i høsten 26/27.",
      },
      {
        question: "Bliver polyfenolindholdet offentliggjort?",
        answer: "Ja. Hver olie testes på et laboratorium før aftapning, og resultaterne offentliggøres på denne side og på certifikatsiderne med laboratorium og metode. Sidste sæsons Coratina målte 847 mg/kg samlede polyfenoler med HPLC.",
      },
      {
        question: "Hvorfor vente på den nye høst i stedet for at købe nu?",
        answer: "Polyfenoler falder fra den dag, en olie presses. En olie fra tidlig høst er på sit højeste i månederne efter presningen, og derfor sælger ATTIMO kun den nyeste høst.",
      },
    ],
  },
  closing: {
    h2: "Få høsten 26/27 først",
    lead: "Vi sender dig en e-mail den dag, bestillingerne åbner.",
  },
};

const sv: NewHarvestContent = {
  lang: "sv",
  meta: {
    title: "Olivolja från ny skörd 26/27: status och leveransdatum | ATTIMO",
    description:
      "Var ATTIMOs olivolja från tidig skörd 26/27 står i dag: pressning från mitten av oktober, labbanalys i mitten av november, leverans från början av januari. Coratina, Peranzana och Picual.",
  },
  nav: { status: "Status", oils: "Oljor", freshness: "Färskhet", faq: "FAQ" },
  hero: {
    eyebrow: "Skörd 26/27",
    h1: "Olivolja från ny skörd: pressad i oktober, levereras från början av januari",
    lead: "Tre olivoljor med hög halt av polyfenoler, skördade tidigt och pressade inom några timmar. Följ varje steg från pressen till din dörr, och få dem först.",
    now: "Nu",
    updated: "Uppdaterad {date}",
  },
  status: {
    eyebrow: "Status",
    h2: "Var skörden 26/27 står i dag",
    states: { done: "Klart", now: "Nu", next: "Nästa" },
    details: [
      "Oliverna plockas medan de fortfarande är gröna och pressas inom några timmar. Gröna oliver ger mindre olja och mer polyfenoler.",
      "Ett prov av varje olja skickas till ett oberoende labb före buteljering. Förra säsongens Coratina testades med HPLC i ett ISO 17025-labb som är erkänt av Internationella olivrådet.",
      "Varje olja buteljeras när labbresultatet har kommit.",
      "Alla på listan får ett mejl samma dag som beställningarna öppnar.",
      "Beställningar skickas i den ordning de kommer in.",
    ],
  },
  oils: {
    eyebrow: "Oljorna",
    h2: "Tre oljor i den här skörden, en av dem ny",
    lead: "Coratina och Picual är tillbaka. Peranzana är ny och tar den milda, fruktiga plats som Nocellara hade förra säsongen.",
    table: {
      caption: "Polyfenoler, förra säsongen och den här säsongen",
      cols: { oil: "Olja", origin: "Ursprung", taste: "Smak", last: "Polyfenoler 25/26", method: "Metod 25/26", now: "Polyfenoler 26/27" },
      newOil: "Ny i den här skörden",
      note: "Totalvärden mätta med olika metoder går inte att jämföra med varandra. Förra säsongens Coratina mätte dessutom 807 mg/kg oleocanthal och oleacein tillsammans.",
      certificates: "Labbcertifikat",
      methods: "Så mäts polyfenoler",
    },
  },
  freshness: {
    eyebrow: "Färskhet",
    h2: "Varför vi väntar på den nya skörden",
    body1: "Polyfenoler börjar minska samma dag som en olja pressas. Ljus, värme och luft gör att det går snabbare, och ingenting stoppar det.",
    body2: "Därför säljer vi bara den senaste skörden. Oljan från 26/27 skickas från början av januari.",
    chart: {
      title: "Polyfenoler minskar efter pressning",
      fresh: "Nypressad",
      pressed: "Pressad",
      oneYear: "ett år på hyllan",
      caption: "Illustrativ. Hur snabbt polyfenolerna minskar beror på oljan och på hur den förvaras.",
    },
  },
  faq: {
    heading: "Vanliga frågor om den nya skörden",
    items: [
      {
        question: "När levereras skörden 26/27?",
        answer: "Från början av januari 2027. Pressningen började i mitten av oktober, labbanalysen följer i mitten av november och beställningarna öppnar i slutet av december. Det är uppskattningar, och sidan uppdateras allteftersom oljan är på väg.",
      },
      {
        question: "Vilka oljor ingår i skörden 26/27?",
        answer: "Tre oljor från en enda sort: Coratina från Apulien (kraftig och intensiv), Peranzana från Apulien (mjuk och fruktig, ny i den här skörden) och Picual från Andalusien (grön och gräsig).",
      },
      {
        question: "När kan jag beställa den nya skörden?",
        answer: "Beställningarna öppnar i slutet av december. Lämna din mejladress på den här sidan så får du ett mejl samma dag som den öppnar.",
      },
      {
        question: "Kommer det en ny Nocellara i nästa skörd?",
        answer: "Nej. Peranzana tar Nocellaras plats som den milda, fruktiga oljan i skörden 26/27.",
      },
      {
        question: "Kommer polyfenolhalterna att publiceras?",
        answer: "Ja. Varje olja testas i labb före buteljering, och resultaten publiceras på den här sidan och på certifikatsidorna, med labb och metod angivna. Förra säsongens Coratina mätte 847 mg/kg totala polyfenoler med HPLC.",
      },
      {
        question: "Varför vänta på den nya skörden i stället för att köpa nu?",
        answer: "Polyfenoler minskar från den dag en olja pressas. En olja från tidig skörd är som bäst under månaderna efter pressningen, och därför säljer ATTIMO bara den senaste skörden.",
      },
    ],
  },
  closing: {
    h2: "Få skörden 26/27 först",
    lead: "Vi mejlar dig samma dag som beställningarna öppnar.",
  },
};

// Polish, translated from the English above (2026-12-20). Informal "ty".
const pl: NewHarvestContent = {
  lang: "pl",
  meta: {
    title: "Oliwa z nowego zbioru 26/27: status i data wysyłki | ATTIMO",
    description:
      "Na jakim etapie jest oliwa z wczesnego zbioru 26/27 od ATTIMO: tłoczenie od połowy października, analiza laboratoryjna w połowie listopada, wysyłka od początku stycznia. Coratina, Peranzana i Picual.",
  },
  nav: { status: "Status", oils: "Oliwy", freshness: "Świeżość", faq: "FAQ" },
  hero: {
    eyebrow: "Zbiór 26/27",
    h1: "Oliwa z nowego zbioru: tłoczona w październiku, wysyłka od początku stycznia",
    lead: "Trzy oliwy bogate w polifenole, zebrane wcześnie i tłoczone w ciągu kilku godzin. Śledź każdy etap, od tłoczni do twoich drzwi, i odbierz je przed innymi.",
    now: "Teraz",
    updated: "Aktualizacja: {date}",
  },
  status: {
    eyebrow: "Status",
    h2: "Na jakim etapie jest dziś zbiór 26/27",
    states: { done: "Gotowe", now: "Teraz", next: "Dalej" },
    details: [
      "Oliwki zrywamy jeszcze zielone i tłoczymy w ciągu kilku godzin. Zielone oliwki dają mniej oliwy i więcej polifenoli.",
      "Próbka każdej oliwy trafia przed butelkowaniem do niezależnego laboratorium. Coratinę z zeszłego sezonu zbadano metodą HPLC w laboratorium z akredytacją ISO 17025, uznanym przez Międzynarodową Radę ds. Oliwy z Oliwek.",
      "Każdą oliwę butelkujemy, gdy tylko dostaniemy jej wynik z laboratorium.",
      "Każdy z listy dostaje e-mail w dniu, w którym ruszają zamówienia.",
      "Zamówienia wysyłamy w kolejności, w jakiej wpływają.",
    ],
  },
  oils: {
    eyebrow: "Oliwy",
    h2: "Trzy oliwy w tym zbiorze, jedna z nich nowa",
    lead: "Coratina i Picual wracają. Peranzana jest nowa i zajmuje miejsce łagodnej, owocowej oliwy, które w zeszłym sezonie należało do Nocellary.",
    table: {
      caption: "Polifenole w zeszłym i w tym sezonie",
      cols: { oil: "Oliwa", origin: "Pochodzenie", taste: "Smak", last: "Polifenole 25/26", method: "Metoda 25/26", now: "Polifenole 26/27" },
      newOil: "Nowa w tym zbiorze",
      note: "Sum zmierzonych różnymi metodami nie da się porównać jeden do jednego. Coratinę 25/26 zmierzono według IOC Method 1, a Coratinę 26/27 według IOC Method 2, obecnej metody Międzynarodowej Rady ds. Oliwy z Oliwek.",
      certificates: "Certyfikaty z laboratorium",
      methods: "Jak mierzy się polifenole",
    },
  },
  freshness: {
    eyebrow: "Świeżość",
    h2: "Dlaczego czekamy na nowy zbiór",
    body1: "Polifenoli zaczyna ubywać w dniu, w którym oliwa zostaje wytłoczona. Światło, ciepło i powietrze przyspieszają ten proces. Zatrzymać go nie można.",
    body2: "Dlatego sprzedajemy tylko najnowszy zbiór. Oliwę 26/27 wysyłamy od początku stycznia.",
    chart: {
      title: "Polifenoli ubywa po tłoczeniu",
      fresh: "Świeżo tłoczona",
      pressed: "Tłoczenie",
      oneYear: "rok na półce",
      caption: "Poglądowo. Tempo spadku polifenoli zależy od oliwy i od tego, jak jest przechowywana.",
    },
  },
  faq: {
    heading: "FAQ o nowym zbiorze",
    items: [
      {
        question: "Kiedy wysyłacie zbiór 26/27?",
        answer: "Od początku stycznia 2027. Tłoczenie ruszyło w połowie października, analiza laboratoryjna przypada na połowę listopada, a zamówienia otwieramy pod koniec grudnia. To szacunki, a tę stronę aktualizujemy na każdym etapie.",
      },
      {
        question: "Jakie oliwy są w zbiorze 26/27?",
        answer: "Trzy oliwy jednoodmianowe: Coratina z Apulii (wyrazista i mocna), Peranzana z Apulii (łagodna i owocowa, nowa w tym zbiorze) i Picual z Andaluzji (zielona i trawiasta).",
      },
      {
        question: "Kiedy mogę zamówić nowy zbiór?",
        answer: "Zamówienia ruszają pod koniec grudnia. Zostaw swój e-mail na tej stronie, a w dniu startu dostaniesz od nas wiadomość.",
      },
      {
        question: "Czy w następnym zbiorze będzie nowa Nocellara?",
        answer: "Nie. W zbiorze 26/27 miejsce Nocellary jako łagodnej, owocowej oliwy zajmuje Peranzana.",
      },
      {
        question: "Czy opublikujecie zawartość polifenoli?",
        answer: "Tak. Każdą oliwę przed butelkowaniem badamy w laboratorium, a wyniki publikujemy na tej stronie i na stronach certyfikatów, z nazwą laboratorium i metody. Coratina z zeszłego sezonu miała 847 mg/kg polifenoli ogółem, zmierzonych metodą HPLC.",
      },
      {
        question: "Po co czekać na nowy zbiór, zamiast kupić teraz?",
        answer: "Polifenoli ubywa od dnia, w którym oliwa zostaje wytłoczona. Oliwa z wczesnego zbioru jest najlepsza w miesiącach po tłoczeniu, dlatego ATTIMO sprzedaje tylko najnowszy zbiór.",
      },
    ],
  },
  closing: {
    h2: "Odbierz zbiór 26/27 przed innymi",
    lead: "Napiszemy do ciebie w dniu, w którym ruszą zamówienia.",
  },
};

const cs: NewHarvestContent = {
  lang: "cs",
  meta: {
    title: "Olivový olej z nové sklizně 26/27: stav a datum odeslání | ATTIMO",
    description:
      "Kde je dnes olivový olej ATTIMO z rané sklizně 26/27: lisování od poloviny října, laboratorní rozbor v polovině listopadu, odesílání od začátku ledna. Coratina, Peranzana a Picual.",
  },
  nav: { status: "Stav", oils: "Oleje", freshness: "Čerstvost", faq: "FAQ" },
  hero: {
    eyebrow: "Sklizeň 26/27",
    h1: "Olivový olej z nové sklizně: lisovaný v říjnu, odesíláme od začátku ledna",
    lead: "Tři olivové oleje s vysokým obsahem polyfenolů, sklizené brzy a vylisované během několika hodin. Sleduj každý krok od lisu až k tvým dveřím a měj je mezi prvními.",
    now: "Teď",
    updated: "Aktualizace: {date}",
  },
  status: {
    eyebrow: "Stav",
    h2: "Kde je sklizeň 26/27 dnes",
    states: { done: "Hotovo", now: "Teď", next: "Další krok" },
    details: [
      "Olivy sklízíme ještě zelené a lisujeme je během několika hodin. Zelené olivy dají méně oleje a víc polyfenolů.",
      "Vzorek každého oleje jde před plněním do lahví do nezávislé laboratoře. Loňskou Coratinu testovala metodou HPLC laboratoř s akreditací ISO 17025, uznaná Mezinárodní olivovou radou.",
      "Každý olej plníme do lahví, jakmile máme jeho laboratorní výsledek.",
      "Každý na seznamu dostane e-mail v den, kdy se otevřou objednávky.",
      "Objednávky odesíláme v pořadí, v jakém přišly.",
    ],
  },
  oils: {
    eyebrow: "Oleje",
    h2: "Tři oleje v této sklizni, jeden z nich nový",
    lead: "Coratina a Picual se vracejí. Peranzana je nová a zaujímá místo jemného, ovocného oleje, které minulou sezónu patřilo Nocellaře.",
    table: {
      caption: "Polyfenoly minulou a tuto sezónu",
      cols: { oil: "Olej", origin: "Původ", taste: "Chuť", last: "Polyfenoly 25/26", method: "Metoda 25/26", now: "Polyfenoly 26/27" },
      newOil: "Nový v této sklizni",
      note: "Součty změřené různými metodami se nedají srovnávat jedna ku jedné. Coratina 25/26 byla změřena metodou IOC Method 1, Coratina 26/27 metodou IOC Method 2, současnou metodou Mezinárodní olivové rady.",
      certificates: "Laboratorní certifikáty",
      methods: "Jak se polyfenoly měří",
    },
  },
  freshness: {
    eyebrow: "Čerstvost",
    h2: "Proč čekáme na novou sklizeň",
    body1: "Polyfenolů začne ubývat v den, kdy se olej vylisuje. Světlo, teplo a vzduch to urychlují. Zastavit se to nedá.",
    body2: "Proto prodáváme jen nejnovější sklizeň. Olej 26/27 odesíláme od začátku ledna.",
    chart: {
      title: "Polyfenolů po vylisování ubývá",
      fresh: "Čerstvě vylisovaný",
      pressed: "Lisování",
      oneYear: "rok v regálu",
      caption: "Ilustrační graf. Jak rychle polyfenolů ubývá, záleží na oleji a na tom, jak se skladuje.",
    },
  },
  faq: {
    heading: "Časté otázky k nové sklizni",
    items: [
      {
        question: "Kdy odesíláte sklizeň 26/27?",
        answer: "Od začátku ledna 2027. Lisování začalo v polovině října, laboratorní rozbor následuje v polovině listopadu a objednávky otevíráme koncem prosince. Jde o odhady a tuto stránku aktualizujeme, jak olej postupuje.",
      },
      {
        question: "Jaké oleje jsou ve sklizni 26/27?",
        answer: "Tři jednoodrůdové oleje: Coratina z Apulie (výrazná a ostrá), Peranzana z Apulie (jemná a ovocná, nová v této sklizni) a Picual z Andalusie (zelený a travnatý).",
      },
      {
        question: "Kdy si můžu novou sklizeň objednat?",
        answer: "Objednávky otevíráme koncem prosince. Nech nám na této stránce svůj e-mail a v den otevření ti napíšeme.",
      },
      {
        question: "Bude v příští sklizni nová Nocellara?",
        answer: "Ne. Místo Nocellary jako jemného, ovocného oleje zaujímá ve sklizni 26/27 Peranzana.",
      },
      {
        question: "Zveřejníte obsah polyfenolů?",
        answer: "Ano. Každý olej před plněním do lahví testujeme v laboratoři a výsledky zveřejňujeme na této stránce a na stránkách certifikátů, s názvem laboratoře a metody. Loňská Coratina měla 847 mg/kg celkových polyfenolů, měřeno metodou HPLC.",
      },
      {
        question: "Proč čekat na novou sklizeň a nekoupit olej hned?",
        answer: "Polyfenolů ubývá ode dne, kdy se olej vylisuje. Olej z rané sklizně je na vrcholu v měsících po lisování, a proto ATTIMO prodává jen nejnovější sklizeň.",
      },
    ],
  },
  closing: {
    h2: "Měj sklizeň 26/27 mezi prvními",
    lead: "Napíšeme ti v den, kdy se otevřou objednávky.",
  },
};

const it: NewHarvestContent = {
  lang: "it",
  meta: {
    title: "Olio nuovo 26/27: a che punto è e quando parte | ATTIMO",
    description:
      "A che punto è l'olio ATTIMO di raccolta anticipata 26/27: molitura da metà ottobre, analisi a metà novembre, spedizione da inizio gennaio. Coratina, Peranzana e Picual.",
  },
  nav: { status: "Stato", oils: "Oli", freshness: "Freschezza", faq: "FAQ" },
  hero: {
    eyebrow: "Raccolta 26/27",
    h1: "Olio nuovo: estratto in ottobre, spedito da inizio gennaio",
    lead: "Tre oli di oliva ricchi di polifenoli, da olive raccolte presto e molite entro poche ore. Segui ogni passaggio dal frantoio a casa tua e ricevili in anteprima.",
    now: "Ora",
    updated: "Ultimo aggiornamento: {date}",
  },
  status: {
    eyebrow: "Stato",
    h2: "A che punto è oggi la raccolta 26/27",
    states: { done: "Fatto", now: "Ora", next: "In arrivo" },
    details: [
      "Le olive si raccolgono ancora verdi e si moliscono entro poche ore. Le olive verdi danno meno olio e più polifenoli.",
      "Prima dell'imbottigliamento, un campione di ogni olio va a un laboratorio indipendente. La Coratina della scorsa stagione è stata analizzata con HPLC da un laboratorio ISO 17025 riconosciuto dal Consiglio oleicolo internazionale.",
      "Ogni olio va in bottiglia quando è arrivato il suo risultato di laboratorio.",
      "Chi è in lista riceve un'email il giorno in cui aprono gli ordini.",
      "Spediamo gli ordini man mano che arrivano.",
    ],
  },
  oils: {
    eyebrow: "Oli",
    h2: "Tre oli in questa raccolta, di cui uno nuovo",
    lead: "Tornano la Coratina e la Picual. La Peranzana è nuova e prende il posto di olio delicato e fruttato che la scorsa stagione era della Nocellara.",
    table: {
      caption: "Polifenoli, scorsa stagione e questa stagione",
      cols: { oil: "Olio", origin: "Origine", taste: "Gusto", last: "Polifenoli 25/26", method: "Metodo 25/26", now: "Polifenoli 26/27" },
      newOil: "Novità di questa raccolta",
      note: "I totali misurati con metodi diversi non sono direttamente confrontabili. La Coratina 25/26 è stata misurata con IOC Method 1, la Coratina 26/27 con IOC Method 2, il metodo attuale del Consiglio oleicolo internazionale.",
      certificates: "Certificati di analisi",
      methods: "Come si misurano i polifenoli",
    },
  },
  freshness: {
    eyebrow: "Freschezza",
    h2: "Perché aspettiamo la nuova raccolta",
    body1: "I polifenoli iniziano a calare il giorno in cui l'olio viene estratto. Luce, calore e aria accelerano il calo, e nulla lo ferma.",
    body2: "Per questo vendiamo solo l'ultima raccolta. L'olio 26/27 parte da inizio gennaio.",
    chart: {
      title: "I polifenoli calano dopo l'estrazione",
      fresh: "Appena estratto",
      pressed: "Estrazione",
      oneYear: "un anno sullo scaffale",
      caption: "Grafico illustrativo. La velocità del calo dipende dall'olio e da come lo si conserva.",
    },
  },
  faq: {
    heading: "Olio nuovo: domande frequenti",
    items: [
      {
        question: "Quando viene spedita la raccolta 26/27?",
        answer: "Da inizio gennaio 2027. La molitura è iniziata a metà ottobre, le analisi di laboratorio seguono a metà novembre e gli ordini aprono a fine dicembre. Sono stime, e aggiorniamo questa pagina a ogni passaggio dell'olio.",
      },
      {
        question: "Quali oli fanno parte della raccolta 26/27?",
        answer: "Tre oli monocultivar: Coratina dalla Puglia (deciso e intenso), Peranzana dalla Puglia (delicato e fruttato, novità di questa raccolta) e Picual dall'Andalusia (verde ed erbaceo).",
      },
      {
        question: "Quando posso ordinare la nuova raccolta?",
        answer: "Gli ordini aprono a fine dicembre. Lascia la tua email in questa pagina e ti scriviamo il giorno dell'apertura.",
      },
      {
        question: "Ci sarà una nuova Nocellara per la prossima raccolta?",
        answer: "No. Nella raccolta 26/27 la Peranzana prende il posto della Nocellara come olio delicato e fruttato.",
      },
      {
        question: "Pubblicherete il contenuto di polifenoli?",
        answer: "Sì. Ogni olio è analizzato in laboratorio prima dell'imbottigliamento. Pubblichiamo i risultati in questa pagina e nelle pagine dei certificati, con il nome del laboratorio e il metodo. La Coratina della scorsa stagione aveva 847 mg/kg di polifenoli totali, misurati con HPLC.",
      },
      {
        question: "Perché aspettare la nuova raccolta invece di comprare adesso?",
        answer: "I polifenoli calano dal giorno in cui l'olio viene estratto. Un olio di raccolta anticipata è al suo apice nei mesi dopo l'estrazione, e per questo ATTIMO vende solo l'ultima raccolta.",
      },
    ],
  },
  closing: {
    h2: "Ricevi in anteprima la raccolta 26/27",
    lead: "Ti scriviamo il giorno in cui aprono gli ordini.",
  },
};

export const NH_CONTENT: Record<string, NewHarvestContent> = { en, de, fr, nl, da, sv, pl, cs, it };

// Per-locale paths. Slugs are ASCII (ø → oe, ö → o), as on the other hubs.
export const NH_SLUGS = {
  en: "/new-harvest",
  de: "/de/neue-ernte-olivenoel",
  fr: "/fr/nouvelle-recolte-huile-olive",
  sv: "/se/ny-skord-olivolja",
  da: "/dk/ny-hoest-olivenolie",
  nl: "/nl/nieuwe-oogst-olijfolie",
  pl: "/pl/nowy-zbior-oliwy",
  cs: "/cz/nova-sklizen-olivoveho-oleje",
  it: "/it/olio-nuovo",
} as const;
export const nhHrefFor = (lang: string) => NH_SLUGS[lang as keyof typeof NH_SLUGS] ?? NH_SLUGS.en;

const NH_ORIGIN = "https://attimo-oil.com";
export const NH_HREFLANGS = [
  ...(["en", "de", "fr", "sv", "da", "nl", "pl", "cs", "it"] as const).map((l) => ({ hreflang: l, href: NH_ORIGIN + NH_SLUGS[l] })),
  { hreflang: "x-default", href: NH_ORIGIN + NH_SLUGS.en },
];
