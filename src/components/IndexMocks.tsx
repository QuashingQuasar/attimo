import { useEffect, useRef, useState } from "react";
import type { BoardOil } from "./IndexGallery";
import IndexDeck, { CardFront, FACE_CSS, cardId, boardOrder } from "./IndexDeck";
import { FRESHNESS, FRESH_KEYS, SCORE_WEIGHTS, type FreshKey } from "@/lib/polyphenolScore";
import { bottleField } from "@/lib/indexBottleFields";
import { OilPhoto, OilSheet } from "./IndexSheet";

// Four mockups of the Polyphenol Index on real data for one harvest, ranked on
// the Index score (src/lib/polyphenolScore.ts). Every figure is stated on IOC
// Method 2, estimated where the lab used another method ("~" marks an estimate).
//
// One visual idea runs through all four: each oil's total is drawn as a green
// column of light filling its box to its level, on one scale per harvest.
// Every oil opens the same sheet with everything we hold on it.
//
//   Lineup        the bottles on one shelf; choosing one opens its sheet below
//   Spotlight     one oil: its box and bottle beside the full sheet
//   Gallery       a tile per oil; choosing one opens it in place
//   Head to head  two oils on the same scale, figure by figure
//
// Mockups only: no addresses or structured data. `cut` maps an oil id (or the
// slug it shares with its other harvests) to a cut-out bottle photo.

const GROUND = "#0E1C15", LEAF = "#1B4229", LIME = "#CDDB2D";
// Theme tokens for the Index top (global.css, .ix-top); the fallbacks are the dark look.
const CREAM = "var(--ix-fg,#FFFAEA)", SAGE = "var(--ix-mute,#9BAA95)", GRD = "var(--ix-ground,#0E1C15)", ACC = "var(--ix-acc,#CDDB2D)";
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const cr = (a: number) => `color-mix(in srgb,${CREAM} ${Math.round(a * 1000) / 10}%,transparent)`;
const LIQUID = "#4C8A3F";
const PANEL = "var(--ix-panel,#152D20)";
const REGIONS: Record<string, string> = { EU: "Europe", UK: "United Kingdom", US: "United States" };
const n = (v: number) => Math.round(v).toLocaleString("en-US");
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-12" → "December 2026". */
const monthName = (ym: string) => { const m = /^(\d{4})-(\d{2})/.exec(ym); return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : ym; };
// A cut-out's URL carries its pixel height (?h=, see indexCutouts.ts); draw it no taller than 1.5 pixels per CSS pixel so it stays sharp.
const sharpHeight = (src: string) => { const m = /[?&]h=(\d+)/.exec(src); return m ? Math.round(Number(m[1]) / 1.5) : null; };
const eur = (v: number) => (Math.abs(v - Math.round(v)) < 0.005 ? `€${Math.round(v)}` : `€${v.toFixed(2)}`);

