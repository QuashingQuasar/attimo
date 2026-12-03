import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

// The Polyphenol Index as one instrument: a graduated scale with every oil of a
// harvest pinned at its own height. Position is the measurement, so the gaps
// between oils are true to the numbers. Picking an oil opens its sheet beside
// the scale: the answer first, then the evidence, then how to buy it.
//
// Every harvest and every oil is also an address. The server renders each one
// with its own heading, sentence, sheet and table, so the facts are in the HTML
// for readers and assistants that run no script. In the browser the same
// component moves between those addresses in place, without a page load.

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
};
/** One address: a harvest, or one oil in a harvest. `path` is relative to the index root ("" = the root itself). */
export type PageState = { path: string; harvest: string | null; oilId: string | null; title: string; h1: string; sentence: string };
export type ScaleCopy = {
  harvestNotStated: string; oils: string; oil: string; soFar: string;
  measure: string; lenses: Record<Lens, string>; axis: Record<Lens, string>;
  shipsTo: string; anywhere: string; regions: Record<string, string>;
  supermarket: string; claim: string;
  measured: string; estimated: string;
  offScale: Record<Lens, string>;
  sheet: {
    rank: string; of: string; unranked: string;
    compounds: string; total: string; unit: string;
    times: string; measuredLine: string; estimatedLine: string; printedOnly: string; none: string;
    madeOf: string; oleocanthal: string; oleacein: string; other: string;
    evidence: string; lab: string; labNotNamed: string; method: string; harvest: string; report: string; reportView: string; reportPending: string; reportNone: string; also: string;
    buy: string; price: string; priceNotListed: string; value: string; valueUnit: string; ships: string; shipsNotStated: string; producer: string;
    pin: string; unpin: string;
  };
  compare: { title: string; clear: string; hint: string; open: string; needTwo: string; close: string };
  nav: { index: string; previous: string; next: string; keys: string };
  table: { summary: string; cols: string[]; printed: string; viewable: string; none: string; pending: string };
};
type Lens = "compounds" | "total" | "value" | "price";

const INK = "#10221B", PAPER = "#FFFAEA", LIME = "#CDDB2D", SAGE = "#9DAE84";
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const ink = (a: number) => `rgba(16,34,27,${a})`;
// Injected as raw CSS: as a text child React would escape the quotes and the
// server and browser copies would differ.
const CSS = `.ix-row{transition:top .55s cubic-bezier(.2,.7,.2,1),opacity .2s}.ix-row:hover .ix-name{box-shadow:inset 0 -.5em 0 rgba(205,219,45,.55)}.ix-scroll{scrollbar-width:none}.ix-scroll::-webkit-scrollbar{display:none}
@keyframes ix-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes ix-up{from{transform:translateY(100%)}to{transform:none}}
@keyframes ix-fade{from{opacity:0}to{opacity:1}}
.ix-in{animation:ix-in .28s cubic-bezier(.2,.7,.2,1)}
.ix-up{animation:ix-up .34s cubic-bezier(.2,.8,.2,1)}
.ix-fade{animation:ix-fade .2s ease}
.ix-add{opacity:0;transition:opacity .15s}.ix-rowwrap:hover .ix-add,.ix-add:focus-visible,.ix-add[aria-pressed="true"]{opacity:1}
@media (prefers-reduced-motion:reduce){.ix-in,.ix-up,.ix-fade{animation:none}.ix-row{transition:none}}`;
const SUPERMARKET = { compounds: 65, total: 150 };
const EU_CLAIM_TOTAL = 250;
const ROW = 54;

const n = (v: number) => Math.round(v).toLocaleString("en-US");
const eur = (v: number) => `€${v.toFixed(2)}`;
const fill = (s: string, vars: Record<string, string | number>) => Object.entries(vars).reduce((a, [k, v]) => a.split(`{${k}}`).join(String(v)), s);
const niceStep = (max: number) => (max > 1600 ? 500 : max > 700 ? 250 : max > 240 ? 100 : max > 80 ? 20 : max > 30 ? 10 : 5);

