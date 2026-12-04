import { useState } from "react";
import type { BoardOil } from "./IndexGallery";

// Four mockups of the Polyphenol Index on real data for one harvest.
//
// One visual idea runs through all four: the oil level. Every figure is drawn
// as fresh oil (gold at the bottom, green at the surface) filling a vessel to
// its polyphenol level, on one scale per harvest. A measured figure has a solid
// surface line; an estimate has a dashed surface and a faint band for its range.
//
//   Lineup        the bottles on one shelf, each standing in its own level
//   Spotlight     one bottle, the stage filled to its level
//   Gallery       a tile per oil, filled to its level
//   Head to head  two bottles, two tanks, the figures between them
//
// Mockups only: no addresses or structured data. `cut` maps an oil id (or the
// slug it shares with its other harvests) to a cut-out bottle photo.

const GROUND = "#0E1C15", LEAF = "#1B4229", CREAM = "#FFFAEA", OIL = "#CDDB2D", GOLD = "#D9B43A", SAGE = "#9BAA95";
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const cr = (a: number) => `rgba(255,250,234,${a})`;
const LIQUID = `linear-gradient(0deg, ${GOLD} 0%, #D6C230 55%, ${OIL} 100%)`;
const n = (v: number) => Math.round(v).toLocaleString("en-US");
const eur = (v: number) => (Math.abs(v - Math.round(v)) < 0.005 ? `€${Math.round(v)}` : `€${v.toFixed(2)}`);

const CSS = `
.ix-fill{transform-origin:bottom;animation:ix-fill .9s cubic-bezier(.2,.75,.2,1) both}
@keyframes ix-fill{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.ix-btn{cursor:pointer;transition:background-color .2s ease-out,color .2s ease-out,border-color .2s ease-out}
.ix-btn:focus-visible,.ix-col:focus-visible,.ix-thumb:focus-visible,.ix-tile:focus-visible,.ix-sel:focus-visible{outline:2px solid #CDDB2D;outline-offset:3px}
.ix-col{cursor:pointer;background:none;border:none;padding:0;color:inherit}
.ix-col .ix-bottle{transition:transform .25s ease-out}
.ix-col:hover .ix-bottle{transform:translateY(-4px)}
.ix-tile{cursor:pointer;transition:border-color .2s ease-out}
.ix-tile:hover{border-color:rgba(205,219,45,.6)}
.ix-scroll{scrollbar-width:none;-webkit-overflow-scrolling:touch}.ix-scroll::-webkit-scrollbar{display:none}
.ix-duel{display:grid;grid-template-columns:1fr 1fr;grid-template-areas:"a b" "m m";column-gap:20px;row-gap:32px;align-items:start}
.ix-da{grid-area:a}.ix-db{grid-area:b}.ix-dm{grid-area:m}
@media (min-width:1024px){.ix-duel{grid-template-columns:1fr 1.35fr 1fr;grid-template-areas:"a m b";column-gap:40px}}
@media (prefers-reduced-motion:reduce){.ix-fill{animation:none}.ix-col .ix-bottle{transition:none}.ix-col:hover .ix-bottle{transform:none}}
`;

type View = "lineup" | "spotlight" | "gallery" | "duel";
const VIEWS: { id: View; name: string }[] = [
  { id: "lineup", name: "Lineup" },
  { id: "spotlight", name: "Spotlight" },
  { id: "gallery", name: "Gallery" },
  { id: "duel", name: "Head to head" },
];

