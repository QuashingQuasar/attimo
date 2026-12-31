// Page-level data for /polyphenol-index and its seven language versions:
// titles, sentences, the board's oils and JSON-LD, built from the collection
// and the language's BoardLocale.
import { tr } from "./dataI18n";
import { INDEX_CONTENT, INDEX_SLUGS } from "./polyphenolIndexContent";
import { SITE, certBuyHref } from "./certificates";
import { certHrefFor } from "./certificatesContent";
import { DEFAULT_LOCALE, LOCALES, formatPrice, localizeHref } from "./i18n/config";
import { SCORE_WEIGHTS } from "./polyphenolScore";

export const INDEX_COVER = "https://cdn.sanity.io/images/25tuybj3/production/3c74c939657a3112cfc7f7c35cc6d7bde550603f-1448x1086.jpg";

// ---------------------------------------------------------------------------
// The redesigned index ("the board"): one ranking per harvest, every figure on
// one scale with the printed figure beside it. One build per language: every
// string comes from the language's BoardLocale, every number is formatted for
// it, and data-file text (variety, origin, notes…) goes through tr().
import { getStandardIndex, CONVERSION, type Est, type Reading, type StdEntry } from "./polyphenolStandard";
import { boardLocale } from "./polyphenolIndexContent/boards";
import type { BoardLocale } from "./polyphenolIndexContent/boardLocale";
import { valueOf, INDEX_NEXT, INDEX_MODIFIED } from "./polyphenolIndex";
import { fmtInt, fill as fillT, plural } from "./indexFormat";
import type { BoardOil, Fig } from "@/components/IndexGallery";

export type BoardLang = keyof typeof INDEX_SLUGS;

// ATTIMO's own 26/27 oils on a euro language version whose country has its own
// price list (Italy): the price that country pays, so the Index, the product
// pages and the checkout agree. Null everywhere else: the entry's own price.
const OWN_OILS: Record<string, "coratina" | "peranzana" | "picual"> = {
  "attimo-coratina-2627": "coratina", "attimo-peranzana-2627": "peranzana", "attimo-picual-2627": "picual",
};
function ownMarketPrice(id: string, lang: string): { text: string; eur: number; ratio: number } | null {
  const locale = LOCALES.find((l) => l.lang === lang);
  const oil = OWN_OILS[id];
  if (!locale || !oil || locale.currency.code !== "EUR") return null;
  const eur = locale.prices[oil], base = DEFAULT_LOCALE.prices[oil];
  return eur === base ? null : { text: `${formatPrice(eur, locale)} / 500 ml`, eur, ratio: eur / base };
}

// ATTIMO's own entries point at its English pages (certificate, product, new
// harvest): give each language its own version. Other brands' links stay as is.
function ownLinks(e: StdEntry, lang: string): { reportHref: string; sourceUrl: string } {
  const locale = LOCALES.find((l) => l.lang === lang) ?? DEFAULT_LOCALE;
  const cert = e.reportHref.match(/^\/certificates\/([^/]+)$/)?.[1];
  return {
    reportHref: cert ? certHrefFor(lang, cert) : e.reportHref,
    sourceUrl: e.source_url.startsWith(`${SITE}/`) ? `${SITE}${certBuyHref(e.source_url.slice(SITE.length), locale)}` : e.source_url,
  };
}

