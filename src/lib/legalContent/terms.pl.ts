import type { LegalDoc } from "./types";
import { termsDeliveryItems, termsShippingText } from "@/lib/shippingZones";

export const termsPl: LegalDoc = {
  lang: "pl",
  metaTitle: "Regulamin | ATTIMO oliwa z oliwek extra virgin specialty",
  metaDescription: "Regulamin ATTIMO: zamówienia, ceny, wysyłka, zwroty, płatności i prawo właściwe.",
  title: "Regulamin",
  updated: "Ostatnia aktualizacja: grudzień 2026",
  sections: [
    { h2: "O ATTIMO", blocks: [
      { kind: "p", text: "ATTIMO to sklep internetowy z oliwą prowadzony przez Ablaze Growth Studio CV, spółkę zarejestrowaną w Belgii pod adresem Gelijkheidstraat 5, 2018 Antwerpia (VAT: BE0732.647.334). Składając zamówienie lub korzystając z naszej strony, akceptujesz ten regulamin." },
    ]},
    { h2: "Produkty i ceny", blocks: [
      { kind: "p", text: "Wszystkie ceny w polskiej wersji naszej strony są podane w złotych (PLN) i zawierają VAT. Dbamy o to, aby opisy produktów i ceny były prawidłowe, ale zastrzegamy sobie prawo do poprawiania błędów. Jeśli błąd w cenie dotyczy twojego zamówienia, skontaktujemy się z tobą przed jego realizacją. Zdjęcia produktów mają charakter poglądowy; mogą występować naturalne różnice w kolorze i opakowaniu." },
    ]},
    { h2: "Zamówienia i potwierdzenie", blocks: [
      { kind: "p", text: "Po złożeniu zamówienia otrzymasz e-mail z potwierdzeniem i szczegółami zamówienia. To potwierdzenie stanowi wiążącą umowę między tobą a ATTIMO. Zastrzegamy sobie prawo do odmowy lub anulowania zamówienia w przypadku podejrzenia oszustwa, problemów z dostępnością towaru lub błędów w cenie. Jeśli anulujemy twoje zamówienie, zwrócimy ci całą kwotę." },
    ]},
    { h2: "Wysyłka", blocks: [
      // Countries and delivery days come from src/lib/shippingData.ts.
      { kind: "p", text: termsShippingText("Obecnie wysyłamy do {total} krajów wymienionych poniżej, w tym do wszystkich {euCount} państw członkowskich UE. Szacowany czas dostawy:", "pl") },
      { kind: "ul", items: termsDeliveryItems("pl") },
      { kind: "p", text: "Czas dostawy jest szacunkowy i może się różnić w zależności od miejsca dostawy i dostępności przewoźnika. Koszty wysyłki, jeśli występują, widzisz przy kasie, zanim sfinalizujesz zakup. Ryzyko utraty towaru przechodzi na ciebie z chwilą dostawy." },
    ]},
    { h2: "Zwroty i reklamacje", blocks: [
      { kind: "p", text: "Oliwa jest produktem spożywczym, dlatego nie obowiązuje jej standardowe unijne prawo do odstąpienia od umowy w ciągu 14 dni." },
      { kind: "p", text: "**Nie przyjmujemy zwrotów oliwy.** Każda butelka do chwili wysyłki jest przechowywana w ciemnym magazynie z kontrolowaną temperaturą; gdy go opuści, nie może wrócić na stan." },
      { kind: "p", text: "Jeśli twoje zamówienie dotrze uszkodzone lub wadliwe:" },
      { kind: "ul", items: ["Skontaktuj się z nami w ciągu 14 dni od otrzymania zamówienia", "Wyślij zdjęcia uszkodzenia na adres [hello@attimo-oil.com](mailto:hello@attimo-oil.com)", "Według naszego uznania wyślemy produkt zastępczy lub zwrócimy całą kwotę"] },
    ]},
    { h2: "Płatności", blocks: [
      { kind: "p", text: "Płatność jest przetwarzana w bezpieczny sposób przez naszego zewnętrznego dostawcę płatności w momencie składania zamówienia. Akceptujemy metody płatności widoczne na naszej stronie. Wszystkie transakcje są szyfrowane i nigdy nie przechowujemy danych twojej karty płatniczej." },
    ]},
    { h2: "Ograniczenie odpowiedzialności", blocks: [
      { kind: "p", text: "W najszerszym zakresie dozwolonym przez prawo belgijskie i unijne ATTIMO (Ablaze Growth Studio CV) nie ponosi odpowiedzialności za szkody pośrednie, przypadkowe ani wynikowe powstałe w związku z korzystaniem z naszej strony lub produktów. Nasza całkowita odpowiedzialność jest ograniczona do kwoty zapłaconej przez ciebie za zamówienie. Żadne postanowienie tego regulaminu nie ogranicza twoich ustawowych praw konsumenta wynikających z prawa belgijskiego lub unijnego." },
    ]},
    { h2: "Własność intelektualna", blocks: [
      { kind: "p", text: "Wszystkie treści na tej stronie, w tym teksty, zdjęcia, logotypy i projekt graficzny, są własnością Ablaze Growth Studio CV i są chronione prawem autorskim oraz przepisami o własności intelektualnej. Nie możesz ich powielać, rozpowszechniać ani wykorzystywać bez naszej uprzedniej pisemnej zgody." },
    ]},
    { h2: "Prawo właściwe", blocks: [
      { kind: "p", text: "Ten regulamin podlega prawu belgijskiemu i jest interpretowany zgodnie z nim. Wszelkie spory wynikające z tego regulaminu lub z korzystania z naszej strony podlegają wyłącznej jurysdykcji sądów w Antwerpii w Belgii, bez uszczerbku dla twojego prawa jako konsumenta do wniesienia sprawy do sądu właściwego dla twojego miejsca zamieszkania." },
    ]},
    { h2: "Zmiany regulaminu", blocks: [
      { kind: "p", text: "Od czasu do czasu możemy aktualizować ten regulamin. Zmiany publikujemy na tej stronie wraz z nową datą aktualizacji. Dalsze korzystanie z naszej strony po opublikowaniu zmian oznacza akceptację zmienionego regulaminu." },
    ]},
    { h2: "Kontakt", blocks: [
      { kind: "p", text: "Jeśli masz pytania dotyczące tego regulaminu, skontaktuj się z nami:" },
      { kind: "address", lines: ["Ablaze Growth Studio CV", "Gelijkheidstraat 5, 2018 Antwerpia, Belgia", "VAT: BE0732.647.334", "E-mail: [gilles@attimo-oil.com](mailto:gilles@attimo-oil.com)"] },
    ]},
  ],
};