export default function IndexMocks({ oils, harvest, cut }: { oils: BoardOil[]; harvest: string; cut: Record<string, string> }) {
  const list = oils.filter((o) => o.harvest === harvest && o.total).sort((a, b) => b.total!.v - a.total!.v);
  // One scale for the harvest: the highest estimate's upper bound, with headroom.
  const top = Math.max(...list.map((o) => Math.max(o.total!.v, o.total!.est ? o.total!.high : 0)));
  const scale = Math.ceil((top * 1.06) / 100) * 100;
  const lvl = (v: number) => Math.min(100, (v / scale) * 100);
  const mineIdx = Math.max(0, list.findIndex((o) => o.mine));

  const [view, setView] = useState<View>("lineup");
  const [sel, setSel] = useState(0);
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(mineIdx || 1);
  const [touchX, setTouchX] = useState<number | null>(null);
  const step = (d: number) => setSel((i) => Math.min(list.length - 1, Math.max(0, i + d)));
  const fig = (o: BoardOil) => `${o.total!.est ? "~" : ""}${n(o.total!.v)}`;
  const cmp = (o: BoardOil) => (o.compounds ? `${o.compounds.est ? "~" : ""}${n(o.compounds.v)}` : "not published");
  const o = list[sel];

  const Bottle = (q: BoardOil, h: number | string, extra: React.CSSProperties = {}) => {
    const src = cut[q.id] ?? cut[q.slug];
    const base: React.CSSProperties = { height: h, width: "auto", maxWidth: "100%", display: "block", ...extra };
    if (src) return <img className="ix-bottle" src={src} alt={`${q.brand} ${q.oil}`} style={{ ...base, objectFit: "contain", objectPosition: "center bottom", filter: "drop-shadow(0 14px 18px rgba(0,0,0,.55))" }} />;
    return <span className="ix-bottle" role="img" aria-label={`${q.brand} ${q.oil}`} style={{ ...base, aspectRatio: "1 / 3", borderRadius: "40% 40% 8px 8px", background: LEAF }} />;
  };

  // The liquid: fills its box from the bottom to the oil's level. Estimates show
  // their range as a faint band and a dashed surface.
  const Liquid = (q: BoardOil, opts: { delay?: number; dim?: boolean; radius?: number; outside?: boolean } = {}) => {
    const { delay = 0, dim = false, radius = 0, outside = false } = opts;
    const t = q.total!;
    return (
      <>
        <div aria-hidden="true" className="ix-fill absolute left-0 right-0 bottom-0" style={{ height: `${lvl(t.v)}%`, background: LIQUID, opacity: dim ? 0.72 : 1, borderRadius: `0 0 ${radius}px ${radius}px`, animationDelay: `${delay}ms`, transition: "opacity .25s ease-out" }}>
          <div className="absolute left-0 right-0 top-0" style={{ height: 0, borderTop: `2px ${t.est ? "dashed" : "solid"} ${CREAM}` }} />
        </div>
        {t.est && (
          <div aria-hidden="true" className="absolute" style={{ right: outside ? -13 : 10, width: 8, bottom: `${lvl(t.low)}%`, height: `${lvl(t.high) - lvl(t.low)}%`, borderTop: `2px solid ${cr(0.7)}`, borderBottom: `2px solid ${cr(0.7)}` }}>
            <div className="absolute top-0 bottom-0" style={{ left: 3, width: 2, background: cr(0.7) }} />
          </div>
        )}
      </>
    );
  };

  const label: React.CSSProperties = { fontFamily: SG, fontSize: ".95rem", color: SAGE };
  const btn = (on: boolean): React.CSSProperties => ({ fontFamily: SG, fontSize: "1rem", fontWeight: 500, minHeight: 44, padding: "0 1.15rem", borderRadius: 999, border: `1px solid ${on ? CREAM : cr(0.22)}`, background: on ? CREAM : "transparent", color: on ? GROUND : CREAM, whiteSpace: "nowrap", flexShrink: 0 });
  const Name = (q: BoardOil, size: string, color = CREAM) => (
    <span style={{ fontFamily: UDC, fontSize: size, letterSpacing: "-.02em", lineHeight: 1.05, color }}>
      <span style={{ fontWeight: 700 }}>{q.brand}</span> <span style={{ fontWeight: 300 }}>{q.oil}</span>
    </span>
  );
  const Facts = (q: BoardOil) => (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-4" style={{ fontFamily: SG }}>
      <div><dt style={label}>Total polyphenols</dt><dd style={{ fontFamily: UDC, fontWeight: 700, fontSize: "clamp(2rem,3.2vw,2.8rem)", lineHeight: 1, letterSpacing: "-.03em", color: OIL }}>{fig(q)} <span style={{ fontFamily: SG, fontWeight: 400, fontSize: ".95rem", color: SAGE, letterSpacing: 0 }}>mg/kg</span></dd></div>
      <div><dt style={label}>Oleocanthal and oleacein</dt><dd style={{ fontFamily: UDC, fontWeight: 300, fontSize: q.compounds ? "clamp(2rem,3.2vw,2.8rem)" : "1.2rem", lineHeight: 1, letterSpacing: "-.03em", color: CREAM }}>{cmp(q)}</dd></div>
      <div><dt style={label}>Measured by</dt><dd style={{ fontSize: "1rem", color: CREAM }}>{q.method}{q.total!.est ? ", estimated on IOC Method 2" : ""}</dd></div>
      <div><dt style={label}>Lab</dt><dd style={{ fontSize: "1rem", color: CREAM }}>{q.lab ?? "not named"}</dd></div>
    </dl>
  );

  return (
    <div style={{ color: CREAM }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <h1 style={{ color: CREAM, fontFamily: UDC, fontWeight: 300, fontSize: "clamp(2.1rem,4.4vw,3.8rem)", lineHeight: 1, letterSpacing: "-.035em", maxWidth: "18ch" }}>Olive oils ranked by polyphenols, {harvest} harvest</h1>
          <p className="mt-4" style={{ fontFamily: SG, fontSize: "1.05rem", lineHeight: 1.6, color: SAGE, maxWidth: "62ch" }}>
            {list.length} oils with a published lab result, filled to their level in mg/kg. A dashed surface marks an estimate from the lab's own method; the bracket beside it shows its range.
          </p>
        </div>
        <div role="tablist" aria-label="View" className="ix-scroll flex gap-2 overflow-x-auto max-w-full">
          {VIEWS.map((v) => <button key={v.id} role="tab" aria-selected={view === v.id} type="button" className="ix-btn" onClick={() => setView(v.id)} style={btn(view === v.id)}>{v.name}</button>)}
        </div>
      </div>

      {/* ── Lineup ── */}
      {view === "lineup" && (
        <div className="mt-10">
          <div className="ix-scroll overflow-x-auto pb-2">
            <div style={{ minWidth: list.length * 88 }}>
              <div className="flex" style={{ height: "clamp(440px,52vw,560px)", borderBottom: `2px solid ${cr(0.5)}` }}>
                {list.map((q, i) => {
                  const on = i === sel;
                  return (
                    <button key={q.id} type="button" className="ix-col relative flex-1 h-full" style={{ minWidth: 88 }} onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={on} aria-label={`${i + 1}. ${q.brand} ${q.oil}, ${fig(q)} mg/kg`}>
                      <div className="absolute" style={{ left: "16%", right: "16%", top: 0, bottom: 0 }}>{Liquid(q, { delay: i * 45, dim: !on, radius: 3, outside: true })}</div>
                      <span className="absolute left-0 right-0 text-center" style={{ bottom: `calc(${lvl(q.total!.v)}% + 8px)`, fontFamily: UDC, fontWeight: on ? 700 : 300, fontSize: on ? "1.45rem" : "1.1rem", letterSpacing: "-.02em", color: on ? OIL : CREAM, fontVariantNumeric: "tabular-nums", transition: "color .2s ease-out" }}>{fig(q)}</span>
                      <span className="absolute left-0 right-0 bottom-0 flex justify-center">{Bottle(q, "clamp(130px,17vw,188px)")}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex">
                {list.map((q, i) => (
                  <div key={q.id} className="flex-1 text-center px-1 pt-3" style={{ minWidth: 88 }}>
                    <span className="block" style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.1rem", color: i === sel ? OIL : SAGE }}>{i + 1}</span>
                    <span className="block mt-1" style={{ fontFamily: SG, fontSize: ".8rem", lineHeight: 1.25, color: i === sel ? CREAM : SAGE }}>{q.brand}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-x-12 gap-y-6 items-end">
            <div>
              <p style={label}>Rank {sel + 1} of {list.length}</p>
              <p className="mt-1">{Name(o, "clamp(1.8rem,3vw,2.6rem)")}</p>
              <p className="mt-2" style={{ fontFamily: SG, fontSize: "1rem", color: SAGE }}>{o.sub.replace(" · ", " from ")}</p>
            </div>
            {Facts(o)}
          </div>
        </div>
      )}

      {/* ── Spotlight ── */}
      {view === "spotlight" && (() => {
        const t = o.total!;
        const high = lvl(t.v) > 58;
        return (
          <div className="mt-10">
            <div className="relative overflow-hidden" style={{ height: "clamp(540px,64vw,700px)", borderRadius: 28, background: `radial-gradient(70% 60% at 62% 40%, ${LEAF} 0%, ${GROUND} 75%)` }}
              onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
              onTouchEnd={(e) => { if (touchX === null) return; const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); setTouchX(null); }}>
              <div key={`l-${o.id}`} className="absolute inset-0">{Liquid(o)}</div>
              <span key={`f-${o.id}`} aria-hidden="true" className="absolute select-none" style={{ left: "clamp(18px,3vw,40px)", bottom: high ? `calc(${lvl(t.v)}% - clamp(5.2rem,12vw,9.8rem))` : `calc(${lvl(t.v)}% + 10px)`, fontFamily: UDC, fontWeight: 700, fontSize: "clamp(5rem,12vw,10rem)", lineHeight: 0.9, letterSpacing: "-.05em", color: high ? GROUND : OIL, fontVariantNumeric: "tabular-nums" }}>{fig(o)}</span>
              <div key={o.id} className="absolute flex justify-center items-end" style={{ right: "clamp(8px,6vw,90px)", bottom: 0, height: "84%", width: "min(44%, 330px)" }}>{Bottle(o, "100%")}</div>
              <div className="absolute" style={{ left: "clamp(18px,3vw,40px)", top: "clamp(18px,3vw,36px)", maxWidth: "min(52%, 30rem)" }}>
                <p style={label}>Rank {sel + 1} of {list.length}</p>
                <h2 className="mt-1" style={{ color: CREAM }}>{Name(o, "clamp(1.6rem,3.2vw,2.8rem)")}</h2>
                <p className="mt-2" style={{ fontFamily: SG, fontSize: "1rem", color: SAGE }}>{o.sub.replace(" · ", " from ")}</p>
              </div>
              <div className="absolute flex gap-2" style={{ right: 16, top: 16 }}>
                <button type="button" className="ix-btn" onClick={() => step(-1)} disabled={sel === 0} aria-label="Previous oil" style={{ ...btn(false), width: 48, padding: 0, fontSize: "1.5rem", background: GROUND, opacity: sel === 0 ? 0.35 : 1 }}>‹</button>
                <button type="button" className="ix-btn" onClick={() => step(1)} disabled={sel === list.length - 1} aria-label="Next oil" style={{ ...btn(false), width: 48, padding: 0, fontSize: "1.5rem", background: GROUND, opacity: sel === list.length - 1 ? 0.35 : 1 }}>›</button>
              </div>
            </div>
            <p className="mt-5" style={{ fontFamily: SG, fontSize: "1.05rem", lineHeight: 1.6, color: CREAM, maxWidth: "64ch" }}>
                  {t.est ? <>About {n(t.v)} mg/kg on IOC Method 2, estimated from the {o.pTotal !== null ? n(o.pTotal) : ""} mg/kg its lab printed by {o.pTotalMethod}. Likely between {n(t.low)} and {n(t.high)}.</> : <>{n(t.v)} mg/kg, measured by {o.pTotalMethod}.</>}
                  {o.compounds ? <> Oleocanthal and oleacein: {cmp(o)} mg/kg.</> : null}
                </p>
            <div className="ix-scroll mt-6 flex gap-2 overflow-x-auto pb-1">
              {list.map((q, i) => (
                <button key={q.id} type="button" className="ix-thumb relative flex-shrink-0 overflow-hidden" onClick={() => setSel(i)} aria-pressed={i === sel} aria-label={`${i + 1}. ${q.brand} ${q.oil}`}
                  style={{ width: 86, height: 128, borderRadius: 16, border: `1.5px solid ${i === sel ? OIL : cr(0.14)}`, background: GROUND, cursor: "pointer", padding: 0 }}>
                  {Liquid(q, { delay: i * 30, dim: i !== sel })}
                  <span className="absolute left-0 right-0 flex justify-center" style={{ bottom: 6, top: 24 }}>{Bottle(q, "100%")}</span>
                  <span className="absolute" style={{ left: 8, top: 4, fontFamily: UDC, fontWeight: 700, fontSize: ".95rem", color: i === sel ? OIL : CREAM }}>{i + 1}</span>
                </button>
              ))}
            </div>
          </div>
        );
      })()}

      {/* ── Gallery ── */}
      {view === "gallery" && (
        <ol className="list-none p-0 mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
          {list.map((q, i) => (
            <li key={q.id}>
              <button type="button" className="ix-tile block w-full text-left relative overflow-hidden" onClick={() => { setSel(i); setView("spotlight"); }} aria-label={`${i + 1}. ${q.brand} ${q.oil}, ${fig(q)} mg/kg. Open in spotlight`}
                style={{ aspectRatio: "3 / 4", borderRadius: 22, border: `1px solid ${cr(0.12)}`, background: GROUND, padding: 0 }}>
                {Liquid(q, { delay: i * 40 })}
                <span className="absolute left-0 right-0 flex justify-center" style={{ bottom: 10, top: "14%" }}>{Bottle(q, "100%")}</span>
                <span className="absolute" style={{ left: 14, top: 10, fontFamily: UDC, fontWeight: 700, fontSize: "1.6rem", color: CREAM }}>{i + 1}</span>
              </button>
              <p className="mt-3">{Name(q, "clamp(1.02rem,1.3vw,1.2rem)")}</p>
              <p className="mt-1" style={{ fontFamily: SG, fontSize: ".88rem", color: SAGE }}>{q.country}</p>
              <p className="mt-2" style={{ fontVariantNumeric: "tabular-nums" }}><span style={{ fontFamily: UDC, fontWeight: 700, fontSize: "clamp(1.5rem,2.2vw,1.9rem)", letterSpacing: "-.03em", color: OIL }}>{fig(q)}</span> <span style={{ fontFamily: SG, fontSize: ".88rem", color: SAGE }}>mg/kg</span></p>
            </li>
          ))}
        </ol>
      )}

      {/* ── Head to head ── */}
      {view === "duel" && (() => {
        const a = list[left], b = list[right];
        const rows: { k: string; av: number | null; bv: number | null; show: (q: BoardOil) => string; low?: boolean }[] = [
          { k: "Total polyphenols, mg/kg", av: a.total!.v, bv: b.total!.v, show: fig },
          { k: "Oleocanthal and oleacein, mg/kg", av: a.compounds?.v ?? null, bv: b.compounds?.v ?? null, show: (q) => (q.compounds ? cmp(q) : "–") },
          { k: "Price for 500 ml", av: a.priceEur500, bv: b.priceEur500, show: (q) => (q.priceEur500 === null ? "–" : eur(q.priceEur500)), low: true },
          { k: "Price per 100 mg of the two compounds", av: a.value, bv: b.value, show: (q) => (q.value === null ? "–" : eur(q.value)), low: true },
        ];
        const tank = (q: BoardOil, i: number, set: (v: number) => void, side: string) => (
          <div className="min-w-0">
            <div className="relative overflow-hidden" style={{ height: "clamp(300px,40vw,460px)", borderRadius: 22, border: `1px solid ${cr(0.12)}`, background: GROUND }}>
              {Liquid(q)}
              <span className="absolute left-0 right-0 flex justify-center" style={{ bottom: 10, top: "12%" }}>{Bottle(q, "100%")}</span>
              <span className="absolute" style={{ left: 14, top: 10, fontFamily: UDC, fontWeight: 700, fontSize: "1.5rem" }}>{i + 1}</span>
            </div>
            <label className="block mt-4">
              <span className="sr-only">Oil on the {side}</span>
              <select className="ix-sel w-full" value={i} onChange={(e) => set(Number(e.target.value))} style={{ fontFamily: SG, fontSize: "1rem", fontWeight: 500, minHeight: 44, color: GROUND, background: CREAM, border: "none", borderRadius: 999, padding: "0 1rem", cursor: "pointer" }}>
                {list.map((x, j) => <option key={x.id} value={j}>{j + 1}. {x.brand} {x.oil}</option>)}
              </select>
            </label>
            <p className="mt-3" style={{ fontFamily: SG, fontSize: ".92rem", lineHeight: 1.5, color: SAGE }}>{q.method}<br />{q.lab ?? "lab not named"}</p>
          </div>
        );
        return (
          <div className="ix-duel mt-10">
            <div className="ix-da">{tank(a, left, setLeft, "left")}</div>
            <div className="ix-dm lg:pt-6">
              <p className="grid grid-cols-2 gap-6 mb-6">
                <span className="text-right">{Name(a, "clamp(1.1rem,1.8vw,1.5rem)")}</span>
                <span>{Name(b, "clamp(1.1rem,1.8vw,1.5rem)")}</span>
              </p>
              {rows.map((r) => {
                const both = r.av !== null && r.bv !== null && r.av !== r.bv;
                const aw = both && (r.low ? r.av! < r.bv! : r.av! > r.bv!);
                const bw = both && !aw;
                const cell = (v: string, win: boolean, align: "right" | "left") => (
                  <span style={{ textAlign: align, fontFamily: UDC, fontWeight: win ? 700 : 300, fontSize: "clamp(1.4rem,2.6vw,2.2rem)", letterSpacing: "-.03em", lineHeight: 1, color: win ? OIL : CREAM, fontVariantNumeric: "tabular-nums" }}>{v}</span>
                );
                return (
                  <div key={r.k} className="py-4" style={{ borderTop: `1px solid ${cr(0.14)}` }}>
                    <p className="text-center mb-2" style={{ fontFamily: SG, fontSize: ".9rem", color: SAGE }}>{r.k}</p>
                    <div className="grid grid-cols-2 gap-6">{cell(r.show(a), aw, "right")}{cell(r.show(b), bw, "left")}</div>
                  </div>
                );
              })}
              <p className="pt-4" style={{ fontFamily: SG, fontSize: ".88rem", lineHeight: 1.55, color: SAGE, borderTop: `1px solid ${cr(0.14)}` }}>Both tanks use the same scale, so the levels compare directly. The better figure on each row is lit.</p>
            </div>
            <div className="ix-db">{tank(b, right, setRight, "right")}</div>
          </div>
        );
      })()}
    </div>
  );
}