const CSS = `
.ix-fill{transform-origin:bottom;animation:ix-fill .9s cubic-bezier(.2,.75,.2,1) both}
@keyframes ix-fill{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.ix-in{animation:ix-in .32s cubic-bezier(.2,.7,.2,1) both}
@keyframes ix-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.ix-btn{cursor:pointer;transition:background-color .2s ease-out,color .2s ease-out,border-color .2s ease-out}
.ix-btn:focus-visible,.ix-col:focus-visible,.ix-thumb:focus-visible,.ix-tile:focus-visible,.ix-sel:focus-visible,.ix-link:focus-visible{outline:2px solid var(--ix-acc,#CDDB2D);outline-offset:3px}
.ix-col{cursor:pointer;background:none;border:none;padding:0;color:inherit}
.ix-col .ix-bottle,.ix-tile .ix-bottle{transition:transform .25s ease-out}
.ix-col:hover .ix-bottle,.ix-tile:hover .ix-bottle{transform:translateY(-5px)}
.ix-col .ix-lvl{transition:opacity .25s ease-out}
.ix-col:hover .ix-lvl{opacity:.85!important}
.ix-tile{cursor:pointer;transition:border-color .2s ease-out}
.ix-tile:hover{border-color:rgba(205,219,45,.55)}
.ix-link{color:var(--ix-acc,#CDDB2D);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.ix-link:hover{color:var(--ix-fg,#FFFAEA)}
.ix-scroll{scrollbar-width:none;-webkit-overflow-scrolling:touch}.ix-scroll::-webkit-scrollbar{display:none}
.ix-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));grid-auto-flow:row dense;gap:28px 20px}
.ix-card{position:relative;display:block;width:100%;height:500px;border-radius:22px;--dim:0;
  transition:transform .25s ease-out,opacity .25s ease-out}
.ix-card .dk-face{height:100%}
.ix-card.on .dk-face{border-color:#CDDB2D;border-width:2px}
.ix-gal li[hidden]{display:none}
@media (hover:hover){.ix-card:hover{transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.ix-card{transition:none}.ix-card:hover{transform:none}}
.ix-feat{display:grid;grid-template-columns:1fr;gap:24px}
@media (min-width:900px){.ix-feat{grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:40px;align-items:start}.ix-feat .ix-photo{position:sticky;top:96px}}
.ix-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media (max-width:520px){.ix-tiles{grid-template-columns:1fr}}
.ix-tile-s{border-radius:16px;padding:14px 14px 12px;background:color-mix(in srgb,var(--ix-fg,#FFFAEA) 5%,transparent);border:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 8%,transparent)}
.ix-tname{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:.95rem;line-height:1.25;color:var(--ix-fg,#FFFAEA)}
.ix-frac{font-family:'Space Grotesk',sans-serif;color:var(--ix-fg,#FFFAEA);font-variant-numeric:tabular-nums;white-space:nowrap}
.ix-frac i{font-family:'Space Grotesk',sans-serif;font-style:normal;font-weight:400;font-size:.8em;color:var(--ix-mute,#9BAA95)}
.ix-meter{margin-top:10px;height:5px;border-radius:3px;background:color-mix(in srgb,var(--ix-fg,#FFFAEA) 10%,transparent);overflow:hidden}
.ix-meter span{display:block;height:100%;border-radius:3px;background:#CDDB2D}
.ix-cells{margin:10px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}
.ix-cell{min-width:0}
.ix-cell dt{font-family:'Space Grotesk',sans-serif;font-size:.78rem;line-height:1.2;color:var(--ix-mute,#9BAA95);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ix-cell dd{margin:2px 0 0;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:.95rem;line-height:1.2;color:var(--ix-fg,#FFFAEA);font-variant-numeric:tabular-nums;white-space:nowrap}
.ix-cell dd i{font-family:'Space Grotesk',sans-serif;font-style:normal;font-weight:400;font-size:.8em;color:var(--ix-mute,#9BAA95)}
.ix-cell[title]{cursor:help}
.ix-tnote{font-family:'Space Grotesk',sans-serif;font-size:.82rem;line-height:1.35;color:var(--ix-mute,#9BAA95)}
.ix-lines{display:grid;gap:8px;font-family:'Space Grotesk',sans-serif;font-size:.95rem;line-height:1.45;color:var(--ix-fg,#FFFAEA)}
.ix-lines p{display:grid;grid-template-columns:6.2rem minmax(0,1fr);column-gap:8px}
.ix-lines p > span:first-child{color:var(--ix-mute,#9BAA95)}
.ix-duel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"a b" "m m";column-gap:16px;row-gap:32px;align-items:start}
.ix-da{grid-area:a}.ix-db{grid-area:b}.ix-dm{grid-area:m}
@media (min-width:1024px){.ix-duel{grid-template-columns:minmax(0,1fr) minmax(0,1.35fr) minmax(0,1fr);grid-template-areas:"a m b";column-gap:40px}}
@media (prefers-reduced-motion:reduce){.ix-fill,.ix-in{animation:none}.ix-col .ix-bottle,.ix-tile .ix-bottle{transition:none}.ix-col:hover .ix-bottle,.ix-tile:hover .ix-bottle{transform:none}}
`;

type View = "cards" | "lineup" | "spotlight" | "gallery" | "duel";
const VIEWS: { id: View; name: string }[] = [
  { id: "cards", name: "Cards" },
  { id: "lineup", name: "Lineup" },
  { id: "spotlight", name: "Spotlight" },
  { id: "gallery", name: "Gallery" },
  { id: "duel", name: "Head to head" },
];

