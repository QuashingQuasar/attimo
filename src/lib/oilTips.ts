// Explanations shown on hover (or tap) next to the figures on oil cards and in
// the buying-guide table. English first; other languages are added once the
// English is approved. A language without an entry shows no info buttons.

export type OilTips = {
  label: string; // accessible name of the info button, "{x}" = what it explains
  total: string;
  compounds: string;
  value: string;
  score: string; // "{breakdown}" = the oil's points per check
  scoreLine: string; // one check in the breakdown: "{name}: {got} of {max}"
  scoreHead?: string; // the score column header
  checks: { report: string; delivery: string; method: string; origin: string };
  method: Record<string, string>;
};

export const OIL_TIPS: Record<string, OilTips> = {
  en: {
    label: "What is {x}?",
    total:
      "All the polyphenols the lab counted, in milligrams per kilo of oil. Each test method counts a different set of compounds, so a total only compares with totals from the same method.",
    compounds:
      "Oleocanthal and oleacein added together: the two best-studied polyphenols in olive oil. Oleocanthal causes the peppery catch in your throat. Methods that weigh the molecule itself (IOC Method 2, NMR, mass spectrometry) read both within about 15% of each other. Older HPLC reports can read them lower.",
    value:
      "The price of the bottle divided by the milligrams of oleocanthal and oleacein in it. The lower the figure, the more of the two compounds you get for your money.",
    score:
      "Out of 10, from four checks on what the producer publishes: {breakdown}.",
    scoreLine: "{name} {got} of {max}",
    scoreHead: "Out of 10, from four checks on what the producer publishes: lab report 3 points, delivery 3, test method 2, harvest date and variety 2. Hover over an oil's score to see its points.",
    checks: { report: "Lab report", delivery: "Delivery", method: "Test method", origin: "Harvest date and variety" },
    method: {
      HPLC: "HPLC separates the oil and measures each compound one by one. It reads lower totals than NMR on the same oil.",
      COI: "The International Olive Council's method, a form of HPLC used by accredited food labs. It reads low totals by design.",
      NMR: "NMR counts a long list of phenolic compounds at once, heavy ones included. It reads higher totals than HPLC on the same oil.",
      "LC-MS/MS": "Mass spectrometry: it identifies and measures each compound separately, like HPLC.",
      "Folin-Ciocalteu": "A colour test that estimates all phenolic compounds together. It names no single compound, so it gives no oleocanthal or oleacein figure.",
      "not stated": "The producer doesn't say how the figure was measured.",
    },
  },
  nl: {
    "label": "Wat is {x}?",
    "total": "Alle polyfenolen die het lab telde, in milligram per kilo olie. Elke meetmethode telt een andere reeks stoffen. Een totaal kun je dus alleen vergelijken met totalen van dezelfde methode.",
    "compounds": "Oleocanthal en oleaceïne samengeteld: de twee best onderzochte polyfenolen in olijfolie. Oleocanthal geeft de peperige prikkel in je keel. Labs meten beide op dezelfde manier, dus dit getal kun je ongeacht de meetmethode vergelijken.",
    "value": "De prijs van de fles gedeeld door het aantal milligram oleocanthal en oleaceïne erin. Hoe lager het getal, hoe meer van die twee stoffen je voor je geld krijgt.",
    "score": "Op 10 punten, op basis van vier controles op wat de producent publiceert: {breakdown}.",
    "scoreLine": "{name} {got} van {max}",
    "scoreHead": "Op 10 punten, op basis van vier controles op wat de producent publiceert: labrapport 3 punten, verzending 3, meetmethode 2, oogstdatum en variëteit 2.",
    "checks": {
      "report": "Labrapport",
      "delivery": "Verzending",
      "method": "Meetmethode",
      "origin": "Oogstdatum en variëteit"
    },
    "method": {
      "HPLC": "HPLC scheidt de olie en meet elke stof afzonderlijk. Voor dezelfde olie geeft het lagere totalen dan NMR.",
      "COI": "De methode van de Internationale Olijfolieraad, een vorm van HPLC die geaccrediteerde voedingslabs gebruiken. Door de opzet geeft ze lage totalen.",
      "NMR": "NMR telt een lange lijst fenolische stoffen in één keer, ook de zware. Voor dezelfde olie geeft het hogere totalen dan HPLC.",
      "LC-MS/MS": "Massaspectrometrie: identificeert en meet elke stof afzonderlijk, zoals HPLC.",
      "Folin-Ciocalteu": "Een kleurtest die alle fenolische stoffen samen schat. De test benoemt geen afzonderlijke stoffen, dus er komt geen getal voor oleocanthal of oleaceïne uit.",
      "not stated": "De producent zegt niet hoe het getal gemeten is."
    }
  },
  fr: {
    "label": "Que signifie {x} ?",
    "total": "Tous les polyphénols comptés par le laboratoire, en milligrammes par kilo d'huile. Chaque méthode de mesure compte un ensemble différent de composés : un total ne se compare donc qu'avec des totaux obtenus par la même méthode.",
    "compounds": "L'oléocanthal et l'oléacéine additionnés : les deux polyphénols les mieux étudiés de l'huile d'olive. L'oléocanthal provoque le picotement poivré dans la gorge. Les laboratoires mesurent les deux de la même façon, donc ce chiffre se compare d'une méthode à l'autre.",
    "value": "Le prix de la bouteille divisé par les milligrammes d'oléocanthal et d'oléacéine qu'elle contient. Plus le chiffre est bas, plus vous obtenez de ces deux composés pour votre argent.",
    "score": "Sur 10, d'après quatre vérifications de ce que le producteur publie : {breakdown}.",
    "scoreLine": "{name} {got} sur {max}",
    "scoreHead": "Sur 10, d'après quatre vérifications de ce que le producteur publie : rapport de laboratoire 3 points, livraison 3, méthode de mesure 2, date de récolte et variété 2. Survolez le score d'une huile pour voir ses points.",
    "checks": {
      "report": "Rapport de laboratoire",
      "delivery": "Livraison",
      "method": "Méthode de mesure",
      "origin": "Date de récolte et variété"
    },
    "method": {
      "HPLC": "La HPLC sépare l'huile et mesure chaque composé un par un. Elle donne des totaux plus bas que la NMR pour la même huile.",
      "COI": "La méthode du Conseil oléicole international, une forme de HPLC utilisée par les laboratoires alimentaires accrédités. Elle donne, par construction, des totaux bas.",
      "NMR": "La NMR compte en une fois une longue liste de composés phénoliques, y compris les plus lourds. Elle donne des totaux plus élevés que la HPLC pour la même huile.",
      "LC-MS/MS": "Spectrométrie de masse : elle identifie et mesure chaque composé séparément, comme la HPLC.",
      "Folin-Ciocalteu": "Un test colorimétrique qui estime l'ensemble des composés phénoliques à la fois. Il ne nomme aucun composé en particulier et ne donne donc aucun chiffre d'oléocanthal ou d'oléacéine.",
      "not stated": "Le producteur n'indique pas comment le chiffre a été mesuré."
    }
  },
  de: {
    "label": "Was bedeutet {x}?",
    "total": "Alle Polyphenole, die das Labor gezählt hat, in Milligramm pro Kilo Öl. Jede Messmethode zählt andere Stoffe. Ein Gesamtwert lässt sich deshalb nur mit Gesamtwerten derselben Methode vergleichen.",
    "compounds": "Oleocanthal und Oleacein zusammengezählt: die zwei am besten erforschten Polyphenole im Olivenöl. Oleocanthal sorgt für das pfeffrige Kratzen im Hals. Labore messen beide auf dieselbe Weise, deshalb lässt sich dieser Wert über Messmethoden hinweg vergleichen.",
    "value": "Der Flaschenpreis geteilt durch die Milligramm Oleocanthal und Oleacein darin. Je niedriger der Wert, desto mehr von beiden Stoffen bekommst du für dein Geld.",
    "score": "Von 10 möglichen Punkten, aus vier Prüfungen der Angaben des Herstellers: {breakdown}.",
    "scoreLine": "{name} {got} von {max}",
    "scoreHead": "Von 10 möglichen Punkten, aus vier Prüfungen der Angaben des Herstellers: Laborbericht 3 Punkte, Lieferung 3, Messmethode 2, Erntedatum und Sorte 2.",
    "checks": {
      "report": "Laborbericht",
      "delivery": "Lieferung",
      "method": "Messmethode",
      "origin": "Erntedatum und Sorte"
    },
    "method": {
      "HPLC": "HPLC trennt das Öl auf und misst jeden Stoff einzeln. Für dasselbe Öl liefert sie niedrigere Gesamtwerte als NMR.",
      "COI": "Die Methode des Internationalen Olivenrats, eine Form der HPLC, die akkreditierte Lebensmittellabore verwenden. Ihre Gesamtwerte fallen methodenbedingt niedrig aus.",
      "NMR": "NMR zählt eine lange Liste phenolischer Verbindungen auf einmal, schwere eingeschlossen. Für dasselbe Öl liefert sie höhere Gesamtwerte als HPLC.",
      "LC-MS/MS": "Massenspektrometrie: Sie erkennt und misst jeden Stoff einzeln, wie HPLC.",
      "Folin-Ciocalteu": "Ein Farbtest, der alle phenolischen Verbindungen zusammen schätzt. Er benennt keinen einzelnen Stoff und liefert deshalb keinen Wert für Oleocanthal oder Oleacein.",
      "not stated": "Der Hersteller gibt nicht an, wie der Wert gemessen wurde."
    }
  },
  da: {
    "label": "Hvad er {x}?",
    "total": "Alle de polyfenoler, laboratoriet har talt, i milligram pr. kilo olie. Hver målemetode tæller forskellige stoffer, så en total kan kun sammenlignes med totaler fra samme metode.",
    "compounds": "Oleocanthal og oleacein lagt sammen: de to bedst undersøgte polyfenoler i olivenolie. Oleocanthal giver den pebrede kradsen i halsen. Laboratorier måler begge på samme måde, så tallet kan sammenlignes på tværs af målemetoder.",
    "value": "Flaskens pris divideret med antallet af milligram oleocanthal og oleacein i den. Jo lavere tallet er, jo mere af de to stoffer får du for pengene.",
    "score": "Ud af 10, fra fire tjek af det, producenten offentliggør: {breakdown}.",
    "scoreLine": "{name} {got} af {max}",
    "scoreHead": "Ud af 10, fra fire tjek af det, producenten offentliggør: laboratorierapport 3 point, levering 3, målemetode 2, høstdato og sort 2. Hold musen over en olies score for at se dens point.",
    "checks": {
      "report": "Laboratorierapport",
      "delivery": "Levering",
      "method": "Målemetode",
      "origin": "Høstdato og sort"
    },
    "method": {
      "HPLC": "HPLC adskiller olien og måler hvert stof for sig. Den giver lavere totaler end NMR for den samme olie.",
      "COI": "Det Internationale Olivenråds metode, en form for HPLC, som akkrediterede fødevarelaboratorier bruger. Den er udformet, så den giver lave totaler.",
      "NMR": "NMR tæller en lang liste af fenoliske stoffer på én gang, også de tunge. Den giver højere totaler end HPLC for den samme olie.",
      "LC-MS/MS": "Massespektrometri: den identificerer og måler hvert stof for sig, ligesom HPLC.",
      "Folin-Ciocalteu": "En farvetest, der anslår alle fenoliske stoffer samlet. Den navngiver ikke enkelte stoffer, så den giver intet tal for oleocanthal eller oleacein.",
      "not stated": "Producenten oplyser ikke, hvordan tallet er målt."
    }
  },
  sv: {
    "label": "Vad är {x}?",
    "total": "Alla polyfenoler som labbet räknade, i milligram per kilo olja. Varje testmetod räknar en annan uppsättning ämnen, så en total går bara att jämföra med totaler från samma metod.",
    "compounds": "Oleocanthal och oleacein sammanlagt: de två mest studerade polyfenolerna i olivolja. Oleocanthal ger det peppriga stinget i halsen. Labb mäter båda på samma sätt, så värdet går att jämföra mellan testmetoder.",
    "value": "Flaskans pris delat med antalet milligram oleocanthal och oleacein i den. Ju lägre värde, desto mer av de två ämnena får du för pengarna.",
    "score": "Av 10, utifrån fyra kontroller av vad producenten publicerar: {breakdown}.",
    "scoreLine": "{name} {got} av {max}",
    "scoreHead": "Av 10, utifrån fyra kontroller av vad producenten publicerar: labbrapport 3 poäng, leverans 3, testmetod 2, skördedatum och sort 2.",
    "checks": {
      "report": "Labbrapport",
      "delivery": "Leverans",
      "method": "Testmetod",
      "origin": "Skördedatum och sort"
    },
    "method": {
      "HPLC": "HPLC separerar oljan och mäter varje ämne för sig. Den ger lägre totaler än NMR på samma olja.",
      "COI": "Internationella olivrådets metod, en form av HPLC som används av ackrediterade livsmedelslabb. Den ger låga totaler till följd av hur den är utformad.",
      "NMR": "NMR räknar en lång lista fenoliska ämnen på en gång, tunga ämnen inräknade. Den ger högre totaler än HPLC på samma olja.",
      "LC-MS/MS": "Masspektrometri. Den identifierar och mäter varje ämne för sig, som HPLC.",
      "Folin-Ciocalteu": "Ett färgtest som uppskattar alla fenoliska ämnen tillsammans. Det namnger inget enskilt ämne, så det ger inget värde för oleocanthal eller oleacein.",
      "not stated": "Producenten anger inte hur värdet mättes."
    }
  },
  pl: {
    label: "Co oznacza {x}?",
    total:
      "Wszystkie polifenole policzone przez laboratorium, w miligramach na kilogram oliwy. Każda metoda badania liczy inny zestaw związków, więc sumę można porównywać tylko z sumami uzyskanymi tą samą metodą.",
    compounds:
      "Oleokantal i oleaceina razem: dwa najlepiej zbadane polifenole w oliwie. Oleokantal odpowiada za pieprzne drapanie w gardle. Metody, które mierzą samą cząsteczkę (metoda IOC 2, NMR, spektrometria mas), dają dla obu związków wyniki różniące się najwyżej o około 15%. Starsze raporty HPLC mogą pokazywać niższe wartości.",
    value:
      "Cena butelki podzielona przez liczbę miligramów oleokantalu i oleaceiny w niej. Im niższa liczba, tym więcej tych dwóch związków dostajesz za swoje pieniądze.",
    score:
      "Na 10 punktów, z czterech kryteriów oceniających to, co publikuje producent: {breakdown}.",
    scoreLine: "{name} {got} z {max}",
    scoreHead: "Na 10 punktów, z czterech kryteriów oceniających to, co publikuje producent: raport z laboratorium 3 punkty, dostawa 3, metoda badania 2, data zbioru i odmiana 2. Najedź na wynik oliwy, żeby zobaczyć jej punkty.",
    checks: { report: "Raport z laboratorium", delivery: "Dostawa", method: "Metoda badania", origin: "Data zbioru i odmiana" },
    method: {
      HPLC: "HPLC rozdziela oliwę i mierzy każdy związek osobno. Dla tej samej oliwy daje niższe sumy niż NMR.",
      COI: "Metoda Międzynarodowej Rady ds. Oliwy z Oliwek, odmiana HPLC stosowana przez akredytowane laboratoria żywności. Z założenia daje niskie sumy.",
      NMR: "NMR liczy naraz długą listę związków fenolowych, także tych ciężkich. Dla tej samej oliwy daje wyższe sumy niż HPLC.",
      "LC-MS/MS": "Spektrometria mas: identyfikuje i mierzy każdy związek osobno, podobnie jak HPLC.",
      "Folin-Ciocalteu": "Test barwny, który szacuje wszystkie związki fenolowe łącznie. Nie wskazuje żadnego pojedynczego związku, więc nie podaje wartości oleokantalu ani oleaceiny.",
      "not stated": "Producent nie podaje, jak zmierzono tę wartość.",
    },
  },
  cs: {
    label: "Co je {x}?",
    total:
      "Všechny polyfenoly, které laboratoř napočítala, v miligramech na kilogram oleje. Každá metoda měření počítá jinou sadu látek, takže součet můžeš porovnávat jen se součty změřenými stejnou metodou.",
    compounds:
      "Oleokantal a oleacein dohromady: dva nejlépe prozkoumané polyfenoly v olivovém oleji. Oleokantal způsobuje pepřové škrábání v krku. Metody, které měří samotnou molekulu (metoda IOC 2, NMR, hmotnostní spektrometrie), naměří u obou látek hodnoty, které se liší nejvýš asi o 15 %. Starší rozbory HPLC mohou ukazovat nižší hodnoty.",
    value:
      "Cena lahve vydělená počtem miligramů oleokantalu a oleaceinu v ní. Čím nižší číslo, tím víc těchto dvou látek za své peníze dostaneš.",
    score:
      "Z 10 bodů, podle čtyř kontrol toho, co výrobce zveřejňuje: {breakdown}.",
    scoreLine: "{name} {got} z {max}",
    scoreHead: "Z 10 bodů, podle čtyř kontrol toho, co výrobce zveřejňuje: laboratorní rozbor 3 body, doručení 3, metoda měření 2, datum sklizně a odrůda 2. Najeď myší na skóre oleje a uvidíš jeho body.",
    checks: { report: "Laboratorní rozbor", delivery: "Doručení", method: "Metoda měření", origin: "Datum sklizně a odrůda" },
    method: {
      HPLC: "HPLC rozdělí olej na složky a měří každou látku zvlášť. U stejného oleje dává nižší součty než NMR.",
      COI: "Metoda Mezinárodní olivářské rady, forma HPLC, kterou používají akreditované potravinářské laboratoře. Už svým nastavením dává nízké součty.",
      NMR: "NMR spočítá najednou dlouhý seznam fenolických látek, včetně těch těžkých. U stejného oleje dává vyšší součty než HPLC.",
      "LC-MS/MS": "Hmotnostní spektrometrie: identifikuje a měří každou látku zvlášť, podobně jako HPLC.",
      "Folin-Ciocalteu": "Barevný test, který odhaduje všechny fenolické látky dohromady. Neurčuje žádnou jednotlivou látku, takže neudává hodnotu oleokantalu ani oleaceinu.",
      "not stated": "Výrobce neuvádí, jak hodnotu změřil.",
    },
  },
  it: {
    label: "Che cosa significa {x}?",
    total:
      "Tutti i polifenoli conteggiati dal laboratorio, in milligrammi per chilo di olio. Ogni metodo di analisi conteggia un insieme diverso di composti, quindi un totale si confronta solo con totali ottenuti con lo stesso metodo.",
    compounds:
      "Oleocantale e oleaceina sommati: i due polifenoli più studiati dell'olio di oliva. L'oleocantale provoca il pizzicore in gola. I metodi che pesano la molecola stessa (IOC Method 2, NMR, spettrometria di massa) danno per entrambi valori che differiscono tra loro di circa il 15% al massimo. I certificati HPLC meno recenti possono dare valori più bassi.",
    value:
      "Il prezzo della bottiglia diviso per i milligrammi di oleocantale e oleaceina che contiene. Più basso è il valore, più ottieni di questi due composti per quello che spendi.",
    score:
      "Punteggio su 10, in base a quattro verifiche su ciò che il produttore pubblica: {breakdown}.",
    scoreLine: "{name} {got} su {max}",
    scoreHead: "Punteggio su 10, in base a quattro verifiche su ciò che il produttore pubblica: analisi di laboratorio 3 punti, consegna 3, metodo di analisi 2, data di raccolta e varietà 2. Passa il cursore sul punteggio di un olio per vederne i punti.",
    checks: { report: "Analisi di laboratorio", delivery: "Consegna", method: "Metodo di analisi", origin: "Data di raccolta e varietà" },
    method: {
      HPLC: "L'HPLC separa i componenti dell'olio e misura i composti uno per uno. Sullo stesso olio dà totali più bassi dell'NMR.",
      COI: "Il metodo del Consiglio oleicolo internazionale, una forma di HPLC usata dai laboratori alimentari accreditati. Per come è costruito dà totali bassi.",
      NMR: "L'NMR conteggia in una sola volta un lungo elenco di composti fenolici, compresi quelli pesanti. Sullo stesso olio dà totali più alti dell'HPLC.",
      "LC-MS/MS": "Spettrometria di massa: identifica e misura ogni composto separatamente, come l'HPLC.",
      "Folin-Ciocalteu": "Un test colorimetrico che stima tutti i composti fenolici insieme. Non distingue i singoli composti, quindi non dà valori per oleocantale e oleaceina.",
      "not stated": "Il produttore non indica come è stato misurato il valore.",
    },
  },
};

export const tipsFor = (lang: string): OilTips | null => OIL_TIPS[lang] ?? null;
