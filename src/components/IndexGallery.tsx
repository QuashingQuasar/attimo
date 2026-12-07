import { useEffect, useMemo, useRef, useState } from "react";

// The Polyphenol Index, built around the bottles.
//
//  - A harvest is a gallery: one photo-led card per oil, in rank order, under
//    a slim lit strip that shows where every oil sits on the scale.
//  - An oil is a stage: its photo large on one side, its figures on the other,
//    the evidence and buying facts underneath, then the rest of its harvest.
//
// Every harvest and every oil is an address. The server renders each with its
// own heading, sentence, figures and table, so the facts are in the HTML. In
// the browser this component moves between the addresses in place.

export type Fig = { v: number; low: number; high: number; est: boolean };
export type BoardOil = {
  id: string; slug: string; harvest: string | null; brand: string; oil: string; sub: string; country: string; variety: string | null;
  image: string | null; mine: boolean;
  method: string; methodLine: string; lab: string | null;
  compounds: Fig | null; oleocanthal: number | null; oleacein: number | null; total: Fig | null;
  pCompounds: number | null; pOleocanthal: number | null; pOleacein: number | null; pTotal: number | null; pTotalMethod: string;
  also: string[];
  harvestNote: string | null; reportHref: string; reportStatus: "viewable" | "none" | "pending"; sourceUrl: string;
  price: string | null; priceEur500: number | null; value: number | null; valuePrinted: number | null;
  regions: string[]; availability: string | null; note: string;
  /** Rank in its harvest by Index score; null without a score. `of`: scored oils in the harvest. */
  rank: number | null; of: number;
  /** Month the figures were last checked against the producer's own page, "2026-12". */
  verified: string;
  score: import("@/lib/polyphenolScore").Score | null;
  /** Inputs shown beside the score's parts. */
  scoreInputs: { pair: number | null; quality: { acidity: number | null; peroxides: number | null; k232: number | null; k268: number | null; accredited: boolean; lab: string | null } | null; proofAssumed: boolean; lot: string | null };
};
/** One address: a harvest, or one oil in a harvest. `path` is relative to the index root ("" = the root itself). */
export type PageState = { path: string; harvest: string | null; oilId: string | null; title: string; h1: string; sentence: string };
type Lens = "total" | "compounds" | "value" | "price";
export type ScaleCopy = {
  harvestNotStated: string; oils: string; oil: string; soFar: string;
  measure: string; lenses: Record<Lens, string>; axis: Record<Lens, string>;
  shipsTo: string; anywhere: string; regions: Record<string, string>;
  supermarket: string; claim: string; measured: string; estimated: string;
  offScale: Record<Lens, string>;
  sheet: {
    rank: string; of: string; unranked: string; compounds: string; total: string; unit: string;
    times: string; measuredLine: string; estimatedLine: string; printedOnly: string; none: string;
    madeOf: string; oleocanthal: string; oleacein: string; other: string;
    evidence: string; lab: string; labNotNamed: string; method: string; harvest: string; report: string; reportView: string; reportPending: string; reportNone: string; also: string;
    buy: string; price: string; priceNotListed: string; value: string; valueUnit: string; ships: string; shipsNotStated: string; producer: string;
    pin: string; unpin: string;
  };
  compare: { title: string; clear: string; hint: string; open: string; needTwo: string; close: string };
  nav: { index: string; previous: string; next: string; keys: string };
  table: { summary: string; cols: string[]; printed: string; viewable: string; none: string; pending: string };
  gallery: { back: string; rest: string; notOnScale: string; asPrinted: string };
};

const DARK = "#10221B", GREEN = "#1B4229", CREAM = "#FFFAEA", LIME = "#CDDB2D", SOFT = "#B3E58C";
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const fg = (a: number) => `rgba(255,250,234,${a})`;
const dk = (a: number) => `color-mix(in srgb, var(--ink-10) ${Math.round(a * 1000) / 10}%, transparent)`;
const SUPERMARKET = { compounds: 65, total: 150 };
const EU_CLAIM_TOTAL = 250;

const n = (v: number) => Math.round(v).toLocaleString("en-US");
const eur = (v: number) => `€${v.toFixed(2)}`;
const fill = (s: string, vars: Record<string, string | number>) => Object.entries(vars).reduce((a, [k, v]) => a.split(`{${k}}`).join(String(v)), s);
const niceStep = (max: number) => (max > 1600 ? 500 : max > 700 ? 250 : max > 240 ? 100 : max > 80 ? 20 : max > 30 ? 10 : 5);

// Injected as raw CSS so the server and browser copies are identical.
const CSS = `
.ig-card{transition:transform .22s cubic-bezier(.2,.7,.2,1),box-shadow .22s,border-color .22s}
.ig-card:hover{transform:translateY(-4px);border-color:#CDDB2D}
.ig-card:hover .ig-photo img{transform:scale(1.04)}
.ig-photo img{transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.ig-scroll{scrollbar-width:none}.ig-scroll::-webkit-scrollbar{display:none}
@keyframes ig-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes ig-up{from{transform:translateY(100%)}to{transform:none}}
@keyframes ig-fade{from{opacity:0}to{opacity:1}}
.ig-in{animation:ig-in .32s cubic-bezier(.2,.7,.2,1)}
.ig-up{animation:ig-up .34s cubic-bezier(.2,.8,.2,1)}
.ig-fade{animation:ig-fade .2s ease}
@media (prefers-reduced-motion:reduce){.ig-in,.ig-up,.ig-fade{animation:none}.ig-card,.ig-photo img{transition:none}}
`;