export async function buildBoardPage(lang: BoardLang = "en") {
  const L: BoardLocale = boardLocale(lang);
  const c = L, U = L.ui, B = U.build;
  const { harvests, ranked, all } = await getStandardIndex();
  const canonical = `${SITE}${INDEX_SLUGS[lang]}`;
  const producers = new Set(all.map((e) => e.brand)).size;
  const description = c.meta.description.split("{n}").join(String(producers));
  const num = (v: number) => fmtInt(v, lang);
  // Notes written for the old index page, in this language (the board falls back to them).
  const legacyNotes = INDEX_CONTENT[lang]?.entryNotes ?? {};
  const ns = (s: string | null | undefined) => (s && s.trim() === "not stated" ? U.notStated : tr(s ?? null, lang));

  const mName = (r: Reading) => (r.method === "not stated" ? c.methodNotStated : U.methodNames[r.method]);
  const fig = (e: Est | null): Fig | null => (e ? { v: e.value, low: e.low, high: e.high, est: !e.measured } : null);
  const readingText = (r: Reading) => fillT(B.readingBy, { figs: [r.oleocanthal !== null && r.oleacein !== null ? `${num(r.oleocanthal)} + ${num(r.oleacein)}` : null, r.total !== null ? fillT(B.readingTotal, { v: num(r.total) }) : null].filter(Boolean).join(", "), m: mName(r) });
  const toOil = (e: StdEntry): BoardOil => {
    const cr = e.std.compounds?.from ?? e.readings.find((r) => r.compounds !== null) ?? null;
    const tr0 = e.std.total?.from ?? e.readings.find((r) => r.total !== null) ?? null;
    const shown = new Set([cr, tr0]);
    // Oleocanthal and oleacein from a method that weighs the molecule itself (NMR, mass spectrometry) convert at
    // x1: the lab's own figure is shown as printed, unrounded and without ~.
    const cf = cr ? CONVERSION[cr.method] : null;
    const asPrinted = !!(cr && cf?.oleocanthal?.mid === 1 && cf?.oleacein?.mid === 1 && cr.oleocanthal !== null && cr.oleacein !== null && e.std.compounds && !e.std.compounds.measured);
    const variety = ns(e.variety), origin = ns(e.origin), country = ns(e.country);
    const own = ownMarketPrice(e.id, lang);
    const perMarket = (v: number | null) => (v !== null && own ? Math.round(v * own.ratio * 100) / 100 : v);
    return {
      id: e.id, slug: e.supersedes ?? e.id, harvest: e.harvestKey, brand: e.brand, oil: e.oil, sub: [variety, e.origin === "not stated" ? country : origin].filter(Boolean).join(" · "), country, variety,
      image: e.image, mine: e.mine,
      method: mName(e.primary), methodLine: c.methodLine[e.primary.method], lab: e.lab,
      compounds: asPrinted ? { ...fig(e.std.compounds)!, v: cr!.oleocanthal! + cr!.oleacein!, est: false } : fig(e.std.compounds), oleocanthal: asPrinted ? cr!.oleocanthal : e.std.oleocanthal?.value ?? null, oleacein: asPrinted ? cr!.oleacein : e.std.oleacein?.value ?? null, total: fig(e.std.total),
      pCompounds: cr?.compounds ?? null, pOleocanthal: cr?.oleocanthal ?? null, pOleacein: cr?.oleacein ?? null, pTotal: tr0?.total ?? null, pTotalMethod: tr0 ? mName(tr0) : "",
      also: e.readings.filter((r) => !shown.has(r)).map(readingText),
      harvestNote: tr(e.harvest_note, lang), ...ownLinks(e, lang), reportStatus: e.report.status,
      price: own?.text ?? tr(e.price, lang), priceEur500: own?.eur ?? e.price_eur_500ml, value: perMarket(e.value_per_100mg), valuePrinted: perMarket(valueOf({ ...e, compounds: cr?.compounds ?? null }).value_per_100mg),
      regions: e.regions, availability: tr(e.availability, lang), note: c.entryNotes[e.id] ?? legacyNotes[e.id] ?? tr(e.note, lang),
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
  const about = (e: Est) => (e.measured ? num(e.value) : fillT(B.about, { v: num(e.value) }));
  const name = (e: StdEntry) => `${e.brand} ${e.oil}`;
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
    .map((h) => fillT(B.leadersHarvest, { h: h.key!, soFar: h.key === INDEX_NEXT ? B.soFar : "", list: [...h.ranked, ...h.unscored].sort((a, b) => b.std.total!.value - a.std.total!.value).slice(0, 3).map((e) => fillT(B.leaderItem, { name: name(e), v: est(e.std.total!) })).join(", ") }))
    .join("; ") + ".";
  const faq = c.faq.items.map((f) => ({ question: f.question, answer: fillT(f.answer, { leaders }) }));

  const printed = (e: StdEntry) => (e.std.total!.measured ? "" : fillT(B.printed, { v: e.std.total!.from.total!, m: mName(e.std.total!.from) }));
  const itemDesc = (e: StdEntry) => fillT(B.itemDescription, { score: e.score!.display, v: est(e.std.total!), printed: printed(e) });
  const jsonLd = [
    ...stated.filter((h) => h.ranked.length > 0).map((h) => ({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: fillT(B.rootListName, { eyebrow: c.hero.eyebrow, h: h.key! }),
      url: canonical,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: h.ranked.length,
      itemListElement: h.ranked.map((e) => ({
        "@type": "ListItem",
        position: e.rank,
        name: name(e),
        url: e.source_url,
        description: `${itemDesc(e)}${fillT(B.itemHarvest, { h: h.key! })}`,
      })),
    })),
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: B.datasetName,
      description,
      url: canonical,
      dateModified: INDEX_MODIFIED,
      temporalCoverage: (() => { const ys = stated.map((h) => Number(h.key!.slice(0, 4))); return `${Math.min(...ys)}-10/${Math.max(...ys) + 1}-09`; })(),
      measurementTechnique: ["IOC Method 2 (COI/T.20/Doc. No 29/Rev. 2)", "NMR", "LC-MS/MS", "IOC Method 1"],
      variableMeasured: [
        { "@type": "PropertyValue", name: B.variables.total, unitText: "mg/kg" },
        { "@type": "PropertyValue", name: B.variables.oleocanthal, unitText: "mg/kg" },
        { "@type": "PropertyValue", name: B.variables.oleacein, unitText: "mg/kg" },
        { "@type": "PropertyValue", name: B.variables.score, minValue: 50, maxValue: 100 },
        { "@type": "PropertyValue", name: B.variables.freshness },
      ],
      creator: { "@type": "Organization", name: "ATTIMO", url: SITE },
      copyrightHolder: { "@type": "Organization", name: "ATTIMO", url: SITE },
      // © ATTIMO, no open licence: the terms page says what may be reused.
      license: `${SITE}${localizeHref("/terms", LOCALES.find((l) => l.lang === lang) ?? DEFAULT_LOCALE)}`,
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
  ];
  // ── Addresses ──────────────────────────────────────────────────────────
  // Every harvest and every oil has its own page, so each fact has an address
  // an assistant can cite: the page's own sentence, title and structured data.
  // The same component renders all of them and moves between them in place.
  // Sub-paths are the same in every language (harvest key, oil id).
  const hSlug = (h: string | null) => (h ? h.replace("/", "-") : "not-stated");
  const hName = (h: string | null) => (h ? fillT(B.harvestName, { h }) : B.harvestNotStated);
  // {h} is the harvest key ("2026/27"), {hn} the harvest's name ("2026/27 harvest"); templates use either.
  const hv = (h: string | null) => ({ h: h ?? B.harvestNotStated, hn: hName(h) });
  type State = { path: string; harvest: string | null; oilId: string | null; title: string; h1: string; sentence: string; description: string; jsonLd: Record<string, unknown>[] };
  const states: State[] = [];
  const list = (h: (typeof harvests)[number]) => ({
    "@context": "https://schema.org", "@type": "ItemList", name: fillT(B.listName, { eyebrow: c.hero.eyebrow, ...hv(h.key) }), url: `${canonical}/${hSlug(h.key)}`,
    itemListOrder: "https://schema.org/ItemListOrderDescending", numberOfItems: h.ranked.length,
    itemListElement: h.ranked.map((e) => ({ "@type": "ListItem", position: e.rank, name: name(e), description: itemDesc(e) })),
  });
  const harvestSentence = (h: (typeof harvests)[number]) => {
    if (!h.ranked[0]) return h.unscored.length
      ? plural(B.harvestUnscored, h.unscored.length, lang, hv(h.key))
      : plural(B.harvestOffScale, h.unranked.length, lang);
    return topLine(h);
  };
  for (const h of harvests) {
    const sentence = harvestSentence(h);
    states.push({ path: hSlug(h.key), harvest: h.key, oilId: null, title: fillT(B.harvestTitle, hv(h.key)), h1: h.key ? fillT(B.harvestH1, { h: h.key }) : B.harvestH1NotStated, sentence, description: sentence, jsonLd: [list(h)] });
    for (const e of [...h.ranked, ...h.unscored, ...h.unranked]) {
      const t = e.std.total, cmp = e.std.compounds;
      const where = e.lab ? fillT(B.oilLab, { lab: e.lab }) : "";
      const rankLine = e.rank && e.score
        ? fillT(B.oilRank, { score: e.score.display, rank: e.rank, of: h.ranked.length, ...hv(h.key) })
        : t ? B.oilNoReport : B.oilUnranked;
      const total = !t
        ? e.total !== null
          ? fillT(B.oilPrintedOff, { name: name(e), v: num(e.total), m: mName(e.primary) })
          : fillT(B.oilNoTotal, { name: name(e) })
        : t.measured
          ? fillT(B.oilMeasured, { name: name(e), ...hv(h.key), v: num(t.value), m: mName(t.from), lab: where })
          : fillT(B.oilEstimated, { name: name(e), ...hv(h.key), v: num(t.value), p: num(t.from.total!), m: mName(t.from), lab: where });
      const comp = cmp ? fillT(cmp.measured ? B.oilPair : B.oilPairAbout, { v: num(cmp.value) }) : "";
      const sentence = `${total}${rankLine}${comp}`;
      const P = B.props;
      const props = [
        e.score ? { "@type": "PropertyValue", name: P.score, value: e.score.display, minValue: 50, maxValue: 100, description: fillT(P.scoreParts, { pair: e.score.parts.pair, pairMax: SCORE_WEIGHTS.pair, total: e.score.parts.total, totalMax: SCORE_WEIGHTS.total, proof: e.score.parts.proof, proofMax: SCORE_WEIGHTS.proof, raw: e.score.raw }) } : null,
        t ? { "@type": "PropertyValue", name: P.total, value: t.value, unitText: "mg/kg", ...(t.measured ? {} : { minValue: t.low, maxValue: t.high, description: fillT(P.totalFrom, { v: t.from.total!, m: mName(t.from) }) }) } : null,
        cmp ? { "@type": "PropertyValue", name: P.pair, value: cmp.value, unitText: "mg/kg", ...(cmp.measured ? {} : { minValue: cmp.low, maxValue: cmp.high }) } : null,
        ...e.readings.flatMap((r) => [
          r.total !== null ? { "@type": "PropertyValue", name: P.totalPrinted, value: r.total, unitText: "mg/kg", measurementTechnique: mName(r) } : null,
          r.oleocanthal !== null ? { "@type": "PropertyValue", name: P.oleocanthalPrinted, value: r.oleocanthal, unitText: "mg/kg", measurementTechnique: mName(r) } : null,
          r.oleacein !== null ? { "@type": "PropertyValue", name: P.oleaceinPrinted, value: r.oleacein, unitText: "mg/kg", measurementTechnique: mName(r) } : null,
        ]),
      ].filter(Boolean);
      states.push({
        path: `${hSlug(h.key)}/${e.supersedes ?? e.id}`, harvest: h.key, oilId: e.id,
        title: t ? fillT(B.oilTitle, { name: name(e), ...hv(h.key), v: est(t) }) : fillT(B.oilTitleNoTotal, { name: name(e), ...hv(h.key) }),
        h1: fillT(B.oilH1, { name: name(e), ...hv(h.key) }), sentence, description: sentence,
        jsonLd: [{ "@context": "https://schema.org", "@type": "Product", name: name(e), brand: { "@type": "Brand", name: e.brand }, category: B.category, url: e.source_url, additionalProperty: props }],
      });
    }
  }
  const dh = harvests.find((h) => h.key === defaultHarvest)!;
  states.unshift({ path: "", harvest: defaultHarvest, oilId: null, title: c.meta.title, h1: c.hero.h1, sentence: `${answer} ${filling}`.trim(), description, jsonLd: [list(dh), ...stated.filter((h) => h !== dh && h.ranked.length > 0).map(list), ...jsonLd.filter((j) => (j as { "@type": string })["@type"] !== "ItemList")] });

  return { lang, content: c, harvests, ranked, all, oils, defaultHarvest, nextHarvest: INDEX_NEXT, answer, filling, faq, canonical, description, jsonLd, states };
}