export default function IndexMocks({ oils, harvest: initialHarvest, cut, views = ["cards", "lineup", "spotlight", "gallery", "duel"], heading = true, base, initialOil }: {
  oils: BoardOil[]; harvest: string; cut: Record<string, string>;
  /** Which views to offer, in order; the first is the default. */
  views?: View[];
  /** Show the mockup's own heading (the full page renders its own hero). */
  heading?: boolean;
  /** Address root (e.g. /prototype/polyphenol-index): opening an oil moves the URL to its own address. */
  base?: string;
  /** Oil to open on load (the page for one oil's address). */
  initialOil?: string | null;
}) {
  // Harvests with a ranked oil, newest first.
  const harvests = [...new Set(oils.filter((o) => o.harvest && o.total).map((o) => o.harvest!))].sort().reverse();
  const [harvest, setHarvest] = useState(initialHarvest);
  const list = oils.filter((o) => o.harvest === harvest && o.total).sort(boardOrder);
  const scale = Math.ceil((Math.max(...list.map((o) => o.total!.v)) * 1.08) / 100) * 100;
  const lvl = (v: number) => Math.min(100, (v / scale) * 100);
  const mineIdx = Math.max(0, list.findIndex((o) => o.mine));

  const VIEW_LIST = VIEWS.filter((v) => views.includes(v.id)).sort((a, b) => views.indexOf(a.id) - views.indexOf(b.id));
  const startOil = initialOil ? Math.max(0, list.findIndex((o) => o.id === initialOil)) : null;
  const [view, setView] = useState<View>(views[0]);
  const [sel, setSel] = useState(startOil ?? 0);
  const [open, setOpen] = useState<number | null>(startOil);
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(mineIdx || 1);
  const [touchX, setTouchX] = useState<number | null>(null);
  const openRef = useRef<HTMLLIElement>(null);
  const step = (d: number) => setSel((i) => Math.min(list.length - 1, Math.max(0, i + d)));
  const go = (v: View, i?: number) => { if (i !== undefined) setSel(i); setView(v); };
  const compare = (i: number) => { setLeft(i); if (right === i) setRight(i === 0 ? 1 : 0); setView("duel"); };
  const first = useRef(true);
  useEffect(() => { if (open !== null && !first.current) openRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); first.current = false; }, [open]);
  // The URL stays on the page the reader loaded: a refresh returns to that page.
  // Each harvest and oil keeps its own address through ordinary links.
  const hs = (h: string) => h.replace("/", "-");
  const pickHarvest = (h: string) => { setHarvest(h); window.dispatchEvent(new CustomEvent("ix:harvest", { detail: h })); setSel(0); setOpen(null); setLeft(0); const l = oils.filter((o) => o.harvest === h && o.total); setRight(l.length > 1 ? 1 : 0); };
  // Keep the chosen oil in sight when the shelf scrolls sideways on a phone.
  const shelfRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = shelfRef.current?.querySelector<HTMLElement>(`[data-i="${sel}"]`); const box = shelfRef.current; if (!el || !box) return; const r = el.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.left < b.left || r.right > b.right) box.scrollBy({ left: r.left - b.left - (b.width - r.width) / 2, behavior: "smooth" }); }, [sel, view]);

  const til = (est?: boolean) => (est ? "~" : "");
  const T = (q: BoardOil) => `${til(q.total!.est)}${n(q.total!.v)}`;
  const OC = (q: BoardOil) => (q.oleocanthal === null ? null : `${til(q.compounds?.est)}${n(q.oleocanthal)}`);
  const OA = (q: BoardOil) => (q.oleacein === null ? null : `${til(q.compounds?.est)}${n(q.oleacein)}`);
  const place = (q: BoardOil) => q.sub.replace(" · ", " from ");
  const o = list[sel];
  // The lineup orders and draws either by Index score (the ranking) or by total polyphenols.
  const [order, setOrder] = useState<"score" | "total">("score");
  const line = order === "score" ? list : [...list].sort((a, b) => b.total!.v - a.total!.v);
  const lineAt = line.findIndex((x) => x.id === o?.id);
  const lineStep = (d: number) => { const next = line[Math.min(line.length - 1, Math.max(0, lineAt + d))]; setSel(list.indexOf(next)); };
  const linePct = (q: BoardOil) => (order === "score" ? q.score?.display ?? 0 : lvl(q.total!.v));
  const lineTop = (q: BoardOil) => (order === "score" ? (q.score ? String(q.score.display) : "No score") : T(q));

  const Bottle = (q: BoardOil, h: number | string) => {
    const src = cut[q.id] ?? cut[q.slug];
    if (src) return <img className="ix-bottle" src={src} alt={`${q.brand} ${q.oil}`} style={{ height: h, maxHeight: sharpHeight(src) ?? undefined, alignSelf: "flex-end", width: "auto", maxWidth: "100%", display: "block", objectFit: "contain", objectPosition: "center bottom", filter: "drop-shadow(0 12px 14px rgba(14,28,21,.3))" }} />;
    return <span className="ix-bottle" role="img" aria-label={`${q.brand} ${q.oil}, no photo`} style={{ height: h, aspectRatio: "1 / 3.1", maxWidth: "100%", display: "block", borderRadius: "38% 38% 10px 10px / 22% 22% 10px 10px", background: LEAF, border: `1px solid ${cr(0.18)}` }} />;
  };

  // The level: a column of light from the bottom of its box to the oil's total.
  const Level = (q: BoardOil, opts: { delay?: number; dim?: boolean; radius?: number; pct?: number } = {}) => {
    const { delay = 0, dim = false, radius = 0, pct = lvl(q.total!.v) } = opts;
    return <div aria-hidden="true" className="ix-fill ix-lvl absolute left-0 right-0 bottom-0" style={{ height: `${pct}%`, background: LIQUID, opacity: dim ? 0.42 : 1, borderRadius: `${radius}px ${radius}px 0 0`, animationDelay: `${delay}ms` }} />;
  };

  const label: React.CSSProperties = { fontFamily: SG, fontSize: ".92rem", lineHeight: 1.4, color: SAGE };
  const body: React.CSSProperties = { fontFamily: SG, fontSize: "1rem", lineHeight: 1.5, color: CREAM };
  const btn = (on: boolean): React.CSSProperties => ({ fontFamily: SG, fontSize: "1rem", fontWeight: 500, minHeight: 44, padding: "0 1.15rem", borderRadius: 999, border: `1px solid ${on ? CREAM : cr(0.22)}`, background: on ? CREAM : "transparent", color: on ? GRD : CREAM, whiteSpace: "nowrap", flexShrink: 0 });
  const seg = (on: boolean): React.CSSProperties => ({ ...btn(on), minHeight: 40, border: "1px solid transparent", background: on ? LIME : "transparent", color: on ? GROUND : CREAM, fontWeight: on ? 600 : 500 });
  const round: React.CSSProperties = { ...btn(false), width: 48, padding: 0, fontSize: "1.5rem", lineHeight: 1 };
  const Name = (q: BoardOil, size: string) => (
    <span style={{ fontFamily: UDC, fontSize: size, letterSpacing: "-.02em", lineHeight: 1.05, color: CREAM }}>
      <span style={{ fontWeight: 700 }}>{q.brand}</span> <span style={{ fontWeight: 300 }}>{q.oil}</span>
    </span>
  );
  const Big = (v: string | null, size: string, color = CREAM) => (
    <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: v ? size : "1.1rem", lineHeight: 1, letterSpacing: "-.03em", color: v ? color : SAGE, fontVariantNumeric: "tabular-nums" }}>{v ?? "Not published"}</span>
  );

  // One oil's panel (IndexSheet.tsx, shared with the certificate pages), with the board's buttons beside the name.
  const Sheet = (q: BoardOil, i: number, actions: { spotlight?: boolean; close?: () => void } = {}) => (
    <OilSheet q={q} actions={<>
      {actions.spotlight && views.includes("spotlight") && <button type="button" className="ix-btn" onClick={() => go("spotlight", i)} style={{ ...btn(false), minHeight: 40, fontSize: ".9rem" }}>Spotlight</button>}
      {views.includes("duel") && <button type="button" className="ix-btn" onClick={() => compare(i)} style={{ ...btn(false), minHeight: 40, fontSize: ".9rem" }}>Compare</button>}
      {actions.close && <button type="button" className="ix-btn" onClick={actions.close} aria-label="Close" style={round}>×</button>}
    </>} />
  );

  // A box filled to the oil's level, with its bottle standing in it.
  const Box = (q: BoardOil, i: number, h: string, delay = 0) => (
    <div className="relative overflow-hidden" style={{ height: h, borderRadius: 24, border: `1px solid ${cr(0.12)}`, background: bottleField(q.id, q.slug) }}>
      {Level(q, { delay })}
      <span className="absolute left-0 right-0 flex justify-center" style={{ bottom: 12, top: "10%" }}>{Bottle(q, "100%")}</span>
      <span className="absolute" style={{ left: 16, top: 12, fontFamily: SG, fontWeight: 700, fontSize: "1.6rem", color: GROUND }}>{q.score?.display ?? "–"}</span>
    </div>
  );

  // The chosen oil's bottle on its own, large and whole, with its score (IndexSheet.tsx).
  const Photo = (q: BoardOil, _i: number, h: string) => <OilPhoto q={q} cut={cut} h={h} />;

  return (
    <div style={{ color: CREAM }}>
      <style dangerouslySetInnerHTML={{ __html: CSS + FACE_CSS }} />

      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        {heading ? <div>
          <h1 style={{ color: CREAM, fontFamily: UDC, fontWeight: 300, fontSize: "clamp(2.1rem,4.4vw,3.8rem)", lineHeight: 1, letterSpacing: "-.035em", maxWidth: "18ch" }}>Olive oils ranked by polyphenols, {harvest} harvest</h1>
          <p className="mt-4" style={{ fontFamily: SG, fontSize: "1.05rem", lineHeight: 1.6, color: SAGE, maxWidth: "62ch" }}>
            {list.length} oils with a published lab figure, ranked by Index score. A figure marked ~ is estimated on IOC Method 2 from the method its lab used.
          </p>
        </div> : (
          // Harvests as one segmented control, so they read apart from the view pills on the right.
          <div className="ix-scroll inline-flex gap-1 overflow-x-auto max-w-full" role="group" aria-label="Harvest" style={{ padding: 4, borderRadius: 999, border: `1px solid ${cr(0.22)}`, background: "var(--ix-chip,rgba(16,34,27,.55))" }}>
            {harvests.map((h) => {
              const n = oils.filter((o) => o.harvest === h && o.total).length;
              const inner = <>Harvest {h}<span style={{ fontSize: ".85rem", fontWeight: 400, opacity: 0.6, marginLeft: 8 }}>{n === 1 ? "1 oil" : `${n} oils`}</span></>;
              // With an address root each harvest pill is a link to that harvest's own page, so crawlers reach every harvest.
              return base
                ? <a key={h} href={`${base}/${hs(h)}`} className="ix-btn inline-flex items-center" aria-current={harvest === h ? "page" : undefined} onClick={(e) => { e.preventDefault(); pickHarvest(h); }} style={seg(harvest === h)}>{inner}</a>
                : <button key={h} type="button" className="ix-btn" aria-pressed={harvest === h} onClick={() => pickHarvest(h)} style={seg(harvest === h)}>{inner}</button>;
            })}
          </div>
        )}
        <div role="tablist" aria-label="View" className="ix-scroll flex gap-2 overflow-x-auto max-w-full">
          {VIEW_LIST.map((v) => <button key={v.id} role="tab" aria-selected={view === v.id} type="button" className="ix-btn" onClick={() => setView(v.id)} style={btn(view === v.id)}>{v.name}</button>)}
        </div>
      </div>

      {/* The ranking's heading for the outline; the harvest pills already say it on screen. */}
      {!heading && <h2 className="sr-only">{harvest} harvest: {list.filter((o) => o.score).length} olive oils ranked by Index score{list.some((o) => !o.score) ? `, ${list.filter((o) => !o.score).length} listed without a score` : ""}</h2>}
      <div key={view} className="ix-in">
        {/* ── Cards ── */}
        {view === "cards" && <div className="mt-10"><IndexDeck oils={oils} cut={cut} /></div>}

        {/* ── Lineup ── */}
        {view === "lineup" && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-2 mb-6" role="group" aria-label="Order the lineup by">
              <span style={{ ...label, marginRight: 6 }}>Order by</span>
              <button type="button" className="ix-btn" aria-pressed={order === "score"} onClick={() => setOrder("score")} style={{ ...btn(order === "score"), minHeight: 40, fontSize: ".92rem" }}>Index score</button>
              <button type="button" className="ix-btn" aria-pressed={order === "total"} onClick={() => setOrder("total")} style={{ ...btn(order === "total"), minHeight: 40, fontSize: ".92rem" }}>Total polyphenols</button>
            </div>
            <div ref={shelfRef} className="ix-scroll overflow-x-auto pb-2">
              <div role="listbox" aria-label="Oils" style={{ minWidth: line.length * 88 }}
                onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); lineStep(1); } if (e.key === "ArrowLeft") { e.preventDefault(); lineStep(-1); } }}>
                {/* Keyed on order and harvest so every bar refills together when either changes. */}
                <div key={`${order}-${harvest}`} className="flex" style={{ height: "clamp(420px,50vw,540px)", borderBottom: `2px solid ${cr(0.4)}` }}>
                  {line.map((q, j) => {
                    const i = list.indexOf(q), on = i === sel, pct = linePct(q);
                    return (
                      <button key={q.id} type="button" data-i={i} role="option" aria-selected={on} tabIndex={on ? 0 : -1} className="ix-col relative flex-1 h-full" style={{ minWidth: 88 }} onClick={() => setSel(i)} aria-label={`${q.brand} ${q.oil}, ${q.score ? `score ${q.score.display}` : "no score"}, ${T(q)} mg/kg`}>
                        <div className="absolute" style={{ left: "14%", right: "14%", top: 0, bottom: 0 }}>{pct > 0 && Level(q, { delay: j * 45, dim: !on, radius: 14, pct })}</div>
                        <span className="absolute left-0 right-0 text-center" style={{ bottom: `max(calc(${pct}% + 8px), calc(clamp(128px,16vw,184px) + 14px))`, zIndex: 1, fontFamily: order === "score" ? SG : UDC, fontWeight: on ? 700 : order === "score" ? 500 : 300, fontSize: order === "score" && !q.score ? ".9rem" : on ? "1.45rem" : "1.1rem", letterSpacing: "-.02em", color: on ? ACC : CREAM, fontVariantNumeric: "tabular-nums", transition: "color .2s ease-out" }}>{lineTop(q)}</span>
                        <span className="absolute left-0 right-0 bottom-0 flex justify-center" style={{ paddingBottom: 6 }}>{Bottle(q, "clamp(128px,16vw,184px)")}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex">
                  {line.map((q) => {
                    const i = list.indexOf(q);
                    return (
                      <button key={q.id} type="button" tabIndex={-1} onClick={() => setSel(i)} className="ix-col flex-1 text-center px-1 pt-3 pb-1" style={{ minWidth: 88 }}>
                        <span className="block" style={{ fontFamily: SG, fontSize: ".85rem", lineHeight: 1.25, color: i === sel ? CREAM : SAGE, overflowWrap: "anywhere", hyphens: "auto" }}>{q.brand}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div key={o.id} className="ix-in mt-8" style={{ borderRadius: 28, background: PANEL, border: `1px solid ${cr(0.1)}`, padding: "clamp(20px,3vw,40px)" }}>
              <div className="flex justify-end gap-2 mb-2">
                <button type="button" className="ix-btn" onClick={() => lineStep(-1)} disabled={lineAt <= 0} aria-label="Previous oil" style={{ ...round, opacity: lineAt <= 0 ? 0.35 : 1 }}>‹</button>
                <button type="button" className="ix-btn" onClick={() => lineStep(1)} disabled={lineAt >= line.length - 1} aria-label="Next oil" style={{ ...round, opacity: lineAt >= line.length - 1 ? 0.35 : 1 }}>›</button>
              </div>
              <div className="ix-feat">
                {Photo(o, sel, "clamp(300px,40vw,560px)")}
                <div className="min-w-0">{Sheet(o, sel, { spotlight: true })}</div>
              </div>
            </div>
          </div>
        )}

        {/* ── Spotlight ── */}
        {view === "spotlight" && (
          <div className="mt-10">
            <div className="ix-feat" style={{ borderRadius: 28, background: PANEL, border: `1px solid ${cr(0.1)}`, padding: "clamp(16px,2.4vw,32px)" }}
              onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
              onTouchEnd={(e) => { if (touchX === null) return; const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); setTouchX(null); }}>
              <div key={`b-${o.id}`} className="ix-in">{Box(o, sel, "clamp(380px,46vw,600px)")}</div>
              <div key={`s-${o.id}`} className="ix-in min-w-0">
                <div className="flex justify-end gap-2 mb-2">
                  <button type="button" className="ix-btn" onClick={() => step(-1)} disabled={sel === 0} aria-label="Previous oil" style={{ ...round, opacity: sel === 0 ? 0.35 : 1 }}>‹</button>
                  <button type="button" className="ix-btn" onClick={() => step(1)} disabled={sel === list.length - 1} aria-label="Next oil" style={{ ...round, opacity: sel === list.length - 1 ? 0.35 : 1 }}>›</button>
                </div>
                {Sheet(o, sel)}
              </div>
            </div>
            <div className="ix-scroll mt-6 flex gap-2 overflow-x-auto pb-1">
              {list.map((q, i) => (
                <button key={q.id} type="button" className="ix-thumb relative flex-shrink-0 overflow-hidden" onClick={() => setSel(i)} aria-pressed={i === sel} aria-label={`${q.rank ? `${q.rank}. ` : ""}${q.brand} ${q.oil}`}
                  style={{ width: 86, height: 128, borderRadius: 16, border: `1.5px solid ${i === sel ? LIME : cr(0.14)}`, background: bottleField(q.id, q.slug), cursor: "pointer", padding: 0 }}>
                  {Level(q, { delay: i * 30, dim: i !== sel })}
                  <span className="absolute left-0 right-0 flex justify-center" style={{ bottom: 6, top: 24 }}>{Bottle(q, "100%")}</span>
                  <span className="absolute" style={{ left: 8, top: 4, fontFamily: SG, fontWeight: 700, fontSize: ".95rem", color: GROUND }}>{q.score?.display ?? "–"}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Gallery ── */}
        {view === "gallery" && (
          <ol className="ix-gal list-none p-0 mt-10">
            {list.flatMap((q, i) => {
              const on = open === i;
              const sheetId = `${cardId(q)}-sheet`;
              // The tile is the card front; its name is a button stretched over the card. The full sheet is always
              // in the page (hidden until opened), so its lab, method, price and report are in the HTML from the start.
              return [(
                <li key={q.id} id={cardId(q)}>
                  <article className={`ix-card${q.reportStatus === "viewable" ? "" : " soon"}${on ? " on" : ""}`} aria-labelledby={`${cardId(q)}-n`}
                    style={{ ["--rc" as string]: LIME, ["--field" as string]: bottleField(q.id, q.slug), opacity: open !== null && !on ? 0.55 : 1 }}>
                    <CardFront q={q} harvest={harvest} cut={cut} nameButton={{ onClick: () => setOpen(on ? null : i), expanded: on, controls: sheetId }} />
                  </article>
                </li>
              ), (
                // The open oil spans the full row right after its tile; dense flow lets the tiles that follow fill the rest of that row.
                <li key={`open-${q.id}`} id={sheetId} role="none" hidden={!on} ref={on ? openRef : undefined} className="ix-in" style={{ gridColumn: "1 / -1", borderRadius: 28, background: PANEL, border: `1px solid ${cr(0.12)}`, padding: "clamp(16px,2.4vw,32px)" }}>
                  <div className="ix-feat">
                    {Photo(q, i, "clamp(300px,40vw,560px)")}
                    <div className="min-w-0">{Sheet(q, i, { spotlight: true, close: () => setOpen(null) })}</div>
                  </div>
                </li>
              )];
            })}
          </ol>
        )}

        {/* ── Head to head ── */}
        {view === "duel" && (() => {
          const a = list[left], b = list[right];
          const rows: { k: string; av: number | null; bv: number | null; show: (q: BoardOil) => string; low?: boolean }[] = [
            { k: "Index score", av: a.score?.display ?? null, bv: b.score?.display ?? null, show: (q) => (q.score ? String(q.score.display) : "No score") },
            { k: "Total polyphenols, mg/kg", av: a.total!.v, bv: b.total!.v, show: T },
            { k: "Oleocanthal, mg/kg", av: a.oleocanthal, bv: b.oleocanthal, show: (q) => OC(q) ?? "–" },
            { k: "Oleacein, mg/kg", av: a.oleacein, bv: b.oleacein, show: (q) => OA(q) ?? "–" },
            { k: "Price for 500 ml", av: a.priceEur500, bv: b.priceEur500, show: (q) => (q.priceEur500 === null ? "–" : eur(q.priceEur500)), low: true },
            { k: "Price per 100 mg of oleocanthal + oleacein", av: a.value, bv: b.value, show: (q) => (q.value === null ? "–" : `${q.compounds?.est ? "~" : ""}${eur(q.value)}`), low: true },
          ];
          const tank = (q: BoardOil, i: number, set: (v: number) => void, side: string) => (
            <div className="min-w-0">
              <div key={q.id} className="ix-in">{Box(q, i, "clamp(300px,40vw,460px)")}</div>
              <label className="block mt-4">
                <span className="sr-only">Oil on the {side}</span>
                <select className="ix-sel w-full" value={i} onChange={(e) => set(Number(e.target.value))} style={{ fontFamily: SG, fontSize: ".95rem", fontWeight: 500, minHeight: 44, color: GRD, background: CREAM, border: "none", borderRadius: 999, padding: "0 .9rem", cursor: "pointer", textOverflow: "ellipsis" }}>
                  {list.map((x, j) => <option key={x.id} value={j}>{x.rank ? `${x.rank}. ` : ""}{x.brand} {x.oil}</option>)}
                </select>
              </label>
              <p className="mt-3" style={{ fontFamily: SG, fontSize: ".92rem", lineHeight: 1.5, color: SAGE }}>{q.method}<br />{q.lab ?? "Lab not named"}</p>
              {views.includes("spotlight") && <button type="button" className="ix-btn mt-3" onClick={() => go("spotlight", i)} style={{ ...btn(false), whiteSpace: "normal", maxWidth: "100%" }}>Show in spotlight</button>}
            </div>
          );
          return (
            <div className="ix-duel mt-10">
              <div className="ix-da">{tank(a, left, setLeft, "left")}</div>
              <div className="ix-dm lg:pt-2">
                <p className="grid grid-cols-2 gap-6 mb-6">
                  <span className="text-right">{Name(a, "clamp(1.1rem,1.8vw,1.5rem)")}</span>
                  <span>{Name(b, "clamp(1.1rem,1.8vw,1.5rem)")}</span>
                </p>
                {rows.map((r) => {
                  const both = r.av !== null && r.bv !== null && r.av !== r.bv;
                  const aw = both && (r.low ? r.av! < r.bv! : r.av! > r.bv!);
                  const bw = both && !aw;
                  const cell = (v: string, win: boolean, align: "right" | "left") => (
                    <span style={{ textAlign: align, fontFamily: UDC, fontWeight: win ? 700 : 300, fontSize: "clamp(1.4rem,2.6vw,2.2rem)", letterSpacing: "-.03em", lineHeight: 1, color: win ? ACC : CREAM, fontVariantNumeric: "tabular-nums" }}>{v}</span>
                  );
                  return (
                    <div key={r.k} className="py-4" style={{ borderTop: `1px solid ${cr(0.14)}` }}>
                      <p className="text-center mb-2" style={{ fontFamily: SG, fontSize: ".9rem", color: SAGE }}>{r.k}</p>
                      <div className="grid grid-cols-2 gap-6">{cell(r.show(a), aw, "right")}{cell(r.show(b), bw, "left")}</div>
                    </div>
                  );
                })}
                <p className="pt-4" style={{ fontFamily: SG, fontSize: ".88rem", lineHeight: 1.55, color: SAGE, borderTop: `1px solid ${cr(0.14)}` }}>Both boxes use the same scale, so the levels compare directly. On each row the higher figure is lit, or the lower price.</p>
              </div>
              <div className="ix-db">{tank(b, right, setRight, "right")}</div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