export default function IndexGallery({ oils, L, defaultHarvest, nextHarvest, base, states, initialPath, sub, updated }: {
  oils: BoardOil[]; L: ScaleCopy; defaultHarvest: string; nextHarvest: string;
  /** Root address of the index, without a trailing slash. */ base: string;
  states: PageState[]; initialPath: string; sub: string; updated: string;
}) {
  const byPath = useMemo(() => new Map(states.map((st) => [st.path, st])), [states]);
  const start = byPath.get(initialPath) ?? states[0];
  const harvests = useMemo(() => [...new Set(oils.map((o) => o.harvest))].sort((a, b) => Number(b !== null) - Number(a !== null) || (b ?? "").localeCompare(a ?? "")), [oils]);
  const [harvest, setHarvest] = useState<string | null>(start.harvest);
  const [sel, setSel] = useState<string | null>(start.oilId);
  const [atRoot, setAtRoot] = useState(initialPath === "");
  const [lens, setLens] = useState<Lens>("total");
  const [region, setRegion] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string[]>([]);
  const [cmpOpen, setCmpOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  // ── Addresses ──
  const hSlug = (h: string | null) => (h ? h.replace("/", "-") : "not-stated");
  const pathFor = (h: string | null, id: string | null) => {
    const o = id ? oils.find((x) => x.id === id) : null;
    return o ? `${hSlug(h)}/${o.slug}` : hSlug(h);
  };
  const url = (path: string) => (path ? `${base}/${path}` : base);
  const here = (atRoot && !sel ? byPath.get("") : byPath.get(pathFor(harvest, sel))) ?? start;
  const scrollTo = (el: HTMLElement | null) => { if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" }); };
  const go = (h: string | null, id: string | null, root = false, where: "top" | "gallery" | "stay" = "stay") => {
    setHarvest(h); setSel(id); setAtRoot(root);
    const st = byPath.get(root ? "" : pathFor(h, id));
    if (typeof window !== "undefined" && st) {
      window.history.pushState({ path: st.path }, "", url(st.path));
      document.title = st.title;
      if (where !== "stay") requestAnimationFrame(() => scrollTo(where === "top" ? top.current : galleryRef.current));
    }
  };
  useEffect(() => {
    const onPop = () => {
      const rel = window.location.pathname.replace(/\/$/, "").slice(base.length).replace(/^\//, "");
      const st = byPath.get(rel);
      if (st) { setHarvest(st.harvest); setSel(st.oilId); setAtRoot(st.path === ""); document.title = st.title; }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [base, byPath]);
  useEffect(() => {
    document.body.style.overflow = cmpOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cmpOpen]);
  // A link that is a real address for crawlers and an instant move for readers.
  const link = (h: string | null, id: string | null, root = false, where: "top" | "gallery" | "stay" = "stay") => ({
    href: url(root ? "" : pathFor(h, id)),
    onClick: (e: React.MouseEvent) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(h, id, root, where); },
  });

  // ── The harvest in view ──
  const value = (o: BoardOil): number | null => (lens === "compounds" ? o.compounds?.v ?? null : lens === "total" ? o.total?.v ?? null : lens === "value" ? o.value : o.priceEur500);
  const isEst = (o: BoardOil) => (lens === "compounds" ? !!o.compounds?.est : lens === "total" ? !!o.total?.est : false);
  const lowerIsBetter = lens === "value" || lens === "price";
  const show = (o: BoardOil) => { const v = value(o); return v === null ? "–" : lowerIsBetter ? eur(v) : `${isEst(o) ? "~" : ""}${n(v)}`; };
  const inHarvest = oils.filter((o) => o.harvest === harvest);
  const onScale = inHarvest.filter((o) => value(o) !== null).sort((a, b) => (lowerIsBetter ? value(a)! - value(b)! : value(b)! - value(a)!));
  const offScale = inHarvest.filter((o) => value(o) === null);
  const dim = (o: BoardOil) => !!region && !o.regions.includes(region);
  const selected = sel ? inHarvest.find((o) => o.id === sel) ?? null : null;
  const rankOf = (o: BoardOil) => {
    const list = oils.filter((x) => x.harvest === o.harvest && x.total).sort((a, b) => b.total!.v - a.total!.v);
    const i = list.findIndex((x) => x.id === o.id);
    return i < 0 ? null : { pos: i + 1, of: list.length };
  };
  const walk = (d: 1 | -1) => { const i = onScale.findIndex((o) => o.id === sel); const nx = onScale[i + d]; if (nx) go(harvest, nx.id); };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!sel || cmpOpen || (e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowRight") walk(1); else if (e.key === "ArrowLeft") walk(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const togglePin = (id: string) => setPinned((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 3 ? p : [...p, id]));
  const pinnedOils = pinned.map((id) => oils.find((o) => o.id === id)).filter((o): o is BoardOil => !!o);

  // The strip's scale.
  const vals = onScale.map((o) => value(o)!);
  const rawMax = Math.max(1, ...vals, ...(lens === "total" ? [EU_CLAIM_TOTAL] : lens === "compounds" ? [SUPERMARKET.compounds] : []));
  const stepV = niceStep(rawMax);
  const max = Math.ceil((rawMax * 1.03) / stepV) * stepV;
  const x = (v: number) => `${Math.min(100, (v / max) * 100).toFixed(2)}%`;
  const marks = lens === "total" ? [{ v: SUPERMARKET.total, text: L.supermarket }, { v: EU_CLAIM_TOTAL, text: L.claim }] : lens === "compounds" ? [{ v: SUPERMARKET.compounds, text: L.supermarket }] : [];
  const lit = hover ?? sel ?? onScale[0]?.id ?? null;

  const pill = (active: boolean): React.CSSProperties => ({
    fontFamily: SG, fontSize: ".95rem", fontWeight: active ? 600 : 500, color: active ? DARK : fg(0.8), background: active ? LIME : fg(0.08), border: "none", borderRadius: 999, padding: ".55rem 1rem", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0, transition: "background-color .2s, color .2s",
  });
  const quiet: React.CSSProperties = { fontFamily: SG, fontSize: ".88rem", color: fg(0.55) };
  const tile: React.CSSProperties = { borderRadius: 24, padding: "clamp(20px,2.6vw,34px)" };

  return (
    <div ref={top} style={{ color: CREAM }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <p className="flex flex-wrap items-baseline justify-between gap-3" style={{ fontFamily: SG, fontSize: ".95rem", color: fg(0.6) }}>
        <span>
          <a {...link(defaultHarvest, null, true, "top")} style={{ fontWeight: 600, color: CREAM }}>{L.nav.index}</a>
          {here.path !== "" && <> <span style={{ color: fg(0.35) }}>/</span> <a {...link(harvest, null, false, "top")} style={{ color: selected ? fg(0.7) : CREAM }}>{harvest ?? L.harvestNotStated}</a></>}
          {selected && <> <span style={{ color: fg(0.35) }}>/</span> <span style={{ color: CREAM }}>{selected.brand} {selected.oil}</span></>}
        </span>
        <span>{updated}</span>
      </p>

      {selected ? Stage(selected) : (
        <>
          <h1 className="mt-6" style={{ fontFamily: UDC, fontWeight: 300, fontSize: here.path === "" ? "clamp(2.3rem,5vw,4.6rem)" : "clamp(2rem,4.2vw,3.8rem)", lineHeight: 0.98, letterSpacing: "-.04em", maxWidth: "20ch", color: CREAM }}>{here.h1}</h1>
          <p className="mt-6" style={{ fontFamily: SG, fontSize: "clamp(1.05rem,1.3vw,1.25rem)", lineHeight: 1.55, maxWidth: "64ch", color: fg(0.8) }}>{here.sentence}{here.path === "" ? ` ${sub}` : ""}</p>
        </>
      )}

      {/* ── The harvest: tabs, strip, gallery ── */}
      <div ref={galleryRef} className={selected ? "mt-16 md:mt-20 pt-10" : "mt-12 md:mt-14"} style={selected ? { borderTop: `1px solid ${fg(0.16)}` } : undefined}>
        {selected && <p className="mb-5" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "clamp(1.4rem,2.2vw,2rem)", letterSpacing: "-.02em" }}>{L.gallery.rest}</p>}
        <div className="ig-scroll flex items-baseline gap-x-8 overflow-x-auto md:flex-wrap md:overflow-visible pb-1">
          {harvests.map((h) => {
            const active = h === harvest;
            const c = oils.filter((o) => o.harvest === h).length;
            return (
              <a key={h ?? "none"} {...link(h, null, false, "stay")} aria-current={active ? "page" : undefined} className="flex-shrink-0 block" style={{ textDecoration: "none", color: active ? LIME : fg(0.38) }}>
                <span style={{ fontFamily: UDC, fontWeight: active ? 700 : 300, fontSize: "clamp(1.6rem,2.8vw,2.4rem)", letterSpacing: "-.03em", lineHeight: 1 }}>{h ?? L.harvestNotStated}</span>
                <span className="block mt-2" style={{ ...quiet, color: active ? fg(0.7) : fg(0.45) }}>{c === 1 ? L.oil : fill(L.oils, { n: c })}{h === nextHarvest ? ` ${L.soFar}` : ""}</span>
              </a>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-10 gap-y-3">
          <div className="ig-scroll flex items-center gap-2 overflow-x-auto md:flex-wrap max-w-full">
            <span className="flex-shrink-0 mr-2" style={quiet}>{L.measure}</span>
            {(Object.keys(L.lenses) as Lens[]).map((k) => <button key={k} type="button" onClick={() => setLens(k)} aria-pressed={lens === k} style={pill(lens === k)}>{L.lenses[k]}</button>)}
          </div>
          <div className="ig-scroll flex items-center gap-2 overflow-x-auto md:flex-wrap max-w-full">
            <span className="flex-shrink-0 mr-2" style={quiet}>{L.shipsTo}</span>
            <button type="button" onClick={() => setRegion(null)} aria-pressed={!region} style={pill(!region)}>{L.anywhere}</button>
            {["EU", "UK", "US"].map((r) => <button key={r} type="button" onClick={() => setRegion(region === r ? null : r)} aria-pressed={region === r} style={pill(region === r)}>{L.regions[r]}</button>)}
          </div>
        </div>

        {/* The strip: every oil of the harvest on one lit scale. */}
        {onScale.length > 0 && (
          <div className="mt-9" aria-hidden="true">
            <div className="relative" style={{ height: 78 }}>
              {(() => {
                const o = onScale.find((q) => q.id === lit);
                if (!o) return null;
                const pct = (value(o)! / max) * 100;
                return (
                  <div className="absolute" style={{ left: `${Math.min(100, pct)}%`, top: 0, transform: `translateX(${pct > 82 ? "-100%" : pct < 12 ? "0" : "-50%"})`, whiteSpace: "nowrap", transition: "left .35s cubic-bezier(.2,.7,.2,1)" }}>
                    <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1rem", color: LIME }}>{o.brand} <span style={{ fontWeight: 300 }}>{o.oil}</span></span>
                    <span style={{ fontFamily: SG, fontSize: ".9rem", color: fg(0.8), marginLeft: 8, fontVariantNumeric: "tabular-nums" }}>{show(o)}</span>
                  </div>
                );
              })()}
              <div className="absolute left-0 right-0" style={{ top: 38, height: 14, borderRadius: 7, background: `linear-gradient(90deg, ${GREEN} 0%, #5C7A2E 35%, ${SOFT} 75%, ${LIME} 100%)` }} />
              {marks.map((m) => <div key={m.text} className="absolute" style={{ left: x(m.v), top: 30, height: 30, borderLeft: `2px dotted ${CREAM}` }} />)}
              {onScale.map((o) => {
                const on = o.id === lit;
                return <div key={o.id} className="absolute rounded-full" style={{ left: x(value(o)!), top: 45, width: on ? 22 : 13, height: on ? 22 : 13, transform: "translate(-50%,-50%)", backgroundColor: on ? LIME : isEst(o) ? DARK : CREAM, border: `2.5px solid ${on ? DARK : CREAM}`, boxShadow: on ? `0 0 0 6px rgba(205,219,45,.28)` : "none", opacity: dim(o) ? 0.25 : 1, transition: "all .25s cubic-bezier(.2,.7,.2,1)", zIndex: on ? 2 : 1 }} />;
              })}
              {[0, 0.25, 0.5, 0.75, 1].map((t) => <span key={t} className="absolute" style={{ left: `${t * 100}%`, top: 60, transform: `translateX(${t === 0 ? "0" : t === 1 ? "-100%" : "-50%"})`, fontFamily: SG, fontSize: ".78rem", color: fg(0.5), fontVariantNumeric: "tabular-nums" }}>{lowerIsBetter ? `€${n(max * t)}` : n(max * t)}{t === 1 ? ` ${L.axis[lens]}` : ""}</span>)}
            </div>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1" style={{ ...quiet, fontSize: ".8rem" }}>
              <span className="inline-flex items-center gap-2"><i style={{ width: 11, height: 11, borderRadius: 99, background: CREAM, display: "inline-block" }} />{L.measured}</span>
              <span className="inline-flex items-center gap-2"><i style={{ width: 11, height: 11, borderRadius: 99, border: `2px solid ${CREAM}`, display: "inline-block" }} />{L.estimated}</span>
              {marks.map((m) => <span key={m.text} className="inline-flex items-center gap-2"><i style={{ width: 0, height: 12, borderLeft: `2px dotted ${CREAM}`, display: "inline-block" }} />{m.text}, {n(m.v)}</span>)}
            </p>
          </div>
        )}

        {/* The gallery: the bottles, in rank order. */}
        <ol className="list-none p-0 mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {[...onScale, ...offScale].map((o) => Card(o, onScale.indexOf(o)))}
        </ol>
        {offScale.length > 0 && <p className="mt-4" style={{ ...quiet, fontSize: ".82rem" }}>– {L.offScale[lens]}</p>}

        <details className="mt-12" style={{ borderTop: `1px solid ${fg(0.18)}`, borderBottom: `1px solid ${fg(0.18)}` }}>
          <summary className="cursor-pointer py-4" style={{ fontFamily: SG, fontSize: "1rem", fontWeight: 600 }}>{fill(L.table.summary, { h: harvest ?? L.harvestNotStated })}</summary>
          <div className="overflow-x-auto pb-6">
            <table className="w-full border-collapse" style={{ fontFamily: SG, fontSize: ".9rem", minWidth: 820 }}>
              <thead><tr>{L.table.cols.map((h) => <th key={h} className="text-left py-2 pr-5" style={{ fontWeight: 600, borderBottom: `1px solid ${CREAM}`, whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead>
              <tbody>
                {[...inHarvest].sort((a, b) => (b.total?.v ?? -1) - (a.total?.v ?? -1)).map((o) => {
                  const r = rankOf(o);
                  return (
                    <tr key={o.id} style={{ borderBottom: `1px solid ${fg(0.12)}` }}>
                      <td className="py-2 pr-5" style={{ fontVariantNumeric: "tabular-nums" }}>{r?.pos ?? "–"}</td>
                      <td className="py-2 pr-5"><a {...link(harvest, o.id, false, "top")} style={{ fontWeight: 600, color: CREAM }}>{o.brand} {o.oil}</a></td>
                      <td className="py-2 pr-5" style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{o.total ? `${o.total.est ? "~" : ""}${n(o.total.v)}` : "–"}</td>
                      <td className="py-2 pr-5" style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{o.compounds ? `${o.compounds.est ? "~" : ""}${n(o.compounds.v)}` : "–"}</td>
                      <td className="py-2 pr-5">{[o.pTotal !== null ? `${n(o.pTotal)} ${L.table.printed} ${o.pTotalMethod}` : null, o.pCompounds !== null ? `${n(o.pOleocanthal!)} + ${n(o.pOleacein!)} ${L.table.printed} ${o.method}` : null, ...o.also].filter(Boolean).join(" · ") || "–"}</td>
                      <td className="py-2 pr-5">{o.lab ?? "–"}</td>
                      <td className="py-2" style={{ whiteSpace: "nowrap" }}>{o.reportStatus === "viewable" ? <a href={o.reportHref} className="underline" {...(o.mine ? {} : { rel: "nofollow noopener", target: "_blank" })}>{L.table.viewable}</a> : o.reportStatus === "pending" ? L.table.pending : L.table.none}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </details>
      </div>

      {/* The compare tray follows the reader once an oil is added. */}
      {pinnedOils.length > 0 && !cmpOpen && (
        <div className="ig-in fixed left-0 right-0 flex justify-center px-3" style={{ bottom: 14, zIndex: 80, pointerEvents: "none" }}>
          <div className="flex items-center gap-2 max-w-full" style={{ pointerEvents: "auto", backgroundColor: "var(--page)", color: "var(--ink-10)", borderRadius: 999, padding: "8px 8px 8px 14px", boxShadow: "0 12px 36px rgba(0,0,0,.5)" }}>
            <span className="ig-scroll flex items-center gap-2 overflow-x-auto" style={{ whiteSpace: "nowrap" }}>
              {pinnedOils.map((o) => <button key={o.id} type="button" onClick={() => togglePin(o.id)} aria-label={`${L.sheet.unpin}: ${o.brand} ${o.oil}`} className="flex-shrink-0" style={{ background: dk(0.1), border: "none", borderRadius: 999, padding: "6px 10px", color: "var(--ink-10)", cursor: "pointer", fontFamily: SG, fontSize: ".86rem" }}>{o.brand} <span style={{ opacity: 0.6 }}>×</span></button>)}
            </span>
            <button type="button" onClick={() => setCmpOpen(true)} disabled={pinnedOils.length < 2} className="flex-shrink-0" style={{ backgroundColor: pinnedOils.length < 2 ? dk(0.1) : DARK, color: pinnedOils.length < 2 ? dk(0.55) : LIME, border: "none", borderRadius: 999, padding: "9px 16px", cursor: pinnedOils.length < 2 ? "default" : "pointer", fontFamily: SG, fontSize: ".9rem", fontWeight: 600, whiteSpace: "nowrap" }}>{pinnedOils.length < 2 ? L.compare.needTwo : fill(L.compare.open, { n: pinnedOils.length })}</button>
          </div>
        </div>
      )}
      {cmpOpen && pinnedOils.length >= 2 && (
        <div className="ig-fade fixed inset-0 flex items-end lg:items-center justify-center" style={{ zIndex: 90, backgroundColor: "rgba(0,0,0,.65)" }} onClick={() => setCmpOpen(false)}>
          <div className="ig-up w-full overflow-y-auto" role="dialog" aria-modal="true" aria-label={L.compare.title} onClick={(e) => e.stopPropagation()} style={{ maxWidth: 1040, maxHeight: "92vh", backgroundColor: "var(--page)", color: "var(--ink-10)", borderRadius: 24, padding: "clamp(18px,3vw,38px)", boxShadow: "0 24px 70px rgba(0,0,0,.55)" }}>
            {Compare()}
          </div>
        </div>
      )}
    </div>
  );

  // A bottle: a blurred copy of the photo as the ground, the photo itself sharp on top.
  function Photo(o: BoardOil, size: "card" | "stage") {
    const stage = size === "stage";
    if (!o.image) {
      return (
        <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: GREEN }}>
          <span aria-hidden="true" style={{ fontFamily: UDC, fontWeight: 700, fontSize: stage ? "clamp(7rem,14vw,12rem)" : "clamp(3.4rem,7vw,5rem)", lineHeight: 1, color: fg(0.16) }}>{o.brand.slice(0, 1)}</span>
        </div>
      );
    }
    return stage ? (
      <>
        <img src={o.image} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full" style={{ objectFit: "cover", filter: "blur(42px) saturate(1.15) brightness(.62)", transform: "scale(1.25)" }} />
        <div className="absolute inset-0 flex items-center justify-center" style={{ padding: "clamp(24px,5vw,56px)" }}>
          <img src={o.image} alt={`${o.brand} ${o.oil}`} width={300} height={400} style={{ height: "100%", maxHeight: 520, width: "auto", maxWidth: "100%", objectFit: "contain", borderRadius: 16, boxShadow: "0 30px 70px rgba(0,0,0,.5)" }} />
        </div>
      </>
    ) : <img src={o.image} alt={`${o.brand} ${o.oil}`} width={300} height={400} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full" style={{ objectFit: "cover" }} />;
  }

  function Card(o: BoardOil, i: number) {
    const ranked = i >= 0;
    const v = value(o);
    const on = pinned.includes(o.id);
    return (
      <li key={o.id} className="relative min-w-0" style={{ opacity: dim(o) ? 0.3 : 1, transition: "opacity .2s" }} onMouseEnter={() => setHover(o.id)} onMouseLeave={() => setHover(null)}>
        <a {...link(harvest, o.id, false, "top")} className="ig-card block h-full overflow-hidden" style={{ borderRadius: 20, backgroundColor: fg(0.06), border: `1.5px solid ${sel === o.id ? LIME : fg(0.1)}`, textDecoration: "none", color: CREAM }}>
          <div className="ig-photo relative overflow-hidden" style={{ aspectRatio: "4 / 4.6", backgroundColor: "var(--surface)" }}>
            {Photo(o, "card")}
            <span className="absolute" style={{ left: 10, top: 10, minWidth: 40, height: 40, padding: "0 10px", borderRadius: 999, backgroundColor: ranked && i < 3 ? LIME : DARK, color: ranked && i < 3 ? DARK : CREAM, fontFamily: UDC, fontWeight: 700, fontSize: "1.15rem", display: "inline-flex", alignItems: "center", justifyContent: "center", fontVariantNumeric: "tabular-nums" }}>{ranked ? i + 1 : "–"}</span>
          </div>
          <div style={{ padding: "14px 16px 16px" }}>
            <p style={{ fontFamily: UDC, fontSize: "clamp(1rem,1.25vw,1.18rem)", letterSpacing: "-.01em", lineHeight: 1.15 }}><span style={{ fontWeight: 700 }}>{o.brand}</span> <span style={{ fontWeight: 300 }}>{o.oil}</span></p>
            <p className="mt-1 truncate" style={{ fontFamily: SG, fontSize: ".82rem", color: fg(0.55) }}>{o.sub}</p>
            <p className="mt-4 flex items-baseline gap-1.5" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(1.7rem,2.6vw,2.3rem)", lineHeight: 0.95, letterSpacing: "-.03em", color: v === null ? fg(0.35) : LIME }}>{show(o)}</span>
              <span style={{ fontFamily: SG, fontSize: ".78rem", color: fg(0.55) }}>{v === null ? (lens === "total" && o.pTotal !== null ? fill(L.gallery.asPrinted, { v: n(o.pTotal) }) : L.gallery.notOnScale) : L.axis[lens]}</span>
            </p>
            <div className="mt-3" style={{ height: 5, borderRadius: 3, backgroundColor: fg(0.1) }}>
              {v !== null && <div style={{ height: "100%", borderRadius: 3, width: lowerIsBetter ? `${Math.max(4, 100 - (v / max) * 100)}%` : x(v), background: `linear-gradient(90deg, #5C7A2E, ${LIME})`, transition: "width .4s cubic-bezier(.2,.7,.2,1)" }} />}
            </div>
          </div>
        </a>
        <button type="button" onClick={() => togglePin(o.id)} aria-pressed={on} aria-label={`${on ? L.sheet.unpin : L.sheet.pin}: ${o.brand} ${o.oil}`} title={on ? L.sheet.unpin : L.sheet.pin} className="absolute" style={{ right: 10, top: 10, width: 40, height: 40, borderRadius: 999, border: "none", backgroundColor: on ? LIME : "rgba(16,34,27,.78)", color: on ? DARK : CREAM, cursor: "pointer", fontFamily: SG, fontSize: "1.25rem", lineHeight: 1 }}>{on ? "✓" : "+"}</button>
      </li>
    );
  }

  function Figure(title: string, f: Fig | null, printed: string | null, method: string, big: boolean, line: React.ReactNode) {
    return (
      <div>
        <p style={{ fontFamily: SG, fontSize: ".92rem", fontWeight: 600, color: dk(0.7) }}>{title}</p>
        <p className="mt-1 flex items-baseline gap-2" style={{ fontVariantNumeric: "tabular-nums" }}>
          <span style={{ fontFamily: UDC, fontWeight: big ? 700 : 300, fontSize: big ? "clamp(3.6rem,6.4vw,5.6rem)" : "clamp(2rem,3vw,2.7rem)", lineHeight: 0.9, letterSpacing: "-.045em", color: f ? DARK : dk(0.35) }}>{f ? `${f.est ? "~" : ""}${n(f.v)}` : printed ?? "–"}</span>
          <span style={{ fontFamily: SG, fontSize: big ? "1.05rem" : ".92rem", fontWeight: 600, color: dk(0.7) }}>{L.sheet.unit}</span>
        </p>
        <p className="mt-3" style={{ fontFamily: SG, fontSize: ".95rem", lineHeight: 1.5, color: dk(0.82) }}>
          {line ?? (f ? (f.est ? fill(L.sheet.estimatedLine, { m: method, v: printed ?? "", low: n(f.low), high: n(f.high) }) : fill(L.sheet.measuredLine, { m: method })) : printed ? fill(L.sheet.printedOnly, { m: method }) : L.sheet.none)}
        </p>
      </div>
    );
  }

  // An oil: the bottle large on one side, its figures on the other, the facts underneath.
  function Stage(o: BoardOil) {
    const r = rankOf(o);
    const other = o.pTotal !== null && o.pCompounds !== null ? Math.max(0, o.pTotal - o.pCompounds) : null;
    const idx = onScale.findIndex((q) => q.id === o.id);
    const prev = idx > 0 ? onScale[idx - 1] : null, next = idx >= 0 && idx < onScale.length - 1 ? onScale[idx + 1] : null;
    const arrow = (q: BoardOil | null, label: string, glyph: string) => {
      const st: React.CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 46, height: 46, borderRadius: 999, textDecoration: "none", fontFamily: SG, fontSize: "1.2rem" };
      return q ? <a {...link(harvest, q.id)} aria-label={`${label}: ${q.brand} ${q.oil}`} title={`${q.brand} ${q.oil}`} style={{ ...st, backgroundColor: "var(--page)", color: "var(--ink-10)" }}>{glyph}</a> : <span aria-hidden="true" style={{ ...st, backgroundColor: fg(0.12), color: fg(0.35) }}>{glyph}</span>;
    };
    const facts = (rows: [string, React.ReactNode][], rule: string, key: string) => (
      <dl className="grid grid-cols-[6.2rem_minmax(0,1fr)] gap-x-4" style={{ fontFamily: SG, fontSize: ".97rem", lineHeight: 1.5 }}>
        {rows.map(([k, v], i) => (
          <div key={k} className="contents">
            <dt className="py-2.5" style={{ color: key, borderTop: i ? `1px solid ${rule}` : "none" }}>{k}</dt>
            <dd className="py-2.5" style={{ borderTop: i ? `1px solid ${rule}` : "none" }}>{v}</dd>
          </div>
        ))}
      </dl>
    );
    const domain = o.sourceUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
    return (
      <div key={o.id} className="ig-in mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)] gap-3 md:gap-4 items-stretch">
          {/* The bottle */}
          <div className="relative overflow-hidden" style={{ borderRadius: 24, minHeight: "clamp(340px,52vw,620px)", backgroundColor: GREEN }}>
            {Photo(o, "stage")}
            <span className="absolute" style={{ left: 18, top: 16, fontFamily: UDC, fontWeight: 700, fontSize: "clamp(3rem,6vw,5rem)", lineHeight: 1, letterSpacing: "-.04em", color: LIME, textShadow: "0 4px 24px rgba(0,0,0,.45)" }}>{r ? r.pos : "–"}</span>
            <div className="absolute flex gap-2" style={{ right: 16, bottom: 16 }}>{arrow(prev, L.nav.previous, "←")}{arrow(next, L.nav.next, "→")}</div>
          </div>

          {/* The answer */}
          <div className="flex flex-col" style={{ ...tile, backgroundColor: LIME, color: "var(--ink-10)" }}>
            <p style={{ fontFamily: SG, fontSize: ".95rem", fontWeight: 600, color: dk(0.75) }}>{r ? <>{L.sheet.rank} {r.pos} {fill(L.sheet.of, { n: r.of })} · {o.harvest}</> : <>{L.sheet.unranked} · {o.harvest ?? L.harvestNotStated}</>}</p>
            <h1 className="mt-2" style={{ fontFamily: UDC, fontSize: "clamp(1.9rem,3.2vw,3rem)", letterSpacing: "-.03em", lineHeight: 1.02, color: "var(--ink-10)" }}><span style={{ fontWeight: 700 }}>{o.brand}</span> <span style={{ fontWeight: 300 }}>{o.oil}</span></h1>
            <p className="mt-2" style={{ fontFamily: SG, fontSize: "1.02rem", color: dk(0.72) }}>{o.sub}</p>

            <div className="my-auto py-7">
              {Figure(L.sheet.total, o.total, o.pTotal !== null ? n(o.pTotal) : null, o.pTotalMethod, true, <>{o.total && <b style={{ fontWeight: 700, color: "var(--ink-10)" }}>{fill(L.sheet.times, { x: Math.round(o.total.v / SUPERMARKET.total) })} </b>}{here.sentence}</>)}
            </div>

            <div className="pt-6" style={{ borderTop: `1.5px solid ${dk(0.25)}` }}>
              {Figure(L.sheet.compounds, o.compounds, o.pCompounds !== null ? `${n(o.pOleocanthal!)} + ${n(o.pOleacein!)}` : null, o.method, false, null)}
              {other !== null && o.pTotal! > 0 && (
                <div className="mt-4">
                  <div className="flex overflow-hidden" style={{ height: 14, borderRadius: 7, backgroundColor: dk(0.16) }} role="img" aria-label={fill(L.sheet.madeOf, { m: o.method })}>
                    <div style={{ width: `${(o.pOleocanthal! / o.pTotal!) * 100}%`, backgroundColor: DARK }} />
                    <div style={{ width: `${(o.pOleacein! / o.pTotal!) * 100}%`, backgroundColor: GREEN, borderLeft: `2px solid ${LIME}` }} />
                  </div>
                  <p className="mt-2" style={{ fontFamily: SG, fontSize: ".86rem", lineHeight: 1.45, color: dk(0.78) }}>{fill(L.sheet.madeOf, { m: o.method })}: <b style={{ fontWeight: 700 }}>{n(o.pOleocanthal!)}</b> {L.sheet.oleocanthal} · <b style={{ fontWeight: 700 }}>{n(o.pOleacein!)}</b> {L.sheet.oleacein} · <b style={{ fontWeight: 700 }}>{n(other)}</b> {L.sheet.other}</p>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              <a href={o.sourceUrl} {...(o.mine ? {} : { rel: "nofollow noopener", target: "_blank" })} style={{ backgroundColor: DARK, color: LIME, borderRadius: 999, padding: ".9rem 1.3rem", fontFamily: SG, fontSize: ".98rem", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>{domain} ↗</a>
              <button type="button" onClick={() => togglePin(o.id)} disabled={!pinned.includes(o.id) && pinned.length >= 3} style={{ background: pinned.includes(o.id) ? DARK : "none", border: `1.5px solid ${DARK}`, borderRadius: 999, padding: ".9rem 1.3rem", cursor: "pointer", fontFamily: SG, fontSize: ".98rem", fontWeight: 600, color: pinned.includes(o.id) ? LIME : DARK, whiteSpace: "nowrap" }}>{pinned.includes(o.id) ? L.sheet.unpin : L.sheet.pin}</button>
            </div>
          </div>
        </div>

        <div className="mt-3 md:mt-4 grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-3 md:gap-4">
          <div style={{ ...tile, backgroundColor: fg(0.07), border: `1px solid ${fg(0.14)}` }}>
            <p className="mb-3" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.2rem", color: LIME }}>{L.sheet.evidence}</p>
            <div className={o.note ? "grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-x-10 gap-y-4" : undefined}>
              {facts([
                [L.sheet.lab, o.lab ?? L.sheet.labNotNamed],
                [L.sheet.method, o.methodLine],
                [L.sheet.harvest, [o.harvest ?? L.harvestNotStated, o.harvestNote].filter(Boolean).join(" · ")],
                [L.sheet.report, o.reportStatus === "viewable" ? <a href={o.reportHref} className="underline underline-offset-4" style={{ fontWeight: 600, color: LIME }} {...(o.mine ? {} : { rel: "nofollow noopener", target: "_blank" })}>{L.sheet.reportView} ↗</a> : o.reportStatus === "pending" ? L.sheet.reportPending : L.sheet.reportNone],
                ...(o.also.length ? [[L.sheet.also, o.also.join(" · ")] as [string, React.ReactNode]] : []),
              ], fg(0.14), fg(0.55))}
              {o.note && <p style={{ fontFamily: SG, fontSize: "1rem", lineHeight: 1.6, color: fg(0.8) }}>{o.note}</p>}
            </div>
          </div>
          <div style={{ ...tile, backgroundColor: "var(--page)", color: "var(--ink-10)" }}>
            <p className="mb-3" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.2rem" }}>{L.sheet.buy}</p>
            {facts([
              [L.sheet.price, <>{o.price ?? L.sheet.priceNotListed}{o.availability ? ` · ${o.availability}` : ""}</>],
              ...(o.value !== null ? [[L.sheet.value, `${eur(o.value)} ${L.sheet.valueUnit}`] as [string, React.ReactNode]] : []),
              [L.sheet.ships, o.regions.length ? o.regions.map((q) => L.regions[q]).join(", ") : L.sheet.shipsNotStated],
            ], dk(0.14), dk(0.6))}
          </div>
        </div>
      </div>
    );
  }

  function Compare() {
    const rows: [string, (o: BoardOil) => React.ReactNode, boolean][] = [
      [L.sheet.total, (o) => (o.total ? `${o.total.est ? "~" : ""}${n(o.total.v)}` : o.pTotal !== null ? n(o.pTotal) : "–"), true],
      [L.sheet.compounds, (o) => (o.compounds ? `${o.compounds.est ? "~" : ""}${n(o.compounds.v)}` : "–"), true],
      [L.sheet.method, (o) => o.method, false],
      [L.sheet.lab, (o) => o.lab ?? L.sheet.labNotNamed, false],
      [L.sheet.harvest, (o) => o.harvest ?? L.harvestNotStated, false],
      [L.sheet.price, (o) => o.price ?? L.sheet.priceNotListed, false],
      [L.sheet.value, (o) => (o.value === null ? "–" : `${eur(o.value)} ${L.sheet.valueUnit}`), false],
      [L.sheet.ships, (o) => (o.regions.length ? o.regions.map((q) => L.regions[q]).join(", ") : L.sheet.shipsNotStated), false],
    ];
    const lab: React.CSSProperties = { fontFamily: SG, fontSize: ".82rem", color: dk(0.6) };
    return (
      <div>
        <p className="flex items-center justify-between">
          <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.3rem" }}>{L.compare.title}</span>
          <span className="flex items-center gap-4">
            <button type="button" onClick={() => { setPinned([]); setCmpOpen(false); }} className="underline" style={{ background: "none", border: "none", cursor: "pointer", fontFamily: SG, fontSize: ".9rem", color: dk(0.7) }}>{L.compare.clear}</button>
            <button type="button" onClick={() => setCmpOpen(false)} aria-label={L.compare.close} style={{ width: 40, height: 40, borderRadius: 999, border: `1px solid ${dk(0.25)}`, background: "none", color: "var(--ink-10)", fontFamily: SG, fontSize: "1.2rem", cursor: "pointer" }}>×</button>
          </span>
        </p>
        <div className="mt-5 overflow-x-auto">
          <div className="grid gap-x-5" style={{ gridTemplateColumns: `repeat(${pinnedOils.length}, minmax(9.5rem,1fr))` }}>
            {pinnedOils.map((o) => (
              <a key={o.id} {...link(o.harvest, o.id, false, "top")} onClickCapture={() => setCmpOpen(false)} className="block pb-4" style={{ textDecoration: "none", color: "var(--ink-10)" }}>
                <div className="relative overflow-hidden mb-3" style={{ aspectRatio: "4 / 3.4", borderRadius: 16, backgroundColor: "var(--surface)" }}>{Photo(o, "card")}</div>
                <span className="block" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.15rem", lineHeight: 1.1 }}>{o.brand}</span>
                <span className="block" style={{ fontFamily: UDC, fontWeight: 300, fontSize: "1.05rem", lineHeight: 1.15 }}>{o.oil}</span>
                <span className="block mt-1" style={lab}>{o.harvest}</span>
              </a>
            ))}
            {rows.map(([k, render, big]) => (
              <div key={k} className="contents">
                <div className="pt-3" style={{ ...lab, gridColumn: "1 / -1", borderTop: `1px solid ${dk(0.14)}` }}>{k}</div>
                {pinnedOils.map((o) => <div key={o.id} className="pb-3 pt-1" style={big ? { fontFamily: UDC, fontWeight: 300, fontSize: "2.1rem", letterSpacing: "-.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" } : { fontFamily: SG, fontSize: ".95rem", lineHeight: 1.45 }}>{render(o)}</div>)}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}
