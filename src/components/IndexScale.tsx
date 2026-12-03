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

// A dark stage with chartreuse as the light. FG/BG are the page's own text and
// ground; DARK is ink on the bright blocks.
const DARK = "#10221B", GREEN = "#1B4229", PANEL = "#16301F", CREAM = "#FFFAEA", LIME = "#CDDB2D", SOFT = "#B3E58C", SAGE = "#9DAE84";
const FG = CREAM, BG = DARK;
const dk = (a: number) => `rgba(16,34,27,${a})`;
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const fg = (a: number) => `rgba(255,250,234,${a})`;
// Injected as raw CSS: as a text child React would escape the quotes and the
// server and browser copies would differ.
const CSS = `.ix-row{transition:top .55s cubic-bezier(.2,.7,.2,1),opacity .2s}.ix-rowwrap:hover .ix-name,.ix-off:hover .ix-name{color:#CDDB2D}.ix-rowwrap:hover .ix-fig{color:#CDDB2D}.ix-scroll{scrollbar-width:none}.ix-scroll::-webkit-scrollbar{display:none}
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
  const H = Math.max(470, onScale.length * ROW + TOP + BOTTOM + 24);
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
    fontFamily: SG, fontSize: "1rem", fontWeight: active ? 600 : 400, color: active ? DARK : fg(0.75), background: active ? LIME : fg(0.08), border: "none", borderRadius: 999, padding: ".5rem .95rem", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
    transition: "background-color .2s, color .2s",
  });
  const quiet: React.CSSProperties = { fontFamily: SG, fontSize: ".86rem", color: fg(0.55) };
  const quietDark: React.CSSProperties = { fontFamily: SG, fontSize: ".86rem", color: dk(0.6) };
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
    <div style={{ color: FG }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* The page's own heading and sentence: they change with the address. */}
      <p className="flex flex-wrap items-baseline justify-between gap-3" style={{ fontFamily: SG, fontSize: ".95rem", color: fg(0.6) }}>
        <span>
          <a {...link(defaultHarvest, null, false, true)} style={{ fontWeight: 600, color: FG }}>{L.nav.index}</a>
          {here.path !== "" && <> <span style={{ color: fg(0.35) }}>/</span> <a {...link(harvest, null)} style={{ color: here.oilId ? fg(0.7) : FG }}>{harvest ?? L.harvestNotStated}</a></>}
          {here.oilId && selected && <> <span style={{ color: fg(0.35) }}>/</span> <span style={{ color: FG }}>{selected.brand} {selected.oil}</span></>}
        </span>
        <span>{updated}</span>
      </p>
      <h1 className="mt-6" style={{ fontFamily: UDC, fontWeight: 300, fontSize: here.path === "" ? "clamp(2.3rem,5.2vw,4.9rem)" : "clamp(2rem,4.2vw,3.8rem)", lineHeight: 0.98, letterSpacing: "-.04em", maxWidth: here.path === "" ? "17ch" : "22ch", color: FG }}>{here.h1}</h1>
      <p className="mt-7" style={{ fontFamily: SG, fontSize: "clamp(1.05rem,1.3vw,1.25rem)", lineHeight: 1.55, maxWidth: "62ch", color: fg(0.8) }}>{here.sentence}{here.path === "" ? ` ${sub}` : ""}</p>

      {/* Harvest: rankings never cross harvest years, so this is the first choice. */}
      <div className="ix-scroll mt-14 md:mt-16 flex items-baseline gap-x-8 gap-y-3 overflow-x-auto md:flex-wrap md:overflow-visible pb-1">
        {harvests.map((h) => {
          const active = h === harvest;
          const c = oils.filter((o) => o.harvest === h).length;
          return (
            <a key={h ?? "none"} {...link(h, null)} aria-current={active ? "page" : undefined} className="flex-shrink-0 text-left block" style={{ textDecoration: "none", color: active ? LIME : fg(0.38) }}>
              <span style={{ fontFamily: UDC, fontWeight: active ? 700 : 300, fontSize: "clamp(1.7rem,3vw,2.6rem)", letterSpacing: "-.03em", lineHeight: 1, transition: "color .2s" }}>{h ?? L.harvestNotStated}</span>
              <span className="block mt-2" style={{ ...quiet, color: active ? fg(0.7) : fg(0.45) }}>{c === 1 ? L.oil : fill(L.oils, { n: c })}{h === nextHarvest ? ` ${L.soFar}` : ""}</span>
            </a>
          );
        })}
      </div>

      <div className="mt-9 pt-6 flex flex-wrap items-center gap-x-10 gap-y-3" style={{ borderTop: `1px solid ${fg(0.18)}` }}>
        <div className="ix-scroll flex items-center gap-x-2 gap-y-2 overflow-x-auto md:flex-wrap max-w-full">
          <span className="flex-shrink-0 mr-2" style={quiet}>{L.measure}</span>
          {(Object.keys(L.lenses) as Lens[]).map((k) => <button key={k} type="button" onClick={() => setLens(k)} aria-pressed={lens === k} style={tab(lens === k)}>{L.lenses[k]}</button>)}
        </div>
        <div className="ix-scroll flex items-center gap-x-2 gap-y-2 overflow-x-auto md:flex-wrap max-w-full">
          <span className="flex-shrink-0 mr-2" style={quiet}>{L.shipsTo}</span>
          <button type="button" onClick={() => setRegion(null)} aria-pressed={!region} style={tab(!region)}>{L.anywhere}</button>
          {["EU", "UK", "US"].map((r) => <button key={r} type="button" onClick={() => setRegion(region === r ? null : r)} aria-pressed={region === r} style={tab(region === r)}>{L.regions[r]}</button>)}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] gap-x-10 gap-y-10 items-stretch">
        {/* ── The scale ── */}
        <div ref={wrap} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); walk(1); } else if (e.key === "ArrowUp") { e.preventDefault(); walk(-1); } }}>
          <div className="relative" style={{ height: H }}>
            <svg width="100%" height={H} className="absolute inset-0" aria-hidden="true" style={{ overflow: "visible" }}>
              <defs>
                <linearGradient id="ix-col" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor={GREEN} /><stop offset=".35" stopColor="#5C7A2E" /><stop offset=".75" stopColor={SOFT} /><stop offset="1" stopColor={LIME} />
                </linearGradient>
              </defs>
              <rect x={AX - 7} width={14} y={TOP - 14} height={H - BOTTOM + 8 - (TOP - 14)} rx={7} fill="url(#ix-col)" />
              {ticks.map((t, i) => {
                const major = i % 5 === 0;
                return <line key={t} x1={AX - (major ? 20 : 13)} x2={AX - 10} y1={y(t)} y2={y(t)} stroke={FG} strokeWidth={major ? 1.5 : 1} opacity={major ? 0.9 : 0.35} />;
              })}
              {ticks.filter((t, i) => i % 5 === 0 && (narrow || !marks.some((m) => Math.abs(y(m.v) - y(t)) < 13))).map((t) => (
                <text key={t} x={AX - 26} y={y(t) + 4} textAnchor="end" style={{ fontFamily: SG, fontSize: 12.5, fill: fg(0.6), fontVariantNumeric: "tabular-nums" }}>{lens === "value" || lens === "price" ? `€${t}` : n(t)}</text>
              ))}
              {marks.map((m) => (
                <line key={m.text} x1={AX - 20} x2={AX + 18} y1={y(m.v)} y2={y(m.v)} stroke={FG} strokeWidth={2} strokeDasharray="2 3" />
              ))}
              {onScale.map((o, i) => {
                const ty = y(value(o)!), ly = labelY[i] ?? ty;
                const on = selected?.id === o.id;
                const f = lens === "compounds" ? o.compounds : lens === "total" ? o.total : null;
                return (
                  <g key={o.id} opacity={dim(o) ? 0.25 : 1}>
                    {on && f?.est && <rect x={AX - 11} width={22} y={Math.max(TOP - 14, y(Math.min(f.high, max)))} height={Math.max(2, y(f.low) - Math.max(TOP - 14, y(Math.min(f.high, max))))} rx={11} fill="none" stroke={FG} strokeWidth={1.5} />}
                    <path d={`M${AX + 9},${ty} L${AX + 20},${ty} L${LX - 22},${ly} L${LX - 10},${ly}`} fill="none" stroke={on ? LIME : FG} strokeWidth={on ? 1.8 : 1} opacity={on ? 1 : 0.3} />
                    {on && <circle cx={AX} cy={ty} r={15} fill={LIME} opacity={0.22} />}
                    <circle cx={AX} cy={ty} r={on ? 8 : 5.5} fill={on ? LIME : isEst(o) ? BG : FG} stroke={on ? DARK : FG} strokeWidth={on ? 2.5 : 1.6} />
                  </g>
                );
              })}
            </svg>

            <span className="absolute" style={{ ...quiet, fontSize: ".78rem", left: 0, width: AX - 26, textAlign: "right", top: 0 }}>{L.axis[lens]}</span>
            {!narrow && marks.map((m) => (
              <span key={m.text} className="absolute text-right" style={{ ...quiet, fontSize: ".74rem", lineHeight: 1, left: 0, width: AX - 28, top: y(m.v) - 6, color: fg(0.7), whiteSpace: "nowrap" }}>{m.text}</span>
            ))}

            {onScale.map((o, i) => {
              const on = selected?.id === o.id;
              return (
                <div key={o.id} className="ix-row ix-rowwrap absolute" style={{ left: LX, right: 0, top: (labelY[i] ?? 0) - ROW / 2 + 3, height: ROW - 6, opacity: dim(o) ? 0.28 : 1 }}>
                {!phone && (
                  <button type="button" className="ix-add absolute" onClick={() => togglePin(o.id)} aria-pressed={pinned.includes(o.id)} aria-label={`${pinned.includes(o.id) ? L.sheet.unpin : L.sheet.pin}: ${o.brand} ${o.oil}`} title={pinned.includes(o.id) ? L.sheet.unpin : L.sheet.pin}
                    style={{ right: 0, top: (ROW - 6 - 26) / 2, width: 26, height: 26, borderRadius: 999, border: `1px solid ${FG}`, backgroundColor: pinned.includes(o.id) ? LIME : "transparent", color: pinned.includes(o.id) ? DARK : FG, cursor: "pointer", fontFamily: SG, fontSize: "1rem", lineHeight: 1 }}>{pinned.includes(o.id) ? "✓" : "+"}</button>
                )}
                <a {...link(harvest, o.id, phone)} aria-current={on ? "true" : undefined} className="absolute flex items-center gap-3 text-left" style={{ left: 0, right: phone ? 0 : 38, top: 0, bottom: 0, textDecoration: "none", color: FG }}>
                  <span className="flex-shrink-0 text-right" style={{ width: narrow ? 16 : 22, fontFamily: SG, fontSize: ".82rem", color: fg(0.5), fontVariantNumeric: "tabular-nums" }}>{i + 1}</span>
                  {!narrow && (
                    <span className="flex-shrink-0 overflow-hidden" style={{ width: 34, height: 45, borderRadius: 6, backgroundColor: "#fff" }}>
                      {o.image && <img src={o.image} alt="" width={60} height={80} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate" style={{ fontFamily: UDC, fontSize: narrow ? "1rem" : "1.12rem", letterSpacing: "-.01em", lineHeight: 1.15 }}>
                      <span className="ix-name" style={{ fontWeight: 700, color: on ? LIME : undefined, transition: "color .15s" }}>{o.brand}</span> <span style={{ fontWeight: 300, color: on ? LIME : undefined }}>{o.oil}</span>
                    </span>
                    <span className="block truncate mt-0.5" style={{ fontFamily: SG, fontSize: ".8rem", color: fg(0.55) }}>{o.sub}</span>
                  </span>
                  <span className="ix-fig flex-shrink-0 text-right" style={{ fontFamily: UDC, fontWeight: on ? 700 : 300, fontSize: narrow ? "1.3rem" : "1.6rem", letterSpacing: "-.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums", color: on ? LIME : undefined, transition: "color .15s" }}>{show(o)}</span>
                </a>
                </div>
              );
            })}
          </div>

          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1" style={quiet}>
            <span className="inline-flex items-center gap-2"><svg width="12" height="12"><circle cx="6" cy="6" r="4.5" fill={FG} stroke={FG} strokeWidth="1.4" /></svg>{L.measured}</span>
            <span className="inline-flex items-center gap-2"><svg width="12" height="12"><circle cx="6" cy="6" r="4.5" fill={BG} stroke={FG} strokeWidth="1.4" /></svg>{L.estimated}</span>
            {marks.map((m) => <span key={m.text} className="inline-flex items-center gap-2"><svg width="16" height="12"><line x1="0" x2="16" y1="6" y2="6" stroke={FG} strokeWidth="3" strokeDasharray="2 3" /></svg>{m.text}, {n(m.v)}</span>)}
          </p>

          {offScale.length > 0 && (
            <div className="mt-8 pt-5" style={{ borderTop: `1px solid ${fg(0.18)}` }}>
              <p className="mb-3" style={quiet}>{L.offScale[lens]}</p>
              <p style={{ fontFamily: UDC, fontSize: "1.05rem", lineHeight: 1.9 }}>
                {offScale.map((o, i) => (
                  <span key={o.id}>
                    {i > 0 && <span style={{ color: fg(0.3) }}> · </span>}
                    <a {...link(harvest, o.id, phone)} className="ix-off" style={{ textDecoration: "none", color: selected?.id === o.id ? LIME : FG, opacity: dim(o) ? 0.3 : 1 }}>
                      <span className="ix-name" style={{ fontWeight: 700 }}>{o.brand}</span> <span style={{ fontWeight: 300 }}>{o.oil}</span>
                    </a>
                  </span>
                ))}
              </p>
            </div>
          )}
        </div>

        {/* ── The sheet of the chosen oil, or the comparison ── */}
        <div id="ix-sheet" className="min-w-0">
          {selected && <div key={selected.id} className="ix-in h-full">{Sheet(selected, "answer")}</div>}
        </div>
      </div>
      {selected && <div key={`d-${selected.id}`} className="ix-in mt-3 lg:mt-4">{Sheet(selected, "details")}</div>}

      {/* The same harvest as plain text: for readers who want the table, and for anything that reads the HTML. */}
      <details className="mt-14" style={{ borderTop: `1px solid ${fg(0.18)}`, borderBottom: `1px solid ${fg(0.18)}` }}>
        <summary className="cursor-pointer py-4" style={{ fontFamily: SG, fontSize: "1rem", fontWeight: 600 }}>{fill(L.table.summary, { h: harvest ?? L.harvestNotStated })}</summary>
        <div className="overflow-x-auto pb-6">
          <table className="w-full border-collapse" style={{ fontFamily: SG, fontSize: ".9rem", minWidth: 820 }}>
            <thead>
              <tr>{L.table.cols.map((h) => <th key={h} className="text-left py-2 pr-5" style={{ fontWeight: 600, borderBottom: `1px solid ${FG}`, whiteSpace: "nowrap" }}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {[...inHarvest].sort((a, b) => (b.total?.v ?? -1) - (a.total?.v ?? -1)).map((o) => {
                const r = rankOf(o);
                return (
                  <tr key={o.id} style={{ borderBottom: `1px solid ${fg(0.12)}` }}>
                    <td className="py-2 pr-5" style={{ fontVariantNumeric: "tabular-nums" }}>{r?.pos ?? "–"}</td>
                    <td className="py-2 pr-5"><a {...link(harvest, o.id, phone)} style={{ fontWeight: 600, color: FG }}>{o.brand} {o.oil}</a></td>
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
        <div className="ix-fade fixed inset-0" style={{ zIndex: 70, backgroundColor: "rgba(0,0,0,.6)" }} onClick={() => setPanel(false)}>
          <div className="ix-up absolute left-0 right-0 bottom-0 overflow-y-auto" role="dialog" aria-modal="true" aria-label={`${selected.brand} ${selected.oil}`}
            style={{ maxHeight: "90vh", backgroundColor: PANEL, borderRadius: "22px 22px 0 0", padding: "0 14px 110px", boxShadow: "0 -12px 40px rgba(0,0,0,.45)", overscrollBehavior: "contain" }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, top: e.currentTarget.scrollTop }; }}
            onTouchEnd={(e) => {
              const t0 = touch.current; if (!t0) return;
              const dx = e.changedTouches[0].clientX - t0.x, dy = e.changedTouches[0].clientY - t0.y;
              if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) walk(dx < 0 ? 1 : -1);
              else if (dy > 110 && t0.top <= 0 && Math.abs(dy) > Math.abs(dx) * 1.6) setPanel(false);
              touch.current = null;
            }}>
            <div className="sticky top-0 flex items-center justify-between" style={{ backgroundColor: PANEL, padding: "10px 6px 8px", zIndex: 1 }}>
              <span style={{ width: 36 }} />
              <span aria-hidden="true" style={{ width: 44, height: 5, borderRadius: 3, backgroundColor: fg(0.22) }} />
              <button type="button" onClick={() => setPanel(false)} aria-label={L.compare.close} style={{ width: 36, height: 36, borderRadius: 999, border: `1px solid ${fg(0.25)}`, background: "none", color: FG, fontFamily: SG, fontSize: "1.1rem", cursor: "pointer" }}>×</button>
            </div>
            <div key={selected.id} className="ix-in grid gap-3">{Sheet(selected, "answer")}{Sheet(selected, "details")}</div>
          </div>
        </div>
      )}

      {/* The compare tray follows the reader once an oil is added. */}
      {pinnedOils.length > 0 && !cmpOpen && (
        <div className="ix-in fixed left-0 right-0 flex justify-center px-3" style={{ bottom: 14, zIndex: 80, pointerEvents: "none" }}>
          <div className="flex items-center gap-2 max-w-full" style={{ pointerEvents: "auto", backgroundColor: CREAM, color: DARK, borderRadius: 999, padding: "8px 8px 8px 14px", boxShadow: "0 12px 36px rgba(0,0,0,.5)" }}>
            <span className="ix-scroll flex items-center gap-2 overflow-x-auto" style={{ fontFamily: SG, fontSize: ".88rem", whiteSpace: "nowrap" }}>
              {pinnedOils.map((o) => (
                <button key={o.id} type="button" onClick={() => togglePin(o.id)} aria-label={`${L.sheet.unpin}: ${o.brand} ${o.oil}`} className="flex-shrink-0" style={{ background: dk(0.1), border: "none", borderRadius: 999, padding: "6px 10px", color: DARK, cursor: "pointer", fontFamily: SG, fontSize: ".86rem" }}>{o.brand} <span style={{ opacity: 0.6 }}>×</span></button>
              ))}
            </span>
            <button type="button" onClick={() => { setPanel(false); setCmpOpen(true); }} disabled={pinnedOils.length < 2} className="flex-shrink-0" style={{ backgroundColor: pinnedOils.length < 2 ? dk(0.1) : DARK, color: pinnedOils.length < 2 ? dk(0.55) : LIME, border: "none", borderRadius: 999, padding: "9px 16px", cursor: pinnedOils.length < 2 ? "default" : "pointer", fontFamily: SG, fontSize: ".9rem", fontWeight: 600, whiteSpace: "nowrap" }}>{pinnedOils.length < 2 ? L.compare.needTwo : fill(L.compare.open, { n: pinnedOils.length })}</button>
          </div>
        </div>
      )}

      {cmpOpen && pinnedOils.length >= 2 && (
        <div className="ix-fade fixed inset-0 flex items-end lg:items-center justify-center" style={{ zIndex: 90, backgroundColor: "rgba(0,0,0,.65)" }} onClick={() => setCmpOpen(false)}>
          <div className="ix-up w-full overflow-y-auto" role="dialog" aria-modal="true" aria-label={L.compare.title} onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 1040, maxHeight: "90vh", backgroundColor: CREAM, color: DARK, borderRadius: phone ? "22px 22px 0 0" : 22, padding: phone ? "18px 20px 40px" : "34px 40px 40px", boxShadow: "0 24px 70px rgba(0,0,0,.55)" }}>
            {Compare()}
          </div>
        </div>
      )}
    </div>
  );

  // One figure. `c` is the ink of the block it sits on, `m` its muted tone.
  function Figure(title: string, f: Fig | null, printed: string | null, printedMethod: string, base: number, big: boolean, c: string, m: (a: number) => string) {
    return (
      <div>
        <p style={{ fontFamily: SG, fontSize: ".92rem", fontWeight: 600, color: m(0.7) }}>{title}</p>
        <p className="mt-1 flex items-baseline gap-2" style={{ fontVariantNumeric: "tabular-nums" }}>
          <span style={{ fontFamily: UDC, fontWeight: big ? 700 : 300, fontSize: big ? "clamp(4rem,7vw,6.2rem)" : "clamp(2.4rem,3.6vw,3.2rem)", lineHeight: 0.9, letterSpacing: "-.045em", color: f ? c : m(0.35) }}>{f ? `${f.est ? "~" : ""}${n(f.v)}` : printed ?? "–"}</span>
          <span style={{ fontFamily: SG, fontSize: big ? "1.05rem" : ".92rem", fontWeight: 600, color: m(0.7) }}>{L.sheet.unit}</span>
        </p>
        <p className="mt-3" style={{ fontFamily: SG, fontSize: ".95rem", lineHeight: 1.5, color: m(0.82) }}>
          {f && big && <b style={{ fontWeight: 700, color: c }}>{fill(L.sheet.times, { x: Math.round(f.v / base) })} </b>}
          {f ? (f.est ? fill(L.sheet.estimatedLine, { m: printedMethod, v: printed ?? "", low: n(f.low), high: n(f.high) }) : fill(L.sheet.measuredLine, { m: printedMethod })) : printed ? fill(L.sheet.printedOnly, { m: printedMethod }) : L.sheet.none}
        </p>
      </div>
    );
  }

  // The oil's profile in two parts. "answer" is the bright tile that sits beside
  // the scale at the same height: the figure, the two compounds and the way to
  // the producer. "details" runs under both, across the full width: the
  // evidence and the buying facts.
  function Sheet(o: BoardOil, part: "answer" | "details") {
    const r = rankOf(o);
    const other = o.pTotal !== null && o.pCompounds !== null ? Math.max(0, o.pTotal - o.pCompounds) : null;
    const facts = (rows: [string, React.ReactNode][], rule: string, key: string) => (
      <dl className="grid grid-cols-[6.2rem_minmax(0,1fr)] gap-x-4" style={{ fontFamily: SG, fontSize: ".95rem", lineHeight: 1.5 }}>
        {rows.map(([k, v], i) => (
          <div key={k} className="contents">
            <dt className="py-2.5" style={{ color: key, borderTop: i ? `1px solid ${rule}` : "none" }}>{k}</dt>
            <dd className="py-2.5" style={{ borderTop: i ? `1px solid ${rule}` : "none" }}>{v}</dd>
          </div>
        ))}
      </dl>
    );
    const out = (href: string, text: string, own: boolean, color: string) => <a href={href} className="underline underline-offset-4" style={{ fontWeight: 600, color }} {...(own ? {} : { rel: "nofollow noopener", target: "_blank" })}>{text} ↗</a>;
    const block: React.CSSProperties = { borderRadius: 20, padding: "clamp(20px,2.4vw,30px)" };

    if (part === "details") {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-3 lg:gap-4">
          <div style={{ ...block, backgroundColor: fg(0.07), border: `1px solid ${fg(0.14)}`, color: FG }}>
            <p className="mb-3" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.15rem", color: LIME }}>{L.sheet.evidence}</p>
            <div className={o.note ? "grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-x-10 gap-y-4" : undefined}>
              {facts([
                [L.sheet.lab, o.lab ?? L.sheet.labNotNamed],
                [L.sheet.method, o.methodLine],
                [L.sheet.harvest, [o.harvest ?? L.harvestNotStated, o.harvestNote].filter(Boolean).join(" · ")],
                [L.sheet.report, o.reportStatus === "viewable" ? out(o.reportHref, L.sheet.reportView, o.mine, LIME) : o.reportStatus === "pending" ? L.sheet.reportPending : L.sheet.reportNone],
                ...(o.also.length ? [[L.sheet.also, o.also.join(" · ")] as [string, React.ReactNode]] : []),
              ], fg(0.14), fg(0.55))}
              {o.note && <p className="md:pl-8" style={{ fontFamily: SG, fontSize: ".98rem", lineHeight: 1.6, color: fg(0.8), borderLeft: phone ? "none" : `1px solid ${fg(0.14)}` }}>{o.note}</p>}
            </div>
          </div>
          <div style={{ ...block, backgroundColor: CREAM, color: DARK }}>
            <p className="mb-3" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.15rem", color: DARK }}>{L.sheet.buy}</p>
            {facts([
              [L.sheet.price, <>{o.price ?? L.sheet.priceNotListed}{o.availability ? ` · ${o.availability}` : ""}</>],
              ...(o.value !== null ? [[L.sheet.value, `${eur(o.value)} ${L.sheet.valueUnit}`] as [string, React.ReactNode]] : []),
              [L.sheet.ships, o.regions.length ? o.regions.map((x) => L.regions[x]).join(", ") : L.sheet.shipsNotStated],
            ], dk(0.14), dk(0.6))}
          </div>
        </div>
      );
    }

    const idx = onScale.findIndex((x) => x.id === o.id);
    const prev = idx > 0 ? onScale[idx - 1] : null, next = idx >= 0 && idx < onScale.length - 1 ? onScale[idx + 1] : null;
    const pager = (x: BoardOil | null, label: string, arrow: string) => {
      const st: React.CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 999, textDecoration: "none", fontFamily: SG, fontSize: "1.05rem", marginLeft: 8 };
      return x ? <a {...link(harvest, x.id)} aria-label={`${label}: ${x.brand} ${x.oil}`} title={`${x.brand} ${x.oil}`} style={{ ...st, backgroundColor: DARK, color: LIME }}>{arrow}</a> : <span aria-hidden="true" style={{ ...st, backgroundColor: dk(0.12), color: dk(0.35) }}>{arrow}</span>;
    };
    const domain = o.sourceUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
    return (
      <article className="h-full flex flex-col" style={{ ...block, backgroundColor: LIME, color: DARK }}>
        <div className="flex items-start justify-between gap-3">
          <p style={{ fontFamily: SG, fontSize: ".95rem", fontWeight: 600, color: dk(0.75) }}>{r ? <>{L.sheet.rank} {r.pos} {fill(L.sheet.of, { n: r.of })} · {o.harvest}</> : <>{L.sheet.unranked} · {o.harvest ?? L.harvestNotStated}</>}</p>
          <div className="flex-shrink-0 -mt-1">{pager(prev, L.nav.previous, "↑")}{pager(next, L.nav.next, "↓")}</div>
        </div>
        <h2 className="mt-2" style={{ fontFamily: UDC, fontSize: "clamp(1.7rem,2.6vw,2.4rem)", letterSpacing: "-.025em", lineHeight: 1.05, color: DARK }}>
          <span style={{ fontWeight: 700 }}>{o.brand}</span> <span style={{ fontWeight: 300 }}>{o.oil}</span>
        </h2>
        <p className="mt-1.5" style={{ fontFamily: SG, fontSize: "1rem", color: dk(0.72) }}>{o.sub}</p>

        <div className="my-auto py-7">
          {Figure(L.sheet.total, o.total, o.pTotal !== null ? n(o.pTotal) : null, o.pTotalMethod, SUPERMARKET.total, true, DARK, dk)}
        </div>

        <div className="pt-6" style={{ borderTop: `1.5px solid ${dk(0.25)}` }}>
          {Figure(L.sheet.compounds, o.compounds, o.pCompounds !== null ? `${n(o.pOleocanthal!)} + ${n(o.pOleacein!)}` : null, o.method, SUPERMARKET.compounds, false, DARK, dk)}
          {other !== null && o.pTotal! > 0 && (
            <div className="mt-5">
              <div className="flex overflow-hidden" style={{ height: 14, borderRadius: 7, backgroundColor: dk(0.16) }} role="img" aria-label={fill(L.sheet.madeOf, { m: o.method })}>
                <div style={{ width: `${(o.pOleocanthal! / o.pTotal!) * 100}%`, backgroundColor: DARK }} />
                <div style={{ width: `${(o.pOleacein! / o.pTotal!) * 100}%`, backgroundColor: GREEN, borderLeft: `2px solid ${LIME}` }} />
              </div>
              <p className="mt-2" style={{ fontFamily: SG, fontSize: ".86rem", lineHeight: 1.45, color: dk(0.78) }}>
                {fill(L.sheet.madeOf, { m: o.method })}: <b style={{ fontWeight: 700, color: DARK }}>{n(o.pOleocanthal!)}</b> {L.sheet.oleocanthal} · <b style={{ fontWeight: 700, color: DARK }}>{n(o.pOleacein!)}</b> {L.sheet.oleacein} · <b style={{ fontWeight: 700, color: DARK }}>{n(other)}</b> {L.sheet.other}
              </p>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          <a href={o.sourceUrl} {...(o.mine ? {} : { rel: "nofollow noopener", target: "_blank" })} style={{ backgroundColor: DARK, color: LIME, borderRadius: 999, padding: ".85rem 1.25rem", fontFamily: SG, fontSize: ".95rem", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>{domain} ↗</a>
          <button type="button" onClick={() => togglePin(o.id)} disabled={!pinned.includes(o.id) && pinned.length >= 3} style={{ background: pinned.includes(o.id) ? DARK : "none", border: `1.5px solid ${DARK}`, borderRadius: 999, padding: ".85rem 1.25rem", cursor: "pointer", fontFamily: SG, fontSize: ".95rem", fontWeight: 600, color: pinned.includes(o.id) ? LIME : DARK, whiteSpace: "nowrap" }}>{pinned.includes(o.id) ? L.sheet.unpin : L.sheet.pin}</button>
        </div>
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
        <p className="flex items-baseline justify-between" style={quietDark}>
          <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.05rem", color: DARK }}>{L.compare.title}</span>
          <span className="flex items-center gap-4">
            <button type="button" onClick={() => { setPinned([]); setCmpOpen(false); }} className="underline" style={{ background: "none", border: "none", cursor: "pointer", font: "inherit", color: dk(0.7) }}>{L.compare.clear}</button>
            <button type="button" onClick={() => setCmpOpen(false)} aria-label={L.compare.close} style={{ width: 36, height: 36, borderRadius: 999, border: `1px solid ${dk(0.25)}`, background: "none", color: DARK, fontFamily: SG, fontSize: "1.1rem", cursor: "pointer" }}>×</button>
          </span>
        </p>
        <div className="mt-4 overflow-x-auto">
          <div className="grid gap-x-5" style={{ gridTemplateColumns: `repeat(${pinnedOils.length}, minmax(9rem,1fr))`, borderTop: `1.5px solid ${DARK}` }}>
            {pinnedOils.map((o) => (
              <div key={o.id} className="py-4">
                <button type="button" onClick={() => { setCmpOpen(false); go(o.harvest, o.id, phone); }} className="text-left" style={{ background: "none", border: "none", padding: 0, cursor: "pointer", color: DARK }}>
                  <span className="block" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.15rem", lineHeight: 1.1 }}>{o.brand}</span>
                  <span className="block" style={{ fontFamily: UDC, fontWeight: 300, fontSize: "1.05rem", lineHeight: 1.15 }}>{o.oil}</span>
                </button>
                <span className="block mt-1" style={{ ...quietDark, fontSize: ".8rem" }}>{o.harvest}</span>
              </div>
            ))}
            {rows.map(([k, render, big]) => (
              <div key={k} className="contents">
                <div className="pt-3" style={{ ...quietDark, fontSize: ".8rem", gridColumn: "1 / -1", borderTop: `1px solid ${dk(0.14)}` }}>{k}</div>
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