export default function IndexScale({ oils, L, defaultHarvest, nextHarvest, base, states, initialPath, sub, updated }: {
  oils: BoardOil[]; L: ScaleCopy; defaultHarvest: string; nextHarvest: string;
  /** Root address of the index, without a trailing slash. */ base: string;
  states: PageState[]; initialPath: string; sub: string; updated: string;
}) {
  const byPath = useMemo(() => new Map(states.map((st) => [st.path, st])), [states]);
  const start = byPath.get(initialPath) ?? states[0];
  const harvests = useMemo(() => [...new Set(oils.map((o) => o.harvest))].sort((a, b) => Number(b !== null) - Number(a !== null) || (b ?? "").localeCompare(a ?? "")), [oils]);
  const [harvest, setHarvest] = useState<string | null>(start.harvest);
  const [lens, setLens] = useState<Lens>("total");
  const [region, setRegion] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string[]>([]);
  // Below the two-column layout the oil's sheet opens as a panel over the scale.
  const [phone, setPhone] = useState(false);
  const [panel, setPanel] = useState(false);
  const [cmpOpen, setCmpOpen] = useState(false);

  const value = (o: BoardOil): number | null => (lens === "compounds" ? o.compounds?.v ?? null : lens === "total" ? o.total?.v ?? null : lens === "value" ? o.value : o.priceEur500);
  const isEst = (o: BoardOil) => (lens === "compounds" ? !!o.compounds?.est : lens === "total" ? !!o.total?.est : false);
  const lowerIsBetter = lens === "value" || lens === "price";
  const show = (o: BoardOil) => {
    const v = value(o);
    if (v === null) return "–";
    return lens === "value" || lens === "price" ? eur(v) : `${isEst(o) ? "~" : ""}${n(v)}`;
  };

  const inHarvest = oils.filter((o) => o.harvest === harvest);
  const onScale = inHarvest.filter((o) => value(o) !== null).sort((a, b) => (lowerIsBetter ? value(a)! - value(b)! : value(b)! - value(a)!));
  const offScale = inHarvest.filter((o) => value(o) === null);
  const dim = (o: BoardOil) => !!region && !o.regions.includes(region);

  const [sel, setSel] = useState<string | null>(start.oilId);
  // The root shows the default harvest under its own heading. Each harvest
  // also has its own address, which stays put when the default moves on.
  const [atRoot, setAtRoot] = useState(initialPath === "");

  // Addresses.
  const hSlug = (h: string | null) => (h ? h.replace("/", "-") : "not-stated");
  const pathFor = (h: string | null, id: string | null) => {
    const o = id ? oils.find((x) => x.id === id) : null;
    return o ? `${hSlug(h)}/${o.slug}` : hSlug(h);
  };
  const url = (path: string) => (path ? `${base}/${path}` : base);
  const here = (atRoot && !sel ? byPath.get("") : byPath.get(pathFor(harvest, sel))) ?? start;
  const go = (h: string | null, id: string | null, scroll = false, root = false) => {
    setHarvest(h); setSel(id); setAtRoot(root);
    const st = byPath.get(root ? "" : pathFor(h, id));
    if (typeof window !== "undefined" && st) {
      window.history.pushState({ path: st.path }, "", url(st.path));
      document.title = st.title;
      if (scroll) setPanel(true);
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
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setPhone(mq.matches);
    on();
    // Landing straight on an oil's address on a phone shows that oil first.
    if (mq.matches && start.oilId) setPanel(true);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const lock = (panel && phone) || cmpOpen;
    document.body.style.overflow = lock ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [panel, phone, cmpOpen]);
  // A link that is a real address for crawlers and an instant move for readers.
  const link = (h: string | null, id: string | null, scroll = false, root = false) => ({
    href: url(root ? "" : pathFor(h, id)),
    onClick: (e: React.MouseEvent) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(h, id, scroll, root); },
  });

  const selected = inHarvest.find((o) => o.id === sel) ?? onScale[0] ?? inHarvest[0] ?? null;

  // Width decides how much room the annotations left of the axis get.
  const wrap = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number; top: number } | null>(null);
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setNarrow(el.clientWidth < 520));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Geometry. The axis runs top (best) to bottom; labels are pushed apart to
  // stay readable and a leader line ties each one to its true height.
  const AX = narrow ? 58 : 132;
  const TOP = 34, BOTTOM = 30;
  const vals = onScale.map((o) => value(o)!);
  const rawMax = Math.max(1, ...vals, ...(lens === "compounds" ? [SUPERMARKET.compounds] : lens === "total" ? [EU_CLAIM_TOTAL] : []));
  const step = niceStep(rawMax);
  const max = Math.ceil((rawMax * 1.04) / step) * step;
  const H = Math.max(440, onScale.length * ROW + TOP + BOTTOM + 24);
  const y = (v: number) => (lowerIsBetter ? TOP + (v / max) * (H - TOP - BOTTOM) : TOP + (1 - v / max) * (H - TOP - BOTTOM));
  const labelY = useMemo(() => {
    const want = onScale.map((o) => y(value(o)!));
    const out: number[] = [];
    want.forEach((w, i) => out.push(i === 0 ? Math.max(w, TOP + 6) : Math.max(w, out[i - 1] + ROW)));
    const floor = H - BOTTOM + 4;
    for (let i = out.length - 1; i >= 0; i--) {
      const cap = i === out.length - 1 ? floor : out[i + 1] - ROW;
      if (out[i] > cap) out[i] = cap;
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [harvest, lens, narrow, oils]);

  const ticks: number[] = [];
  for (let t = 0; t <= max + 0.001; t += step / 5) ticks.push(Math.round(t * 100) / 100);
  const marks = lens === "compounds" ? [{ v: SUPERMARKET.compounds, text: L.supermarket }] : lens === "total" ? [{ v: SUPERMARKET.total, text: L.supermarket }, { v: EU_CLAIM_TOTAL, text: L.claim }] : [];
  const LX = AX + (narrow ? 34 : 58);

  const tab = (active: boolean): React.CSSProperties => ({
    fontFamily: SG, fontSize: "1rem", fontWeight: active ? 600 : 400, color: active ? INK : ink(0.55), background: "none", border: "none", padding: "0 .1em", cursor: "pointer", whiteSpace: "nowrap",
    boxShadow: active ? `inset 0 -.55em 0 ${LIME}` : "none", transition: "box-shadow .2s, color .2s",
  });
  const quiet: React.CSSProperties = { fontFamily: SG, fontSize: ".86rem", color: ink(0.55) };
  // Arrow keys walk the scale.
  const walk = (d: 1 | -1) => {
    const i = onScale.findIndex((o) => o.id === selected?.id);
    const nxt = onScale[i + d];
    if (nxt) go(harvest, nxt.id);
  };
  const togglePin = (id: string) => setPinned((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 3 ? p : [...p, id]));
  const pinnedOils = pinned.map((id) => oils.find((o) => o.id === id)).filter((o): o is BoardOil => !!o);

  const rankOf = (o: BoardOil) => {
    const list = oils.filter((x) => x.harvest === o.harvest && x.total).sort((a, b) => b.total!.v - a.total!.v);
    const i = list.findIndex((x) => x.id === o.id);
    return i < 0 ? null : { pos: i + 1, of: list.length };
  };

  return (
    <div style={{ color: INK }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* The page's own heading and sentence: they change with the address. */}
      <p className="flex flex-wrap items-baseline justify-between gap-3" style={{ fontFamily: SG, fontSize: ".95rem", color: ink(0.6) }}>
        <span>
          <a {...link(defaultHarvest, null, false, true)} style={{ fontWeight: 600, color: INK }}>{L.nav.index}</a>
          {here.path !== "" && <> <span style={{ color: ink(0.35) }}>/</span> <a {...link(harvest, null)} style={{ color: here.oilId ? ink(0.7) : INK }}>{harvest ?? L.harvestNotStated}</a></>}
          {here.oilId && selected && <> <span style={{ color: ink(0.35) }}>/</span> <span style={{ color: INK }}>{selected.brand} {selected.oil}</span></>}
        </span>
        <span>{updated}</span>
      </p>
      <h1 className="mt-6" style={{ fontFamily: UDC, fontWeight: 300, fontSize: here.path === "" ? "clamp(2.3rem,5.2vw,4.9rem)" : "clamp(2rem,4.2vw,3.8rem)", lineHeight: 0.98, letterSpacing: "-.04em", maxWidth: here.path === "" ? "17ch" : "22ch", color: INK }}>{here.h1}</h1>
      <p className="mt-7" style={{ fontFamily: SG, fontSize: "clamp(1.05rem,1.3vw,1.25rem)", lineHeight: 1.55, maxWidth: "62ch", color: ink(0.8) }}>{here.sentence}{here.path === "" ? ` ${sub}` : ""}</p>

      {/* Harvest: rankings never cross harvest years, so this is the first choice. */}
      <div className="ix-scroll mt-14 md:mt-16 flex items-baseline gap-x-8 gap-y-3 overflow-x-auto md:flex-wrap md:overflow-visible pb-1">
        {harvests.map((h) => {
          const active = h === harvest;
          const c = oils.filter((o) => o.harvest === h).length;
          return (
            <a key={h ?? "none"} {...link(h, null)} aria-current={active ? "page" : undefined} className="flex-shrink-0 text-left block" style={{ textDecoration: "none", color: active ? INK : ink(0.4) }}>
              <span style={{ fontFamily: UDC, fontWeight: active ? 700 : 300, fontSize: "clamp(1.7rem,3vw,2.6rem)", letterSpacing: "-.03em", lineHeight: 1, boxShadow: active ? `inset 0 -.42em 0 ${LIME}` : "none", transition: "box-shadow .2s" }}>{h ?? L.harvestNotStated}</span>
              <span className="block mt-2" style={{ ...quiet, color: active ? ink(0.7) : ink(0.45) }}>{c === 1 ? L.oil : fill(L.oils, { n: c })}{h === nextHarvest ? ` ${L.soFar}` : ""}</span>
            </a>
          );
        })}
      </div>

      <div className="mt-9 pt-5 flex flex-wrap items-baseline gap-x-10 gap-y-3" style={{ borderTop: `1px solid ${ink(0.9)}` }}>
        <div className="ix-scroll flex items-baseline gap-x-5 overflow-x-auto md:flex-wrap max-w-full">
          <span className="flex-shrink-0" style={quiet}>{L.measure}</span>
          {(Object.keys(L.lenses) as Lens[]).map((k) => <button key={k} type="button" onClick={() => setLens(k)} aria-pressed={lens === k} style={tab(lens === k)}>{L.lenses[k]}</button>)}
        </div>
        <div className="ix-scroll flex items-baseline gap-x-5 overflow-x-auto md:flex-wrap max-w-full">
          <span className="flex-shrink-0" style={quiet}>{L.shipsTo}</span>
          <button type="button" onClick={() => setRegion(null)} aria-pressed={!region} style={tab(!region)}>{L.anywhere}</button>
          {["EU", "UK", "US"].map((r) => <button key={r} type="button" onClick={() => setRegion(region === r ? null : r)} aria-pressed={region === r} style={tab(region === r)}>{L.regions[r]}</button>)}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)] gap-x-14 gap-y-12 items-start">
        {/* ── The scale ── */}
        <div ref={wrap} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); walk(1); } else if (e.key === "ArrowUp") { e.preventDefault(); walk(-1); } }}>
          <div className="relative" style={{ height: H }}>
            <svg width="100%" height={H} className="absolute inset-0" aria-hidden="true" style={{ overflow: "visible" }}>
              <line x1={AX} x2={AX} y1={TOP - 14} y2={H - BOTTOM + 8} stroke={INK} strokeWidth={1.5} />
              {ticks.map((t, i) => {
                const major = i % 5 === 0;
                return <line key={t} x1={AX - (major ? 12 : 6)} x2={AX} y1={y(t)} y2={y(t)} stroke={INK} strokeWidth={major ? 1.5 : 1} opacity={major ? 1 : 0.45} />;
              })}
              {ticks.filter((t, i) => i % 5 === 0 && (narrow || !marks.some((m) => Math.abs(y(m.v) - y(t)) < 13))).map((t) => (
                <text key={t} x={AX - 18} y={y(t) + 4} textAnchor="end" style={{ fontFamily: SG, fontSize: 12.5, fill: ink(0.6), fontVariantNumeric: "tabular-nums" }}>{lens === "value" || lens === "price" ? `€${t}` : n(t)}</text>
              ))}
              {marks.map((m) => (
                <line key={m.text} x1={AX - 16} x2={AX + 16} y1={y(m.v)} y2={y(m.v)} stroke={INK} strokeWidth={3} strokeDasharray="2 3" />
              ))}
              {onScale.map((o, i) => {
                const ty = y(value(o)!), ly = labelY[i] ?? ty;
                const on = selected?.id === o.id;
                const f = lens === "compounds" ? o.compounds : lens === "total" ? o.total : null;
                return (
                  <g key={o.id} opacity={dim(o) ? 0.25 : 1}>
                    {on && f?.est && <rect x={AX - 4} width={8} y={Math.max(TOP - 14, y(Math.min(f.high, max)))} height={Math.max(2, y(f.low) - Math.max(TOP - 14, y(Math.min(f.high, max))))} rx={4} fill={LIME} />}
                    <path d={`M${AX + 8},${ty} L${AX + 20},${ty} L${LX - 22},${ly} L${LX - 10},${ly}`} fill="none" stroke={INK} strokeWidth={on ? 1.6 : 1} opacity={on ? 1 : 0.35} />
                    <circle cx={AX} cy={ty} r={on ? 7 : 5} fill={on ? LIME : isEst(o) ? PAPER : INK} stroke={INK} strokeWidth={1.6} />
                  </g>
                );
              })}
            </svg>

            <span className="absolute" style={{ ...quiet, fontSize: ".78rem", left: 0, width: AX - 18, textAlign: "right", top: 0 }}>{L.axis[lens]}</span>
            {!narrow && marks.map((m) => (
              <span key={m.text} className="absolute text-right" style={{ ...quiet, fontSize: ".74rem", lineHeight: 1, left: 0, width: AX - 22, top: y(m.v) - 6, color: ink(0.7), whiteSpace: "nowrap" }}>{m.text}</span>
            ))}

            {onScale.map((o, i) => {
              const on = selected?.id === o.id;
              return (
                <div key={o.id} className="ix-row ix-rowwrap absolute" style={{ left: LX, right: 0, top: (labelY[i] ?? 0) - ROW / 2 + 3, height: ROW - 6, opacity: dim(o) ? 0.28 : 1 }}>
                {!phone && (
                  <button type="button" className="ix-add absolute" onClick={() => togglePin(o.id)} aria-pressed={pinned.includes(o.id)} aria-label={`${pinned.includes(o.id) ? L.sheet.unpin : L.sheet.pin}: ${o.brand} ${o.oil}`} title={pinned.includes(o.id) ? L.sheet.unpin : L.sheet.pin}
                    style={{ right: 0, top: (ROW - 6 - 26) / 2, width: 26, height: 26, borderRadius: 999, border: `1px solid ${INK}`, backgroundColor: pinned.includes(o.id) ? LIME : PAPER, color: INK, cursor: "pointer", fontFamily: SG, fontSize: "1rem", lineHeight: 1 }}>{pinned.includes(o.id) ? "✓" : "+"}</button>
                )}
                <a {...link(harvest, o.id, phone)} aria-current={on ? "true" : undefined} className="absolute flex items-center gap-3 text-left" style={{ left: 0, right: phone ? 0 : 38, top: 0, bottom: 0, textDecoration: "none", color: INK }}>
                  <span className="flex-shrink-0 text-right" style={{ width: narrow ? 16 : 22, fontFamily: SG, fontSize: ".82rem", color: ink(0.5), fontVariantNumeric: "tabular-nums" }}>{i + 1}</span>
                  {!narrow && (
                    <span className="flex-shrink-0 overflow-hidden" style={{ width: 30, height: 40, borderRadius: 4, backgroundColor: "#fff", border: `1px solid ${ink(0.12)}` }}>
                      {o.image && <img src={o.image} alt="" width={60} height={80} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate" style={{ fontFamily: UDC, fontSize: narrow ? "1rem" : "1.12rem", letterSpacing: "-.01em", lineHeight: 1.15 }}>
                      <span className="ix-name" style={{ fontWeight: 700, boxShadow: on ? `inset 0 -.5em 0 ${LIME}` : undefined }}>{o.brand}</span> <span style={{ fontWeight: 300 }}>{o.oil}</span>
                    </span>
                    <span className="block truncate mt-0.5" style={{ fontFamily: SG, fontSize: ".8rem", color: ink(0.55) }}>{o.sub}</span>
                  </span>
                  <span className="flex-shrink-0 text-right" style={{ fontFamily: UDC, fontWeight: on ? 700 : 300, fontSize: narrow ? "1.3rem" : "1.6rem", letterSpacing: "-.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{show(o)}</span>
                </a>
                </div>
              );
            })}
          </div>

          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1" style={quiet}>
            <span className="inline-flex items-center gap-2"><svg width="12" height="12"><circle cx="6" cy="6" r="4.5" fill={INK} stroke={INK} strokeWidth="1.4" /></svg>{L.measured}</span>
            <span className="inline-flex items-center gap-2"><svg width="12" height="12"><circle cx="6" cy="6" r="4.5" fill={PAPER} stroke={INK} strokeWidth="1.4" /></svg>{L.estimated}</span>
            {marks.map((m) => <span key={m.text} className="inline-flex items-center gap-2"><svg width="16" height="12"><line x1="0" x2="16" y1="6" y2="6" stroke={INK} strokeWidth="3" strokeDasharray="2 3" /></svg>{m.text}, {n(m.v)}</span>)}
          </p>

          {offScale.length > 0 && (
            <div className="mt-8 pt-5" style={{ borderTop: `1px solid ${ink(0.18)}` }}>
              <p className="mb-3" style={quiet}>{L.offScale[lens]}</p>
              <p style={{ fontFamily: UDC, fontSize: "1.05rem", lineHeight: 1.9 }}>
                {offScale.map((o, i) => (
                  <span key={o.id}>
                    {i > 0 && <span style={{ color: ink(0.3) }}> · </span>}
                    <a {...link(harvest, o.id, phone)} style={{ textDecoration: "none", color: INK, opacity: dim(o) ? 0.3 : 1 }}>
                      <span className="ix-name" style={{ fontWeight: 700, boxShadow: selected?.id === o.id ? `inset 0 -.5em 0 ${LIME}` : undefined }}>{o.brand}</span> <span style={{ fontWeight: 300 }}>{o.oil}</span>
                    </a>
                  </span>
                ))}
              </p>
            </div>
          )}
        </div>

        {/* ── The sheet of the chosen oil, or the comparison ── */}
        <div className="lg:sticky lg:top-28" id="ix-sheet">
          {selected && <div key={selected.id} className="ix-in">{Sheet(selected)}</div>}
        </div>
      </div>

      {/* The same harvest as plain text: for readers who want the table, and for anything that reads the HTML. */}
      <details className="mt-14" style={{ borderTop: `1px solid ${ink(0.9)}`, borderBottom: `1px solid ${ink(0.18)}` }}>
        <summary className="cursor-pointer py-4" style={{ fontFamily: SG, fontSize: "1rem", fontWeight: 600 }}>{fill(L.table.summary, { h: harvest ?? L.harvestNotStated })}</summary>
        <div className="overflow-x-auto pb-6">
          <table className="w-full border-collapse" style={{ fontFamily: SG, fontSize: ".9rem", minWidth: 820 }}>
            <thead>
              <tr>{L.table.cols.map((h) => <th key={h} className="text-left py-2 pr-5" style={{ fontWeight: 600, borderBottom: `1px solid ${INK}`, whiteSpace: "nowrap" }}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {[...inHarvest].sort((a, b) => (b.total?.v ?? -1) - (a.total?.v ?? -1)).map((o) => {
                const r = rankOf(o);
                return (
                  <tr key={o.id} style={{ borderBottom: `1px solid ${ink(0.12)}` }}>
                    <td className="py-2 pr-5" style={{ fontVariantNumeric: "tabular-nums" }}>{r?.pos ?? "–"}</td>
                    <td className="py-2 pr-5"><a {...link(harvest, o.id, phone)} style={{ fontWeight: 600, color: INK }}>{o.brand} {o.oil}</a></td>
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

      {/* Phone: the oil's sheet slides up over the scale. Swipe sideways to flip, down to close. */}
      {phone && panel && selected && (
        <div className="ix-fade fixed inset-0" style={{ zIndex: 70, backgroundColor: "rgba(16,34,27,.45)" }} onClick={() => setPanel(false)}>
          <div className="ix-up absolute left-0 right-0 bottom-0 overflow-y-auto" role="dialog" aria-modal="true" aria-label={`${selected.brand} ${selected.oil}`}
            style={{ maxHeight: "90vh", backgroundColor: PAPER, borderRadius: "20px 20px 0 0", padding: "0 20px 110px", boxShadow: "0 -12px 40px rgba(16,34,27,.25)", overscrollBehavior: "contain" }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, top: e.currentTarget.scrollTop }; }}
            onTouchEnd={(e) => {
              const t0 = touch.current; if (!t0) return;
              const dx = e.changedTouches[0].clientX - t0.x, dy = e.changedTouches[0].clientY - t0.y;
              if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) walk(dx < 0 ? 1 : -1);
              else if (dy > 110 && t0.top <= 0 && Math.abs(dy) > Math.abs(dx) * 1.6) setPanel(false);
              touch.current = null;
            }}>
            <div className="sticky top-0 flex items-center justify-between" style={{ backgroundColor: PAPER, padding: "10px 0 8px", zIndex: 1 }}>
              <span style={{ width: 36 }} />
              <span aria-hidden="true" style={{ width: 44, height: 5, borderRadius: 3, backgroundColor: ink(0.22) }} />
              <button type="button" onClick={() => setPanel(false)} aria-label={L.compare.close} style={{ width: 36, height: 36, borderRadius: 999, border: `1px solid ${ink(0.25)}`, background: "none", color: INK, fontFamily: SG, fontSize: "1.1rem", cursor: "pointer" }}>×</button>
            </div>
            <div key={selected.id} className="ix-in">{Sheet(selected)}</div>
          </div>
        </div>
      )}

      {/* The compare tray follows the reader once an oil is added. */}
      {pinnedOils.length > 0 && !cmpOpen && (
        <div className="ix-in fixed left-0 right-0 flex justify-center px-3" style={{ bottom: 14, zIndex: 80, pointerEvents: "none" }}>
          <div className="flex items-center gap-2 max-w-full" style={{ pointerEvents: "auto", backgroundColor: INK, color: PAPER, borderRadius: 999, padding: "8px 8px 8px 16px", boxShadow: "0 10px 30px rgba(16,34,27,.35)" }}>
            <span className="ix-scroll flex items-center gap-2 overflow-x-auto" style={{ fontFamily: SG, fontSize: ".88rem", whiteSpace: "nowrap" }}>
              {pinnedOils.map((o) => (
                <button key={o.id} type="button" onClick={() => togglePin(o.id)} aria-label={`${L.sheet.unpin}: ${o.brand} ${o.oil}`} className="flex-shrink-0" style={{ background: "rgba(255,250,234,.12)", border: "none", borderRadius: 999, padding: "6px 10px", color: PAPER, cursor: "pointer", fontFamily: SG, fontSize: ".86rem" }}>{o.brand} <span style={{ opacity: 0.6 }}>×</span></button>
              ))}
            </span>
            <button type="button" onClick={() => { setPanel(false); setCmpOpen(true); }} disabled={pinnedOils.length < 2} className="flex-shrink-0" style={{ backgroundColor: pinnedOils.length < 2 ? "rgba(255,250,234,.18)" : LIME, color: pinnedOils.length < 2 ? "rgba(255,250,234,.7)" : INK, border: "none", borderRadius: 999, padding: "9px 16px", cursor: pinnedOils.length < 2 ? "default" : "pointer", fontFamily: SG, fontSize: ".9rem", fontWeight: 600, whiteSpace: "nowrap" }}>{pinnedOils.length < 2 ? L.compare.needTwo : fill(L.compare.open, { n: pinnedOils.length })}</button>
          </div>
        </div>
      )}

      {cmpOpen && pinnedOils.length >= 2 && (
        <div className="ix-fade fixed inset-0 flex items-end lg:items-center justify-center" style={{ zIndex: 90, backgroundColor: "rgba(16,34,27,.5)" }} onClick={() => setCmpOpen(false)}>
          <div className="ix-up w-full overflow-y-auto" role="dialog" aria-modal="true" aria-label={L.compare.title} onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 1040, maxHeight: "90vh", backgroundColor: PAPER, borderRadius: phone ? "20px 20px 0 0" : 20, padding: phone ? "18px 20px 40px" : "34px 40px 40px", boxShadow: "0 24px 70px rgba(16,34,27,.4)" }}>
            {Compare()}
          </div>
        </div>
      )}
    </div>
  );

  function Figure(title: string, f: Fig | null, printed: string | null, printedMethod: string, base: number, big: boolean) {
    return (
      <div>
        <p style={quiet}>{title}</p>
        <p className="mt-1 flex items-baseline gap-2" style={{ fontVariantNumeric: "tabular-nums" }}>
          <span style={{ fontFamily: UDC, fontWeight: 300, fontSize: big ? "clamp(3.4rem,6vw,5.2rem)" : "clamp(2rem,3vw,2.6rem)", lineHeight: 0.95, letterSpacing: "-.04em", color: f ? INK : ink(0.3) }}>{f ? `${f.est ? "~" : ""}${n(f.v)}` : printed ?? "–"}</span>
          <span style={{ fontFamily: SG, fontSize: big ? "1rem" : ".9rem", color: ink(0.6) }}>{L.sheet.unit}</span>
        </p>
        <p className="mt-2" style={{ fontFamily: SG, fontSize: ".95rem", lineHeight: 1.5, color: ink(0.75) }}>
          {f && big && <>{fill(L.sheet.times, { x: Math.round(f.v / base) })} </>}
          {f ? (f.est ? fill(L.sheet.estimatedLine, { m: printedMethod, v: printed ?? "", low: n(f.low), high: n(f.high) }) : fill(L.sheet.measuredLine, { m: printedMethod })) : printed ? fill(L.sheet.printedOnly, { m: printedMethod }) : L.sheet.none}
        </p>
      </div>
    );
  }

  function Sheet(o: BoardOil) {
    const r = rankOf(o);
    const other = o.pTotal !== null && o.pCompounds !== null ? Math.max(0, o.pTotal - o.pCompounds) : null;
    const facts = (rows: [string, React.ReactNode][]) => (
      <dl className="grid grid-cols-[6.2rem_minmax(0,1fr)] gap-x-4" style={{ fontFamily: SG, fontSize: ".95rem", lineHeight: 1.5 }}>
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="py-2" style={{ color: ink(0.55), borderTop: `1px solid ${ink(0.14)}` }}>{k}</dt>
            <dd className="py-2" style={{ borderTop: `1px solid ${ink(0.14)}` }}>{v}</dd>
          </div>
        ))}
      </dl>
    );
    const out = (href: string, text: string, own: boolean) => <a href={href} style={{ boxShadow: `inset 0 -.5em 0 ${LIME}`, fontWeight: 600, color: INK }} {...(own ? {} : { rel: "nofollow noopener", target: "_blank" })}>{text} ↗</a>;
    const idx = onScale.findIndex((x) => x.id === o.id);
    const prev = idx > 0 ? onScale[idx - 1] : null, next = idx >= 0 && idx < onScale.length - 1 ? onScale[idx + 1] : null;
    const pager = (x: BoardOil | null, label: string, arrow: string, right: boolean) =>
      x ? <a {...link(harvest, x.id)} aria-label={`${label}: ${x.brand} ${x.oil}`} title={`${x.brand} ${x.oil}`} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, border: `1px solid ${INK}`, borderRadius: 999, color: INK, textDecoration: "none", fontFamily: SG, fontSize: "1.05rem", marginLeft: right ? 8 : 0 }}>{arrow}</a>
        : <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, border: `1px solid ${ink(0.18)}`, borderRadius: 999, color: ink(0.25), fontFamily: SG, fontSize: "1.05rem", marginLeft: right ? 8 : 0 }}>{arrow}</span>;
    return (
      <article>
        <div className="flex items-center justify-end mb-3">{pager(prev, L.nav.previous, "↑", false)}{pager(next, L.nav.next, "↓", true)}</div>
        <p style={quiet}>{r ? <>{L.sheet.rank} <span style={{ color: INK, fontWeight: 600 }}>{r.pos}</span> {fill(L.sheet.of, { n: r.of })} · {o.harvest}</> : <>{L.sheet.unranked} · {o.harvest ?? L.harvestNotStated}</>}</p>
        <h2 className="mt-2" style={{ fontFamily: UDC, fontSize: "clamp(1.7rem,2.6vw,2.3rem)", letterSpacing: "-.025em", lineHeight: 1.05, color: INK }}>
          <span style={{ fontWeight: 700 }}>{o.brand}</span> <span style={{ fontWeight: 300 }}>{o.oil}</span>
        </h2>
        <p className="mt-1.5" style={{ fontFamily: SG, fontSize: "1rem", color: ink(0.65) }}>{o.sub}</p>

        <div className="mt-7 pt-6 grid gap-7" style={{ borderTop: `1.5px solid ${INK}` }}>
          {Figure(L.sheet.total, o.total, o.pTotal !== null ? n(o.pTotal) : null, o.pTotalMethod, SUPERMARKET.total, true)}
          {Figure(L.sheet.compounds, o.compounds, o.pCompounds !== null ? `${n(o.pOleocanthal!)} + ${n(o.pOleacein!)}` : null, o.method, SUPERMARKET.compounds, false)}
          {other !== null && o.pTotal! > 0 && (
            <div>
              <p style={quiet}>{fill(L.sheet.madeOf, { m: o.method })}</p>
              <div className="mt-2 flex" style={{ height: 12, border: `1px solid ${INK}` }}>
                <div style={{ width: `${(o.pOleocanthal! / o.pTotal!) * 100}%`, backgroundColor: INK }} />
                <div style={{ width: `${(o.pOleacein! / o.pTotal!) * 100}%`, backgroundColor: SAGE, borderLeft: `1px solid ${PAPER}` }} />
              </div>
              <p className="mt-2" style={{ fontFamily: SG, fontSize: ".86rem", color: ink(0.7) }}>
                <b style={{ fontWeight: 600, color: INK }}>{n(o.pOleocanthal!)}</b> {L.sheet.oleocanthal} · <b style={{ fontWeight: 600, color: INK }}>{n(o.pOleacein!)}</b> {L.sheet.oleacein} · <b style={{ fontWeight: 600, color: INK }}>{n(other)}</b> {L.sheet.other}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8">
          <p className="mb-2" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.05rem" }}>{L.sheet.evidence}</p>
          {facts([
            [L.sheet.lab, o.lab ?? L.sheet.labNotNamed],
            [L.sheet.method, o.methodLine],
            [L.sheet.harvest, [o.harvest ?? L.harvestNotStated, o.harvestNote].filter(Boolean).join(" · ")],
            [L.sheet.report, o.reportStatus === "viewable" ? out(o.reportHref, L.sheet.reportView, o.mine) : o.reportStatus === "pending" ? L.sheet.reportPending : L.sheet.reportNone],
            ...(o.also.length ? [[L.sheet.also, o.also.join(" · ")] as [string, React.ReactNode]] : []),
          ])}
        </div>

        <div className="mt-7">
          <p className="mb-2" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.05rem" }}>{L.sheet.buy}</p>
          {facts([
            [L.sheet.price, <>{o.price ?? L.sheet.priceNotListed}{o.availability ? ` · ${o.availability}` : ""}</>],
            ...(o.value !== null ? [[L.sheet.value, `${eur(o.value)} ${L.sheet.valueUnit}`] as [string, React.ReactNode]] : []),
            [L.sheet.ships, o.regions.length ? o.regions.map((x) => L.regions[x]).join(", ") : L.sheet.shipsNotStated],
            [L.sheet.producer, out(o.sourceUrl, o.sourceUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, ""), o.mine)],
          ])}
        </div>

        {o.note && <p className="mt-6" style={{ fontFamily: SG, fontSize: ".98rem", lineHeight: 1.6, color: ink(0.75) }}>{o.note}</p>}

        <p className="mt-6" style={quiet}>
          <button type="button" onClick={() => togglePin(o.id)} disabled={!pinned.includes(o.id) && pinned.length >= 3} style={{ background: "none", border: `1px solid ${INK}`, borderRadius: 4, padding: ".5rem .85rem", cursor: "pointer", fontFamily: SG, fontSize: ".9rem", fontWeight: 600, color: INK }}>{pinned.includes(o.id) ? L.sheet.unpin : L.sheet.pin}</button>

        </p>
      </article>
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
      [L.sheet.ships, (o) => (o.regions.length ? o.regions.map((x) => L.regions[x]).join(", ") : L.sheet.shipsNotStated), false],
    ];
    return (
      <div>
        <p className="flex items-baseline justify-between" style={quiet}>
          <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.05rem", color: INK }}>{L.compare.title}</span>
          <span className="flex items-center gap-4">
            <button type="button" onClick={() => { setPinned([]); setCmpOpen(false); }} className="underline" style={{ background: "none", border: "none", cursor: "pointer", font: "inherit", color: ink(0.7) }}>{L.compare.clear}</button>
            <button type="button" onClick={() => setCmpOpen(false)} aria-label={L.compare.close} style={{ width: 36, height: 36, borderRadius: 999, border: `1px solid ${ink(0.25)}`, background: "none", color: INK, fontFamily: SG, fontSize: "1.1rem", cursor: "pointer" }}>×</button>
          </span>
        </p>
        <div className="mt-4 overflow-x-auto">
          <div className="grid gap-x-5" style={{ gridTemplateColumns: `repeat(${pinnedOils.length}, minmax(9rem,1fr))`, borderTop: `1.5px solid ${INK}` }}>
            {pinnedOils.map((o) => (
              <div key={o.id} className="py-4">
                <button type="button" onClick={() => { setCmpOpen(false); go(o.harvest, o.id, phone); }} className="text-left" style={{ background: "none", border: "none", padding: 0, cursor: "pointer", color: INK }}>
                  <span className="block" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.15rem", lineHeight: 1.1 }}>{o.brand}</span>
                  <span className="block" style={{ fontFamily: UDC, fontWeight: 300, fontSize: "1.05rem", lineHeight: 1.15 }}>{o.oil}</span>
                </button>
                <span className="block mt-1" style={{ ...quiet, fontSize: ".8rem" }}>{o.harvest}</span>
              </div>
            ))}
            {rows.map(([k, render, big]) => (
              <div key={k} className="contents">
                <div className="pt-3" style={{ ...quiet, fontSize: ".8rem", gridColumn: "1 / -1", borderTop: `1px solid ${ink(0.14)}` }}>{k}</div>
                {pinnedOils.map((o) => (
                  <div key={o.id} className="pb-3 pt-1" style={big ? { fontFamily: UDC, fontWeight: 300, fontSize: "2rem", letterSpacing: "-.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" } : { fontFamily: SG, fontSize: ".93rem", lineHeight: 1.45 }}>{render(o)}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}
