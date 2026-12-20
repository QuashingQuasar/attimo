import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsCs: LegalDoc = {
  lang: "cs",
  metaTitle: "Obchodní podmínky | ATTIMO výběrový extra panenský olivový olej",
  metaDescription: "Obchodní podmínky ATTIMO: objednávky, ceny, doprava, vrácení, platba a rozhodné právo.",
  title: "Obchodní podmínky",
  updated: "Poslední aktualizace: prosinec 2026",
  sections: [
    { h2: "O ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO je internetový obchod s olivovým olejem provozovaný společností Ablaze Growth Studio CV, registrovanou v Belgii na adrese Gelijkheidstraat 5, 2018 Antverpy (DIČ: BE0732.647.334). Odesláním objednávky nebo používáním našeho webu souhlasíš s těmito podmínkami." },
    ]},
    { h2: "Produkty a ceny", blocks: [
      { kind: "p", text: "Všechny ceny na české verzi našeho webu jsou uvedeny v českých korunách (CZK) a zahrnují DPH. Dbáme na to, aby popisy produktů a ceny byly správné, ale vyhrazujeme si právo opravit chyby. Pokud se chyba v ceně týká tvé objednávky, ozveme se ti dřív, než ji vyřídíme. Fotografie produktů jsou ilustrační; barva a obal se mohou přirozeně lišit." },
    ]},
    { h2: "Objednávky a potvrzení", blocks: [
      { kind: "p", text: "Po odeslání objednávky ti přijde e-mail s potvrzením a podrobnostmi objednávky. Toto potvrzení je závaznou smlouvou mezi tebou a ATTIMO. Vyhrazujeme si právo objednávku odmítnout nebo zrušit při podezření na podvod, při problémech se skladovou zásobou nebo při chybě v ceně. Pokud tvou objednávku zrušíme, vrátíme ti celou částku." },
    ]},
    { h2: "Doprava", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("Aktuálně posíláme do {total} zemí uvedených níže, včetně všech {euCount} členských států EU. Předpokládané doby doručení:", "cs") },
      { kind: "ul", items: termsDeliveryItems("cs") },
      { kind: "p", text: "Doby doručení jsou odhady a mohou se lišit podle místa doručení a možností přepravce. Případné náklady na dopravu vidíš v pokladně dřív, než nákup dokončíš. Riziko ztráty přechází na tebe okamžikem doručení." },
    ]},
    { h2: "Vrácení a reklamace", blocks: [
      { kind: "p", text: "Olivový olej je potravina, a proto se na něj nevztahuje standardní unijní právo odstoupit od smlouvy do 14 dnů." },
      { kind: "p", text: "**Olivový olej zpět nebereme.** Každá lahev je až do odeslání uložena ve tmavém skladu s řízenou teplotou; jakmile ho opustí, nemůže se vrátit na sklad." },
      { kind: "p", text: "Pokud ti objednávka dorazí poškozená nebo vadná:" },
      { kind: "ul", items: ["Ozvi se nám do 14 dnů od převzetí objednávky", "Pošli fotografie poškození na [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "Podle našeho uvážení ti zašleme náhradu nebo vrátíme celou částku"] },
    ]},
    { h2: "Platba", blocks: [
      { kind: "p", text: "Platbu při objednávce bezpečně zpracovává náš externí poskytovatel plateb. Přijímáme platební metody zobrazené na našem webu. Všechny transakce jsou šifrované a údaje o tvé platební kartě nikdy neukládáme." },
    ]},
    { h2: "Omezení odpovědnosti", blocks: [
      { kind: "p", text: "V nejširším rozsahu, který belgické a unijní právo dovoluje, neodpovídá ATTIMO (Ablaze Growth Studio CV) za nepřímé, nahodilé ani následné škody vzniklé v souvislosti s používáním našeho webu nebo produktů. Naše celková odpovědnost je omezena částkou zaplacenou za tvou objednávku. Nic v těchto podmínkách neomezuje tvá zákonná spotřebitelská práva podle belgického nebo unijního práva." },
    ]},
    { h2: "Duševní vlastnictví", blocks: [
      { kind: "p", text: "Veškerý obsah tohoto webu, včetně textů, fotografií, log a grafického designu, je vlastnictvím Ablaze Growth Studio CV a je chráněn autorským právem a právem duševního vlastnictví. Bez našeho předchozího písemného souhlasu ho nesmíš kopírovat, šířit ani jinak používat." },
    ]},
    { h2: "Rozhodné právo", blocks: [
      { kind: "p", text: "Tyto podmínky se řídí belgickým právem a vykládají se v souladu s ním. Veškeré spory vyplývající z těchto podmínek nebo z používání našeho webu spadají do výlučné pravomoci soudů v Antverpách v Belgii, aniž je dotčeno tvé právo jako spotřebitele obrátit se na soud v místě svého bydliště." },
    ]},
    { h2: "Změny těchto podmínek", blocks: [
      { kind: "p", text: "Tyto podmínky můžeme čas od času aktualizovat. Změny zveřejníme na této stránce spolu s novým datem aktualizace. Pokud budeš náš web používat i po zveřejnění změn, souhlasíš s upravenými podmínkami." },
    ]},
    { h2: "Kontakt", blocks: [
      { kind: "p", text: "Máš-li jakékoli otázky k těmto podmínkám, napiš nám:" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Antverpy, Belgie", "DIČ: BE0732.647.334", "E-mail: [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
