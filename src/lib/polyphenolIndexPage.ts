// Shared page-level data for /polyphenol-index and its localised variants:
// title, description and JSON-LD built from the collection and the locale's
// content.
import { getIndexEntries, INDEX_EDITION, INDEX_JSON_PATH } from "./polyphenolIndex";
import { INDEX_CONTENT, INDEX_SLUGS, type IndexContent } from "./polyphenolIndexContent";
import { SITE } from "./certificates";

export const INDEX_COVER = "https://cdn.sanity.io/images/25tuybj3/production/3c74c939657a3112cfc7f7c35cc6d7bde550603f-1448x1086.jpg";

export async function buildIndexPage(lang: keyof typeof INDEX_SLUGS) {
  const content: IndexContent = INDEX_CONTENT[lang];
  const { ranked, unranked, all } = await getIndexEntries();
  const canonical = `${SITE}${INDEX_SLUGS[lang]}`;
  const description = content.meta.description.split("{n}").join(String(all.length));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${content.hero.eyebrow}, ${INDEX_EDITION}`,
      description: content.hero.lead,
      url: canonical,
      inLanguage: content.lang,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: ranked.length,
      itemListElement: ranked.map((e) => ({
        "@type": "ListItem",
        position: e.rank,
        name: `${e.brand} ${e.oil}`,
        url: e.source_url,
        description: `${e.compounds} mg/kg oleocanthal + oleacein, total ${e.total} mg/kg (${e.method}), harvest ${e.harvest}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "The Olive Oil Polyphenol Index",
      description,
      url: canonical,
      inLanguage: content.lang,
      license: "https://creativecommons.org/licenses/by/4.0/",
      creator: { "@type": "Organization", name: "ATTIMO", url: SITE },
      distribution: [{ "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${SITE}${INDEX_JSON_PATH}` }],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faq.items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];
  return { content, ranked, unranked, all, canonical, description, jsonLd };
}


// ---------------------------------------------------------------------------
// The redesigned index ("the board"): one ranking per harvest, every figure on
// one scale with the printed figure beside it. English only for now.
import { getStandardIndex, METHOD_NAME, type Est, type Reading, type StdEntry } from "./polyphenolStandard";
import { board, type BoardContent } from "./polyphenolIndexContent/board.en";
import { en as legacyEn } from "./polyphenolIndexContent/en";
import { valueOf, num, INDEX_NEXT } from "./polyphenolIndex";
import type { BoardOil, Fig } from "@/components/IndexScale";

export async function buildBoardPage() {
  const c: BoardContent = board;
  const { harvests, ranked, all } = await getStandardIndex();
  const canonical = `${SITE}${INDEX_SLUGS.en}`;
  const producers = new Set(all.map((e) => e.brand)).size;
  const description = c.meta.description.split("{n}").join(String(producers));

  const mName = (r: Reading) => (r.method === "not stated" ? c.methodNotStated : METHOD_NAME[r.method]);
  const fig = (e: Est | null): Fig | null => (e ? { v: e.value, low: e.low, high: e.high, est: !e.measured } : null);
  const readingText = (r: Reading) => [r.oleocanthal !== null && r.oleacein !== null ? `${num(r.oleocanthal)} + ${num(r.oleacein)}` : null, r.total !== null ? `total ${num(r.total)}` : null].filter(Boolean).join(", ") + ` by ${mName(r)}`;
  const toOil = (e: StdEntry): BoardOil => {
    const cr = e.std.compounds?.from ?? e.readings.find((r) => r.compounds !== null) ?? null;
    const tr = e.std.total?.from ?? e.readings.find((r) => r.total !== null) ?? null;
    const shown = new Set([cr, tr]);
    return {
      id: e.id, harvest: e.harvestKey, brand: e.brand, oil: e.oil, sub: [e.variety, e.origin === "not stated" ? e.country : e.origin].filter(Boolean).join(" · "), country: e.country, variety: e.variety,
      image: e.image, mine: e.mine,
      method: mName(e.primary), methodLine: c.methodLine[e.primary.method], lab: e.lab,
      compounds: fig(e.std.compounds), oleocanthal: e.std.oleocanthal?.value ?? null, oleacein: e.std.oleacein?.value ?? null, total: fig(e.std.total),
      pCompounds: cr?.compounds ?? null, pOleocanthal: cr?.oleocanthal ?? null, pOleacein: cr?.oleacein ?? null, pTotal: tr?.total ?? null, pTotalMethod: tr ? mName(tr) : "",
      also: e.readings.filter((r) => !shown.has(r)).map(readingText),
      harvestNote: e.harvest_note, reportHref: e.reportHref, reportStatus: e.report.status, sourceUrl: e.source_url,
      price: e.price, priceEur500: e.price_eur_500ml, value: e.value_per_100mg, valuePrinted: valueOf({ ...e, compounds: cr?.compounds ?? null }).value_per_100mg,
      regions: e.regions, availability: e.availability, note: c.entryNotes[e.id] ?? legacyEn.entryNotes[e.id] ?? e.note,
    };
  };
  const oils = all.map(toOil);

  // Default view: the newest harvest with enough ranked oils to be a ranking.
  const stated = harvests.filter((h) => h.key !== null);
  const defaultHarvest = (stated.find((h) => h.ranked.length >= 5) ?? [...stated].sort((a, b) => b.ranked.length - a.ranked.length)[0]).key!;
  const est = (e: Est) => `${e.measured ? "" : "~"}${num(e.value)}`;
  const about = (e: Est) => `${e.measured ? "" : "about "}${num(e.value)}`;
  const name = (e: StdEntry) => `${e.brand} ${e.oil}`;
  const fillT = (t: string, vars: Record<string, string | number>) => Object.entries(vars).reduce((acc, [k, v]) => acc.split(`{${k}}`).join(String(v)), t);
  const lead = harvests.find((h) => h.key === defaultHarvest)!;
  const top = lead.ranked[0];
  const answer = fillT(top.lab ? c.hero.answer : c.hero.answerNoLab, { harvest: defaultHarvest, oil: name(top), n: lead.ranked.length, v: about(top.std.total!), method: mName(top.std.total!.from), lab: top.lab ?? "" });
  const fillingH = harvests.find((h) => h.key === INDEX_NEXT && h.key !== defaultHarvest);
  const filling = fillingH ? fillT(c.hero.filling, { harvest: fillingH.key!, n: fillingH.ranked.length + fillingH.unranked.length }) : "";

  const leaders = stated
    .filter((h) => h.ranked.length > 0)
    .map((h) => `In the ${h.key} harvest${h.key === INDEX_NEXT ? " so far" : ""}: ${h.ranked.slice(0, 3).map((e) => `${name(e)} (${est(e.std.total!)} mg/kg)`).join(", ")}.`)
    .join(" ");
  const faq = c.faq.items.map((f) => ({ question: f.question, answer: fillT(f.answer, { leaders }) }));

  const jsonLd = [
    ...stated.filter((h) => h.ranked.length > 0).map((h) => ({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${c.hero.eyebrow}, ${h.key} harvest`,
      url: canonical,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: h.ranked.length,
      itemListElement: h.ranked.map((e) => ({
        "@type": "ListItem",
        position: e.rank,
        name: name(e),
        url: e.source_url,
        description: `${est(e.std.total!)} mg/kg total polyphenols on IOC Method 2${e.std.total!.measured ? "" : ` (printed: ${e.std.total!.from.total} by ${mName(e.std.total!.from)})`}, harvest ${h.key}`,
      })),
    })),
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "The Olive Oil Polyphenol Index",
      description,
      url: canonical,
      license: "https://creativecommons.org/licenses/by/4.0/",
      creator: { "@type": "Organization", name: "ATTIMO", url: SITE },
      distribution: [{ "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${SITE}${INDEX_JSON_PATH}` }],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
  ];
  return { content: c, harvests, ranked, all, oils, defaultHarvest, nextHarvest: INDEX_NEXT, answer, filling, faq, canonical, description, jsonLd };
}
