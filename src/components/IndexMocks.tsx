import { useState } from "react";
import type { BoardOil } from "./IndexGallery";

// Four mockups of the Polyphenol Index with the bottle as the main visual, on
// real data for one harvest. A switch at the top moves between them:
//   A  the lineup      bottles on one shelf, each lit to its level
//   B  the spotlight   one bottle large, its figure behind it
//   C  the gallery     cut-out bottles on matching tiles
//   D  head to head    two bottles, figure by figure
// Mockups only: no addresses, no structured data. `cut` maps an oil id to its
// cut-out photo where one exists; otherwise the catalogue photo is used.

const DARK = "#10221B", GREEN = "#1B4229", CREAM = "#FFFAEA", LIME = "#CDDB2D", SOFT = "#B3E58C";
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const fg = (a: number) => `rgba(255,250,234,${a})`;
const n = (v: number) => Math.round(v).toLocaleString("en-US");
const eur = (v: number) => `€${v.toFixed(2)}`;

const CSS = `
.im-scroll{scrollbar-width:none;-webkit-overflow-scrolling:touch}.im-scroll::-webkit-scrollbar{display:none}
.im-b{transition:transform .35s cubic-bezier(.2,.7,.2,1),opacity .25s,filter .25s}
.im-item:hover .im-b{transform:translateY(-6px) scale(1.04)}
.im-col{transition:height .5s cubic-bezier(.2,.7,.2,1),opacity .25s}
.im-tile{transition:transform .25s cubic-bezier(.2,.7,.2,1),border-color .25s}
.im-tile:hover{transform:translateY(-4px);border-color:#CDDB2D}
.im-duel{grid-template-columns:1fr 1fr;grid-template-areas:"a b" "m m"}
.im-da{grid-area:a}.im-db{grid-area:b}.im-dm{grid-area:m}
@media (min-width:1024px){.im-duel{grid-template-columns:1fr 1.7fr 1fr;grid-template-areas:"a m b"}}
@keyframes im-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes im-pop{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
.im-in{animation:im-in .35s cubic-bezier(.2,.7,.2,1)}
.im-pop{animation:im-pop .4s cubic-bezier(.2,.7,.2,1)}
@media (prefers-reduced-motion:reduce){.im-in,.im-pop{animation:none}.im-b,.im-col,.im-tile{transition:none}}
`;

type View = "A" | "B" | "C" | "D";
const VIEWS: { id: View; name: string; line: string }[] = [
  { id: "A", name: "The lineup", line: "Bottles on one shelf, each lit to its level" },
  { id: "B", name: "The spotlight", line: "One bottle large, its figure behind it" },
  { id: "C", name: "The gallery", line: "Cut-out bottles on matching tiles" },
  { id: "D", name: "Head to head", line: "Two bottles, figure by figure" },
];

