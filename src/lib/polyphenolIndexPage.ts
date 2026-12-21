// Shared page-level data for /polyphenol-index and its localised variants:
// title, description and JSON-LD built from the collection and the locale's
// content.
import { getIndexEntries, INDEX_JSON_PATH } from "./polyphenolIndex";
import { tr } from "./dataI18n";
import { INDEX_CONTENT, INDEX_SLUGS, type IndexContent } from "./polyphenolIndexContent";
import { SITE } from "./certificates";
import { SCORE_WEIGHTS } from "./polyphenolScore";

export const INDEX_COVER = "https://cdn.sanity.io/images/25tuybj3/production/3c74c939657a3112cfc7f7c35cc6d7bde550603f-1448x1086.jpg";

// An unstated harvest year, in the page language.
const NOT_STATED: Record<string, string> = { en: "not stated", de: "nicht angegeben", fr: "non indiquée", sv: "ej angiven", da: "ikke oplyst", nl: "niet vermeld", pl: "nie podano", cs: "neuvedeno" };

export async function buildIndexPage(lang: keyof typeof INDEX_SLUGS) {
  const content: IndexContent = INDEX_CONTENT[lang];
  // Each oil at its newest published harvest, like the buying guides and the hub.
  const raw = await getIndexEntries({ latest: true });
  // Data-file text (variety, origin, price lines, notes…) in the page language.
  const loc = <E extends (typeof raw.all)[number]>(e: E): E => ({
    ...e,
    variety: tr(e.variety, lang), origin: tr(e.origin, lang), country: tr(e.country, lang),
    harvest: e.harvest === "not stated" ? (NOT_STATED[lang] ?? e.harvest) : e.harvest,
    harvest_note: tr(e.harvest_note, lang), price: tr(e.price, lang), availability: tr(e.availability, lang),
    also: tr(e.also, lang), note: tr(e.note, lang),
    total_secondary: e.total_secondary ? { ...e.total_secondary, note: tr(e.total_secondary.note, lang) } : e.total_secondary,
  });
  const ranked = raw.ranked.map(loc), unranked = raw.unranked.map(loc), all = raw.all.map(loc);
  const canonical = `${SITE}${INDEX_SLUGS[lang]}`;
  const description = content.meta.description.split("{n}").join(String(all.length));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${content.hero.eyebrow}, ${content.hero.edition}`,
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
import { getStandardIndex, METHOD_NAME, CONVERSION, type Est, type Reading, type StdEntry } from "./polyphenolStandard";
import { board, type BoardContent } from "./polyphenolIndexContent/board.en";
import { en as legacyEn } from "./polyphenolIndexContent/en";
import { valueOf, num, INDEX_NEXT, INDEX_MODIFIED } from "./polyphenolIndex";
import type { BoardOil, Fig } from "@/components/IndexGallery";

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
    // Oleocanthal and oleacein from a method that weighs the molecule itself (NMR, mass spectrometry) convert at
    // x1: the lab's own figure is shown as printed, unrounded and without ~.
    const cf = cr ? CONVERSION[cr.method] : null;
    const asPrinted = !!(cr && cf?.oleocanthal?.mid === 1 && cf?.oleacein?.mid === 1 && cr.oleocanthal !== null && cr.oleacein !== null && e.std.compounds && !e.std.compounds.measured);
    return {
      id: e.id, slug: e.supersedes ?? e.id, harvest: e.harvestKey, brand: e.brand, oil: e.oil, sub: [e.variety, e.origin === "not stated" ? e.country : e.origin].filter(Boolean).join(" · "), country: e.country, variety: e.variety,
      image: e.image, mine: e.mine,
      method: mName(e.primary), methodLine: c.methodLine[e.primary.method], lab: e.lab,
      compounds: asPrinted ? { ...fig(e.std.compounds)!, v: cr!.oleocanthal! + cr!.oleacein!, est: false } : fig(e.std.compounds), oleocanthal: asPrinted ? cr!.oleocanthal : e.std.oleocanthal?.value ?? null, oleacein: asPrinted ? cr!.oleacein : e.std.oleacein?.value ?? null, total: fig(e.std.total),
      pCompounds: cr?.compounds ?? null, pOleocanthal: cr?.oleocanthal ?? null, pOleacein: cr?.oleacein ?? null, pTotal: tr?.total ?? null, pTotalMethod: tr ? mName(tr) : "",
      also: e.readings.filter((r) => !shown.has(r)).map(readingText),
      harvestNote: e.harvest_note, reportHref: e.reportHref, reportStatus: e.report.status, sourceUrl: e.source_url,
      price: e.price, priceEur500: e.price_eur_500ml, value: e.value_per_100mg, valuePrinted: valueOf({ ...e, compounds: cr?.compounds ?? null }).value_per_100mg,
      regions: e.regions, availability: e.availability, note: c.entryNotes[e.id] ?? legacyEn.entryNotes[e.id] ?? e.note,
      rank: e.rank, of: harvests.find((h) => h.key === e.harvestKey)?.ranked.length ?? 0,
      score: e.score,
      verified: e.verified,
      scoreInputs: { pair: e.pairShown, quality: e.quality as BoardOil["scoreInputs"]["quality"], proofAssumed: e.proof?.assumed ?? false, lot: e.proof?.lot_on_report ?? null },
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
  // The quotable answer: the top-scored oil of a harvest, its score and its total with how it was arrived at.
  const topLine = (h: (typeof harvests)[number]) => {
    const onScale = [...h.ranked, ...h.unscored];
    const most = [...onScale].sort((a, b) => b.std.total!.value - a.std.total!.value)[0], t = most.std.total!;
    const from = fillT(t.measured ? c.hero.fromMeasured : c.hero.fromEstimated, { method: mName(t.from) });
    const first = fillT(c.hero.answer, { harvest: h.key ?? "", oil: name(most), n: onScale.length, v: about(t), from });
    const top = h.ranked[0];
    if (!top) return first;
    return `${first} ${top.id === most.id ? fillT(c.hero.answerScoreSame, { score: top.score!.display }) : fillT(c.hero.answerScore, { oil: name(top), score: top.score!.display })}`;
  };
  const answer = topLine(lead);
  const fillingH = harvests.find((h) => h.key === INDEX_NEXT && h.key !== defaultHarvest);
  const filling = fillingH ? fillT(c.hero.filling, { harvest: fillingH.key!, n: fillingH.ranked.length + fillingH.unscored.length + fillingH.unranked.length }) : "";

  // Highest totals per harvest (the FAQ answers on polyphenol content, so it orders by total).
  const leaders = stated
    .filter((h) => h.ranked.length + h.unscored.length > 0)
    .map((h) => `in the ${h.key} harvest${h.key === INDEX_NEXT ? " so far" : ""}, ${[...h.ranked, ...h.unscored].sort((a, b) => b.std.total!.value - a.std.total!.value).slice(0, 3).map((e) => `${name(e)} (${est(e.std.total!)} mg/kg)`).join(", ")}`)
    .join("; ") + ".";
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
        description: `Index score ${e.score!.display} of 100; ${est(e.std.total!)} mg/kg total polyphenols on IOC Method 2${e.std.total!.measured ? "" : ` (printed: ${e.std.total!.from.total} by ${mName(e.std.total!.from)})`}, harvest ${h.key}`,
      })),
    })),
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "The Olive Oil Polyphenol Index",
      description,
      url: canonical,
      dateModified: INDEX_MODIFIED,
      temporalCoverage: (() => { const ys = stated.map((h) => Number(h.key!.slice(0, 4))); return `${Math.min(...ys)}-10/${Math.max(...ys) + 1}-09`; })(),
      measurementTechnique: ["IOC Method 2 (COI/T.20/Doc. No 29/Rev. 2)", "NMR", "LC-MS/MS", "IOC Method 1"],
      variableMeasured: [
        { "@type": "PropertyValue", name: "Total polyphenols, on IOC Method 2", unitText: "mg/kg" },
        { "@type": "PropertyValue", name: "Oleocanthal", unitText: "mg/kg" },
        { "@type": "PropertyValue", name: "Oleacein", unitText: "mg/kg" },
        { "@type": "PropertyValue", name: "Polyphenol Index score", minValue: 50, maxValue: 100 },
        { "@type": "PropertyValue", name: "Free acidity, peroxide value, K232, K268" },
      ],
      license: "https://creativecommons.org/licenses/by/4.0/",
      creator: { "@type": "Organization", name: "ATTIMO", url: SITE },
      distribution: [{ "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${SITE}${INDEX_JSON_PATH}` }],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
  ];
  // ── Addresses ──────────────────────────────────────────────────────────
  // Every harvest and every oil has its own page, so each fact has an address
  // an assistant can cite: the page's own sentence, title and structured data.
  // The same component renders all of them and moves between them in place.
  const hSlug = (h: string | null) => (h ? h.replace("/", "-") : "not-stated");
  const hName = (h: string | null) => (h ? `${h} harvest` : "harvest not stated");
  type State = { path: string; harvest: string | null; oilId: string | null; title: string; h1: string; sentence: string; description: string; jsonLd: Record<string, unknown>[] };
  const states: State[] = [];
  const list = (h: (typeof harvests)[number]) => ({
    "@context": "https://schema.org", "@type": "ItemList", name: `${c.hero.eyebrow}, ${hName(h.key)}, ranked by Index score`, url: `${canonical}/${hSlug(h.key)}`,
    itemListOrder: "https://schema.org/ItemListOrderDescending", numberOfItems: h.ranked.length,
    itemListElement: h.ranked.map((e) => ({ "@type": "ListItem", position: e.rank, name: name(e), description: `Index score ${e.score!.display} of 100; ${est(e.std.total!)} mg/kg total polyphenols on IOC Method 2${e.std.total!.measured ? "" : ` (printed: ${e.std.total!.from.total} by ${mName(e.std.total!.from)})`}` })),
  });
  const harvestSentence = (h: (typeof harvests)[number]) => {
    if (!h.ranked[0]) return h.unscored.length
      ? `${h.unscored.length} ${h.unscored.length === 1 ? "oil" : "oils"} in the ${hName(h.key)} publish a polyphenol figure on the scale and no lab report, so none has a score yet.`
      : `${h.unranked.length} oils in this group publish a polyphenol figure that cannot be placed on the scale, because no harvest or no lab method is stated.`;
    return topLine(h);
  };
  for (const h of harvests) {
    const sentence = harvestSentence(h);
    states.push({ path: hSlug(h.key), harvest: h.key, oilId: null, title: `Olive oils ranked by polyphenols, ${hName(h.key)} | Polyphenol Index`, h1: h.key ? `Olive oils ranked by polyphenols: ${h.key} harvest` : "Olive oils with a polyphenol figure and no stated harvest", sentence, description: sentence, jsonLd: [list(h)] });
    for (const e of [...h.ranked, ...h.unscored, ...h.unranked]) {
      const t = e.std.total, cmp = e.std.compounds;
      const where = e.lab ? ` (${e.lab})` : "";
      const rankLine = e.rank && e.score
        ? ` Its Index score is ${e.score.display} of 100, rank ${e.rank} of ${h.ranked.length} in the ${hName(h.key)} of the Polyphenol Index.`
        : t ? " It has no Index score because no lab report is public." : " It is listed without a rank.";
      const total = !t
        ? e.total !== null
          ? `${name(e)} publishes ${num(e.total)} mg/kg of polyphenols (${mName(e.primary)}). That figure cannot be placed on the scale.`
          : `${name(e)} publishes no total polyphenol figure.`
        : t.measured
          ? `${name(e)} of the ${hName(h.key)} holds ${num(t.value)} mg/kg of polyphenols, measured by ${mName(t.from)}${where}.`
          : `${name(e)} of the ${hName(h.key)} holds about ${num(t.value)} mg/kg of polyphenols on IOC Method 2, estimated from the ${num(t.from.total!)} mg/kg its lab printed by ${mName(t.from)}${where}.`;
      const comp = cmp ? ` Its oleocanthal + oleacein: ${cmp.measured ? "" : "about "}${num(cmp.value)} mg/kg.` : "";
      const sentence = `${total}${rankLine}${comp}`;
      const props = [
        e.score ? { "@type": "PropertyValue", name: "Polyphenol Index score", value: e.score.display, minValue: 50, maxValue: 100, description: `Oleocanthal + oleacein ${e.score.parts.pair} of ${SCORE_WEIGHTS.pair}, total polyphenols ${e.score.parts.total} of ${SCORE_WEIGHTS.total}, report ${e.score.parts.proof} of ${SCORE_WEIGHTS.proof}; raw ${e.score.raw} of 100` } : null,
        t ? { "@type": "PropertyValue", name: "Total polyphenols, on IOC Method 2", value: t.value, unitText: "mg/kg", ...(t.measured ? {} : { minValue: t.low, maxValue: t.high, description: `Estimated from ${t.from.total} mg/kg printed by ${mName(t.from)}` }) } : null,
        cmp ? { "@type": "PropertyValue", name: "Oleocanthal + oleacein, on IOC Method 2", value: cmp.value, unitText: "mg/kg", ...(cmp.measured ? {} : { minValue: cmp.low, maxValue: cmp.high }) } : null,
        ...e.readings.flatMap((r) => [
          r.total !== null ? { "@type": "PropertyValue", name: "Total polyphenols, as printed", value: r.total, unitText: "mg/kg", measurementTechnique: mName(r) } : null,
          r.oleocanthal !== null ? { "@type": "PropertyValue", name: "Oleocanthal, as printed", value: r.oleocanthal, unitText: "mg/kg", measurementTechnique: mName(r) } : null,
          r.oleacein !== null ? { "@type": "PropertyValue", name: "Oleacein, as printed", value: r.oleacein, unitText: "mg/kg", measurementTechnique: mName(r) } : null,
        ]),
      ].filter(Boolean);
      states.push({
        path: `${hSlug(h.key)}/${e.supersedes ?? e.id}`, harvest: h.key, oilId: e.id,
        title: `${name(e)}, ${hName(h.key)}: ${t ? `${est(t)} mg/kg polyphenols` : "polyphenol figures"} | Polyphenol Index`,
        h1: `${name(e)}, ${hName(h.key)}`, sentence, description: sentence,
        jsonLd: [{ "@context": "https://schema.org", "@type": "Product", name: name(e), brand: { "@type": "Brand", name: e.brand }, category: "Extra virgin olive oil", url: e.source_url, additionalProperty: props }],
      });
    }
  }
  const dh = harvests.find((h) => h.key === defaultHarvest)!;
  states.unshift({ path: "", harvest: defaultHarvest, oilId: null, title: c.meta.title, h1: c.hero.h1, sentence: `${answer} ${filling}`.trim(), description, jsonLd: [list(dh), ...stated.filter((h) => h !== dh && h.ranked.length > 0).map(list), ...jsonLd.filter((j) => (j as { "@type": string })["@type"] !== "ItemList")] });

  return { content: c, harvests, ranked, all, oils, defaultHarvest, nextHarvest: INDEX_NEXT, answer, filling, faq, canonical, description, jsonLd, states };
}
