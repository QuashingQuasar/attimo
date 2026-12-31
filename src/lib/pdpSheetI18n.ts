// The few lines the product page's lab sheet adds around the original lab
// values (whose labels and descriptions come translated from productContent).
export interface SheetStrings {
  polyphenols: string; labValues: string; freshness: string; indexName: string; indexHref: string;
  rank: (r: number, of: number, harvest: string) => string;
  note: (oil: string, method: string) => string;
}
const S: Record<string, SheetStrings> = {
  en: { indexHref: "/polyphenol-index", polyphenols: "Polyphenols", labValues: "Lab values", freshness: "Freshness and quality", indexName: "Polyphenol Index",
    rank: (r, n, h) => `Rank ${r} of ${n} in the ${h} harvest`, note: (o, m) => `${o} polyphenols measured by ${m}.` },
  de: { indexHref: "/de/olivenoel-polyphenol-index", polyphenols: "Polyphenole", labValues: "Laborwerte", freshness: "Frische und Qualität", indexName: "Polyphenol-Index",
    rank: (r, n, h) => `Platz ${r} von ${n}, Ernte ${h}`, note: (o, m) => `${o}: Polyphenole gemessen mit ${m}.` },
  fr: { indexHref: "/fr/index-polyphenols-huile-olive", polyphenols: "Polyphénols", labValues: "Valeurs de laboratoire", freshness: "Fraîcheur et qualité", indexName: "Index des polyphénols",
    rank: (r, n, h) => `${r}${r === 1 ? "er" : "e"} sur ${n}, récolte ${h}`, note: (o, m) => `${o} : polyphénols mesurés par ${m}.` },
  nl: { indexHref: "/nl/olijfolie-polyfenolindex", polyphenols: "Polyfenolen", labValues: "Labwaarden", freshness: "Versheid en kwaliteit", indexName: "Polyfenolindex",
    rank: (r, n, h) => `Plaats ${r} van ${n}, oogst ${h}`, note: (o, m) => `${o}: polyfenolen gemeten met ${m}.` },
  sv: { indexHref: "/se/olivolja-polyfenolindex", polyphenols: "Polyfenoler", labValues: "Labbvärden", freshness: "Färskhet och kvalitet", indexName: "Polyfenolindex",
    rank: (r, n, h) => `Plats ${r} av ${n}, skörd ${h}`, note: (o, m) => `${o}: polyfenoler uppmätta med ${m}.` },
  da: { indexHref: "/dk/olivenolie-polyfenolindeks", polyphenols: "Polyfenoler", labValues: "Laboratorieværdier", freshness: "Friskhed og kvalitet", indexName: "Polyfenolindeks",
    rank: (r, n, h) => `Plads ${r} af ${n}, høst ${h}`, note: (o, m) => `${o}: polyfenoler målt med ${m}.` },
  pl: { indexHref: "/pl/indeks-polifenoli-oliwy", polyphenols: "Polifenole", labValues: "Wyniki laboratoryjne", freshness: "Świeżość i jakość", indexName: "Indeks Polifenoli",
    rank: (r, n, h) => `Miejsce ${r} z ${n}, zbiór ${h}`, note: (o, m) => `${o}: polifenole zmierzone metodą ${m}.` },
  cs: { indexHref: "/cz/index-polyfenolu-olivoveho-oleje", polyphenols: "Polyfenoly", labValues: "Laboratorní hodnoty", freshness: "Čerstvost a kvalita", indexName: "Index polyfenolů",
    rank: (r, n, h) => `${r}. místo z ${n}, sklizeň ${h}`, note: (o, m) => `${o}: polyfenoly změřené metodou ${m}.` },
  it: { indexHref: "/it/indice-polifenoli-olio", polyphenols: "Polifenoli", labValues: "Valori di laboratorio", freshness: "Freschezza e qualità", indexName: "Indice dei polifenoli",
    rank: (r, n, h) => `Posizione ${r} su ${n}, raccolta ${h}`, note: (o, m) => `${o}: polifenoli misurati con ${m}.` },
};
export const sheetStrings = (lang: string): SheetStrings => S[lang] ?? S.en;