export default function IndexMocks({ oils, harvest, cut }: { oils: BoardOil[]; harvest: string; cut: Record<string, string> }) {
  const list = oils.filter((o) => o.harvest === harvest && o.total).sort((a, b) => b.total!.v - a.total!.v);
  const max = Math.max(...list.map((o) => o.total!.v));
  const mine = Math.max(0, list.findIndex((o) => o.mine));
  const [view, setView] = useState<View>("A");
  const [sel, setSel] = useState(0);
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(mine || 1);
  const [touchX, setTouchX] = useState<number | null>(null);

  const tot = (o: BoardOil) => `${o.total!.est ? "~" : ""}${n(o.total!.v)}`;
  const cmp = (o: BoardOil) => (o.compounds ? `${o.compounds.est ? "~" : ""}${n(o.compounds.v)}` : "–");
  const step = (d: number) => setSel((i) => Math.min(list.length - 1, Math.max(0, i + d)));
  const quiet: React.CSSProperties = { fontFamily: SG, fontSize: ".88rem", color: fg(0.55) };

  // A bottle: the cut-out where there is one, the catalogue photo otherwise.
  const Bottle = (o: BoardOil, h: number | string, extra: React.CSSProperties = {}) => {
    const src = cut[o.id] ?? cut[o.slug];
    if (src) return <img className="im-b" src={src} alt={`${o.brand} ${o.oil}`} style={{ height: h, width: "auto", maxWidth: "100%", objectFit: "contain", objectPosition: "center bottom", filter: "drop-shadow(0 18px 22px rgba(0,0,0,.5))", ...extra }} />;
    if (o.image) return <img className="im-b" src={o.image} alt={`${o.brand} ${o.oil}`} style={{ height: h, aspectRatio: "3 / 4", width: "auto", maxWidth: "100%", objectFit: "cover", borderRadius: 10, boxShadow: "0 18px 30px rgba(0,0,0,.45)", ...extra }} />;
    return <span className="im-b" aria-label={`${o.brand} ${o.oil}`} style={{ height: h, aspectRatio: "3 / 4", maxWidth: "100%", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: 10, backgroundColor: GREEN, fontFamily: UDC, fontWeight: 700, fontSize: "2rem", color: fg(0.25), ...extra }}>{o.brand.slice(0, 1)}</span>;
  };
  const Name = (o: BoardOil, size: string, color = CREAM) => <span style={{ fontFamily: UDC, fontSize: size, letterSpacing: "-.02em", lineHeight: 1.08, color }}><span style={{ fontWeight: 700 }}>{o.brand}</span> <span style={{ fontWeight: 300 }}>{o.oil}</span></span>;

  const o = list[sel];

  return (
    <div style={{ color: CREAM }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* The switch between mockups */}
      <div className="im-scroll flex gap-2 overflow-x-auto pb-1">
        {VIEWS.map((v) => {
          const on = v.id === view;
          return (
            <button key={v.id} type="button" onClick={() => setView(v.id)} aria-pressed={on} className="text-left flex-shrink-0" style={{ cursor: "pointer", border: `1.5px solid ${on ? LIME : fg(0.16)}`, backgroundColor: on ? LIME : "transparent", color: on ? DARK : CREAM, borderRadius: 16, padding: "12px 16px", minWidth: 190, transition: "background-color .2s, color .2s" }}>
              <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.1rem" }}>{v.id} · {v.name}</span>
              <span className="block mt-1" style={{ fontFamily: SG, fontSize: ".82rem", color: on ? "rgba(16,34,27,.75)" : fg(0.55) }}>{v.line}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-5" style={quiet}>{harvest} harvest · {list.length} oils · ranked on total polyphenols, mg/kg on IOC Method 2 (~ = estimated)</p>

      {/* ───────── A · The lineup ───────── */}
      {view === "A" && (
        <div key="A" className="im-in mt-6">
          <div className="im-scroll overflow-x-auto">
            <div style={{ minWidth: list.length * 86 }}>
              <div className="flex items-end" style={{ height: "clamp(420px,56vw,580px)", borderBottom: `2px solid ${fg(0.55)}` }}>
                {list.map((q, i) => {
                  const on = i === sel;
                  const colPct = Math.max(3, (q.total!.v / max) * 82);
                  return (
                    <button key={q.id} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={on} className="im-item relative flex-1 h-full" style={{ minWidth: 86, background: "none", border: "none", padding: 0, cursor: "pointer", color: CREAM }}>
                      <div className="im-col absolute" style={{ left: "13%", right: "13%", bottom: 0, height: `${colPct}%`, borderRadius: "16px 16px 0 0", background: `linear-gradient(180deg, ${LIME} 0%, rgba(179,229,140,.55) 38%, rgba(27,66,41,.15) 100%)`, opacity: on ? 1 : 0.5 }} />
                      <span className="absolute left-0 right-0 text-center" style={{ bottom: `calc(max(${colPct}%, clamp(150px,20vw,214px)) + 10px)`, fontFamily: UDC, fontWeight: on ? 700 : 300, fontSize: on ? "1.5rem" : "1.15rem", letterSpacing: "-.02em", color: on ? LIME : fg(0.85), fontVariantNumeric: "tabular-nums", transition: "color .2s, font-size .2s" }}>{tot(q)}</span>
                      <span className="absolute left-0 right-0 flex justify-center" style={{ bottom: 0 }}>{Bottle(q, "clamp(140px,19vw,204px)", { opacity: on ? 1 : 0.9 })}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex">
                {list.map((q, i) => (
                  <div key={q.id} className="flex-1 text-center px-1 pt-3" style={{ minWidth: 86 }}>
                    <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: "1.05rem", color: i === sel ? LIME : fg(0.6) }}>{i + 1}</span>
                    <span className="block mt-1" style={{ fontFamily: SG, fontSize: ".74rem", lineHeight: 1.25, color: i === sel ? CREAM : fg(0.55) }}>{q.brand}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div key={o.id} className="im-in mt-7 grid grid-cols-1 md:grid-cols-[1.3fr_auto_auto_auto] gap-x-10 gap-y-4 items-end rounded-3xl" style={{ backgroundColor: LIME, color: DARK, padding: "clamp(18px,2.4vw,28px)" }}>
            <div><p style={{ fontFamily: SG, fontSize: ".9rem", fontWeight: 600, opacity: 0.7 }}>Rank {sel + 1} of {list.length}</p><p className="mt-1">{Name(o, "clamp(1.5rem,2.4vw,2.1rem)", DARK)}</p><p className="mt-1" style={{ fontFamily: SG, fontSize: ".95rem", opacity: 0.75 }}>{o.sub} · {o.method}</p></div>
            <div><p style={{ fontFamily: SG, fontSize: ".85rem", fontWeight: 600, opacity: 0.7 }}>Total polyphenols</p><p style={{ fontFamily: UDC, fontWeight: 700, fontSize: "clamp(2.2rem,3.6vw,3.2rem)", lineHeight: 1, letterSpacing: "-.04em" }}>{tot(o)}</p></div>
            <div><p style={{ fontFamily: SG, fontSize: ".85rem", fontWeight: 600, opacity: 0.7 }}>Oleocanthal + oleacein</p><p style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(2.2rem,3.6vw,3.2rem)", lineHeight: 1, letterSpacing: "-.04em" }}>{cmp(o)}</p></div>
            <span style={{ backgroundColor: DARK, color: LIME, borderRadius: 999, padding: ".85rem 1.25rem", fontFamily: SG, fontSize: ".95rem", fontWeight: 600, whiteSpace: "nowrap" }}>Open this oil →</span>
          </div>
        </div>
      )}

      {/* ───────── B · The spotlight ───────── */}
      {view === "B" && (
        <div key="B" className="im-in mt-6">
          <div className="relative overflow-hidden rounded-3xl" style={{ height: "clamp(480px,62vw,680px)", background: `radial-gradient(60% 70% at 50% 62%, rgba(205,219,45,.22) 0%, rgba(27,66,41,.5) 45%, ${DARK} 100%)`, border: `1px solid ${fg(0.12)}` }}
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => { if (touchX === null) return; const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); setTouchX(null); }}>
            <span key={`n-${o.id}`} className="im-pop absolute left-0 right-0 text-center select-none" aria-hidden="true" style={{ top: "8%", fontFamily: UDC, fontWeight: 700, fontSize: "clamp(6.5rem,24vw,21rem)", lineHeight: 0.9, letterSpacing: "-.06em", color: LIME, opacity: 0.2, fontVariantNumeric: "tabular-nums" }}>{n(o.total!.v)}</span>
            {sel > 0 && <button type="button" onClick={() => step(-1)} aria-label="Previous oil" className="absolute hidden md:flex items-end justify-center" style={{ left: "6%", bottom: "16%", height: "42%", background: "none", border: "none", cursor: "pointer", opacity: 0.4 }}>{Bottle(list[sel - 1], "100%")}</button>}
            {sel < list.length - 1 && <button type="button" onClick={() => step(1)} aria-label="Next oil" className="absolute hidden md:flex items-end justify-center" style={{ right: "6%", bottom: "16%", height: "42%", background: "none", border: "none", cursor: "pointer", opacity: 0.4 }}>{Bottle(list[sel + 1], "100%")}</button>}
            <div key={o.id} className="im-pop absolute left-0 right-0 flex justify-center" style={{ top: "9%", bottom: "13%" }}>{Bottle(o, "100%")}</div>
            <div className="absolute left-0 right-0 bottom-0 flex flex-wrap items-end justify-between gap-4" style={{ padding: "clamp(16px,2.6vw,30px)", background: "linear-gradient(180deg, rgba(16,34,27,0) 0%, rgba(16,34,27,.92) 60%)" }}>
              <div>
                <p style={{ fontFamily: SG, fontSize: ".92rem", fontWeight: 600, color: LIME }}>Rank {sel + 1} of {list.length} · {harvest}</p>
                <p className="mt-1">{Name(o, "clamp(1.6rem,3vw,2.6rem)")}</p>
                <p className="mt-1" style={{ fontFamily: SG, fontSize: ".95rem", color: fg(0.7) }}>{o.sub}</p>
              </div>
              <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
                <div><p style={quiet}>Total polyphenols</p><p style={{ fontFamily: UDC, fontWeight: 700, fontSize: "clamp(2rem,3.6vw,3.2rem)", lineHeight: 1, letterSpacing: "-.04em", color: LIME }}>{tot(o)}</p></div>
                <div><p style={quiet}>Oleocanthal + oleacein</p><p style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(2rem,3.6vw,3.2rem)", lineHeight: 1, letterSpacing: "-.04em" }}>{cmp(o)}</p></div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => step(-1)} disabled={sel === 0} aria-label="Previous oil" style={{ width: 48, height: 48, borderRadius: 999, border: "none", backgroundColor: sel === 0 ? fg(0.12) : CREAM, color: sel === 0 ? fg(0.35) : DARK, fontSize: "1.2rem", cursor: "pointer" }}>←</button>
                  <button type="button" onClick={() => step(1)} disabled={sel === list.length - 1} aria-label="Next oil" style={{ width: 48, height: 48, borderRadius: 999, border: "none", backgroundColor: sel === list.length - 1 ? fg(0.12) : CREAM, color: sel === list.length - 1 ? fg(0.35) : DARK, fontSize: "1.2rem", cursor: "pointer" }}>→</button>
                </div>
              </div>
            </div>
          </div>
          {/* The strip: every bottle of the harvest, in rank order */}
          <div className="im-scroll mt-4 flex gap-2 overflow-x-auto pb-1">
            {list.map((q, i) => (
              <button key={q.id} type="button" onClick={() => setSel(i)} aria-pressed={i === sel} className="im-item flex-shrink-0 flex flex-col items-center justify-end" style={{ width: 92, height: 132, borderRadius: 16, border: `1.5px solid ${i === sel ? LIME : fg(0.12)}`, backgroundColor: i === sel ? "rgba(205,219,45,.12)" : fg(0.04), cursor: "pointer", padding: "8px 6px 8px", color: CREAM }}>
                {Bottle(q, 72)}
                <span className="mt-2" style={{ fontFamily: SG, fontSize: ".74rem", fontVariantNumeric: "tabular-nums", color: i === sel ? LIME : fg(0.6) }}><b style={{ fontFamily: UDC }}>{i + 1}</b> · {tot(q)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ───────── C · The gallery ───────── */}
      {view === "C" && (
        <div key="C" className="im-in mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {list.map((q, i) => (
            <div key={q.id} className="im-tile im-item relative overflow-hidden" style={{ borderRadius: 22, border: `1.5px solid ${fg(0.1)}`, background: `radial-gradient(70% 55% at 50% 38%, rgba(205,219,45,${i < 3 ? 0.26 : 0.13}) 0%, rgba(27,66,41,.35) 55%, rgba(255,250,234,.04) 100%)` }}>
              <span className="absolute" style={{ left: 12, top: 12, minWidth: 42, height: 42, padding: "0 10px", borderRadius: 999, backgroundColor: i < 3 ? LIME : "rgba(16,34,27,.8)", color: i < 3 ? DARK : CREAM, fontFamily: UDC, fontWeight: 700, fontSize: "1.15rem", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
              <div className="flex items-end justify-center" style={{ height: "clamp(190px,24vw,280px)", paddingTop: 22 }}>{Bottle(q, "88%")}</div>
              <div style={{ padding: "14px 16px 18px" }}>
                <p>{Name(q, "clamp(1rem,1.3vw,1.2rem)")}</p>
                <p className="mt-1 truncate" style={{ fontFamily: SG, fontSize: ".82rem", color: fg(0.55) }}>{q.sub}</p>
                <p className="mt-4 flex items-baseline gap-1.5"><span style={{ fontFamily: UDC, fontWeight: 300, fontSize: "clamp(1.8rem,2.8vw,2.5rem)", lineHeight: 0.95, letterSpacing: "-.03em", color: LIME, fontVariantNumeric: "tabular-nums" }}>{tot(q)}</span><span style={{ fontFamily: SG, fontSize: ".78rem", color: fg(0.55) }}>mg/kg</span></p>
                <div className="mt-3" style={{ height: 5, borderRadius: 3, backgroundColor: fg(0.1) }}><div style={{ height: "100%", borderRadius: 3, width: `${(q.total!.v / max) * 100}%`, background: `linear-gradient(90deg, #5C7A2E, ${LIME})` }} /></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ───────── D · Head to head ───────── */}
      {view === "D" && (() => {
        const a = list[left], b = list[right];
        const rows: { label: string; av: number | null; bv: number | null; fmt: (q: BoardOil) => string; lowWins?: boolean }[] = [
          { label: "Total polyphenols, mg/kg", av: a.total!.v, bv: b.total!.v, fmt: tot },
          { label: "Oleocanthal + oleacein, mg/kg", av: a.compounds?.v ?? null, bv: b.compounds?.v ?? null, fmt: cmp },
          { label: "Price per 500 ml", av: a.priceEur500, bv: b.priceEur500, fmt: (q) => (q.priceEur500 === null ? "–" : eur(q.priceEur500)), lowWins: true },
          { label: "€ per 100 mg oleocanthal + oleacein", av: a.value, bv: b.value, fmt: (q) => (q.value === null ? "–" : eur(q.value)), lowWins: true },
        ];
        const pick = (val: number, set: (i: number) => void, side: string) => (
          <select value={val} onChange={(e) => set(Number(e.target.value))} aria-label={`Oil on the ${side}`} style={{ fontFamily: SG, fontSize: ".95rem", fontWeight: 600, color: DARK, backgroundColor: CREAM, border: "none", borderRadius: 999, padding: ".6rem 1rem", maxWidth: "100%", cursor: "pointer" }}>
            {list.map((q, i) => <option key={q.id} value={i}>{i + 1}. {q.brand} {q.oil}</option>)}
          </select>
        );
        const side = (q: BoardOil, i: number, align: "left" | "right") => (
          <div className="flex flex-col items-center text-center min-w-0">
            <div className="flex items-end justify-center" style={{ height: "clamp(190px,30vw,360px)" }}>{Bottle(q, "100%")}</div>
            <p className="mt-4" style={{ fontFamily: SG, fontSize: ".88rem", fontWeight: 600, color: LIME }}>Rank {i + 1}</p>
            <p className="mt-1">{Name(q, "clamp(1.1rem,2vw,1.7rem)")}</p>
            <p className="mt-1" style={{ ...quiet, fontSize: ".82rem" }}>{q.sub}</p>
            <div className="mt-3">{pick(i, align === "left" ? setLeft : setRight, align)}</div>
          </div>
        );
        return (
          <div key="D" className="im-in mt-6 rounded-3xl" style={{ border: `1px solid ${fg(0.12)}`, background: `radial-gradient(50% 60% at 50% 30%, rgba(205,219,45,.1) 0%, rgba(255,250,234,.03) 70%)`, padding: "clamp(16px,3vw,40px)" }}>
            <div className="im-duel grid gap-x-6 gap-y-8 items-center">
              <div className="im-da">{side(a, left, "left")}</div>
              <div className="im-dm grid gap-6">
                {rows.map((r) => {
                  const both = r.av !== null && r.bv !== null;
                  const m = Math.max(r.av ?? 0, r.bv ?? 0, 1);
                  const aWins = both && (r.lowWins ? r.av! < r.bv! : r.av! > r.bv!);
                  const bWins = both && (r.lowWins ? r.bv! < r.av! : r.bv! > r.av!);
                  const bar = (v: number | null, win: boolean, dir: "l" | "r") => (
                    <div className="flex" style={{ justifyContent: dir === "l" ? "flex-end" : "flex-start" }}>
                      <div style={{ height: 30, width: v === null ? 0 : `${Math.max(3, (v / m) * 100)}%`, borderRadius: dir === "l" ? "15px 4px 4px 15px" : "4px 15px 15px 4px", backgroundColor: win ? LIME : fg(0.28), transition: "width .5s cubic-bezier(.2,.7,.2,1)" }} />
                    </div>
                  );
                  return (
                    <div key={r.label}>
                      <p className="text-center mb-2" style={quiet}>{r.label}</p>
                      <div className="grid gap-2 items-center" style={{ gridTemplateColumns: "clamp(4.4rem,9vw,6.6rem) minmax(0,1fr) minmax(0,1fr) clamp(4.4rem,9vw,6.6rem)" }}>
                        <span className="text-right" style={{ fontFamily: UDC, fontWeight: aWins ? 700 : 300, fontSize: "clamp(1.1rem,2.2vw,1.9rem)", letterSpacing: "-.02em", color: aWins ? LIME : CREAM, fontVariantNumeric: "tabular-nums" }}>{r.fmt(a)}</span>
                        {bar(r.av, aWins, "l")}{bar(r.bv, bWins, "r")}
                        <span style={{ fontFamily: UDC, fontWeight: bWins ? 700 : 300, fontSize: "clamp(1.1rem,2.2vw,1.9rem)", letterSpacing: "-.02em", color: bWins ? LIME : CREAM, fontVariantNumeric: "tabular-nums" }}>{r.fmt(b)}</span>
                      </div>
                    </div>
                  );
                })}
                <div className="grid grid-cols-2 gap-4 pt-2" style={{ borderTop: `1px solid ${fg(0.14)}`, fontFamily: SG, fontSize: ".88rem", lineHeight: 1.5, color: fg(0.75) }}>
                  <p className="text-right">{a.method}<br />{a.lab ?? "lab not named"}</p>
                  <p>{b.method}<br />{b.lab ?? "lab not named"}</p>
                </div>
              </div>
              <div className="im-db">{side(b, right, "right")}</div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
