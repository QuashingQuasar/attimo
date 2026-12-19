import type { ReactNode } from "react";
import type { BoardOil } from "./IndexGallery";
import { FRESH_KEYS, PROOF_POINTS, SCORE_WEIGHTS, type FreshKey } from "@/lib/polyphenolScore";
import { bottleField } from "@/lib/indexBottleFields";

// One oil as the Polyphenol Index shows it: the bottle photo with its score,
// and the sheet beside it (figures, the score's four parts as tiles, lab,
// price and shipping). The Index board and the certificate pages both render
// these, so one oil reads the same wherever it appears.

const LEAF = "#1B4229", LIME = "#CDDB2D";
// Theme tokens for the Index top (global.css, .ix-top); the fallbacks are the dark look.
const CREAM = "var(--ix-fg,#FFFAEA)", SAGE = "var(--ix-mute,#9BAA95)", GRD = "var(--ix-ground,#0E1C15)", ACC = "var(--ix-acc,#CDDB2D)";
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const cr = (a: number) => `color-mix(in srgb,${CREAM} ${Math.round(a * 1000) / 10}%,transparent)`;
const REGIONS: Record<string, string> = { EU: "Europe", UK: "United Kingdom", US: "United States" };
const n = (v: number) => Math.round(v).toLocaleString("en-US");
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-12" → "December 2026". */
const monthName = (ym: string) => { const m = /^(\d{4})-(\d{2})/.exec(ym); return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : ym; };
// A cut-out's URL carries its pixel height (?h=, see indexCutouts.ts); draw it no taller than 1.5 pixels per CSS pixel so it stays sharp.
const sharpHeight = (src: string) => { const m = /[?&]h=(\d+)/.exec(src); return m ? Math.round(Number(m[1]) / 1.5) : null; };
const eur = (v: number) => (Math.abs(v - Math.round(v)) < 0.005 ? `€${Math.round(v)}` : `€${v.toFixed(2)}`);

/** Styles the sheet and photo need; the board adds its own on top. */
export const SHEET_CSS = `
.ix-link{color:var(--ix-acc,#CDDB2D);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.ix-link:hover{color:var(--ix-fg,#FFFAEA)}
.ix-link:focus-visible{outline:2px solid var(--ix-acc,#CDDB2D);outline-offset:3px}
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
.dk-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
`;

const til = (est?: boolean) => (est ? "~" : "");
const T = (q: BoardOil) => `${til(q.total!.est)}${n(q.total!.v)}`;
const OC = (q: BoardOil) => (q.oleocanthal === null ? null : `${til(q.compounds?.est)}${n(q.oleocanthal)}`);
const OA = (q: BoardOil) => (q.oleacein === null ? null : `${til(q.compounds?.est)}${n(q.oleacein)}`);
const place = (q: BoardOil) => q.sub.replace(" · ", " from ");
const label: React.CSSProperties = { fontFamily: SG, fontSize: ".92rem", lineHeight: 1.4, color: SAGE };

export function Bottle({ q, cut, h }: { q: BoardOil; cut: Record<string, string>; h: number | string }) {
  const src = cut[q.id] ?? cut[q.slug];
  if (src) return <img className="ix-bottle" src={src} loading="lazy" decoding="async" alt={`${q.brand} ${q.oil}`} style={{ height: h, maxHeight: sharpHeight(src) ?? undefined, alignSelf: "flex-end", width: "auto", maxWidth: "100%", display: "block", objectFit: "contain", objectPosition: "center bottom", filter: "drop-shadow(0 12px 14px rgba(14,28,21,.3))" }} />;
  return <span className="ix-bottle" role="img" aria-label={`${q.brand} ${q.oil}, no photo`} style={{ height: h, aspectRatio: "1 / 3.1", maxWidth: "100%", display: "block", borderRadius: "38% 38% 10px 10px / 22% 22% 10px 10px", background: LEAF, border: `1px solid ${cr(0.18)}` }} />;
}

const Name = (q: BoardOil, size: string) => (
  <span style={{ fontFamily: UDC, fontSize: size, letterSpacing: "-.02em", lineHeight: 1.05, color: CREAM }}>
    <span style={{ fontWeight: 700 }}>{q.brand}</span> <span style={{ fontWeight: 300 }}>{q.oil}</span>
  </span>
);
const Big = (v: string | null, size: string, color = CREAM) => (
  <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: v ? size : "1.1rem", lineHeight: 1, letterSpacing: "-.03em", color: v ? color : SAGE, fontVariantNumeric: "tabular-nums" }}>{v ?? "Not published"}</span>
);

const FRESH_NAME: Record<FreshKey, string> = { acidity: "Acidity", peroxides: "Peroxides", k232: "K232", k268: "K268" };
const FRESH_DEC: Record<FreshKey, number> = { acidity: 2, peroxides: 1, k232: 2, k268: 3 };
const fmtFresh = (k: FreshKey, v: number) => v.toFixed(Math.max(FRESH_DEC[k], (String(v).split(".")[1] ?? "").length));
const METHOD_TIP: Record<number, string> = { 4: "Measured on IOC Method 2", 3: "Measured on IOC Method 1, or an IOC method without its variant", 0: "Not measured on an IOC method" };
const pv = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
const Frac = (v: number, of: number) => <span className="ix-frac">{pv(v)}<i>/{of}</i></span>;
type Cell = { k: string; v: React.ReactNode; tip?: string; off?: boolean };
const Tile = ({ name, pts, cells, foot }: { name: string; pts: [number, number] | null; cells: Cell[]; foot?: string }) => (
  <div className="ix-tile-s">
    <div className="flex items-baseline justify-between gap-3">
      <p className="ix-tname">{name}</p>
      {pts && <span style={{ fontSize: "1.15rem", fontWeight: 700 }}>{Frac(pts[0], pts[1])}</span>}
    </div>
    {pts && <div className="ix-meter" role="img" aria-label={`${pv(pts[0])} of ${pts[1]} points`}><span style={{ width: `${Math.max(0, Math.min(100, (pts[0] / pts[1]) * 100))}%` }} /></div>}
    <dl className="ix-cells">
      {cells.map((c) => (
        <div key={c.k} className="ix-cell" title={c.tip} style={{ opacity: c.off ? 0.5 : 1 }}>
          <dt>{c.k}</dt>
          <dd>{c.v}{c.tip && <span className="dk-sr">. {c.tip}</span>}</dd>
        </div>
      ))}
    </dl>
    {foot && <p className="ix-tnote mt-2">{foot}</p>}
  </div>
);

/** The chosen oil's bottle on its own, large and whole, with its score. */
export function OilPhoto({ q, cut, h }: { q: BoardOil; cut: Record<string, string>; h: string }) {
  return (
    <div className="ix-photo relative overflow-hidden" style={{ height: h, borderRadius: 22, background: bottleField(q.id, q.slug) }}>
      <span aria-hidden="true" className="absolute" style={{ left: "26%", right: "26%", bottom: 18, height: 16, borderRadius: "50%", background: "rgba(14,28,21,.28)", filter: "blur(8px)" }} />
      <span className="absolute left-0 right-0 flex justify-center" style={{ top: "9%", bottom: 22 }}><Bottle q={q} cut={cut} h="100%" /></span>
      <span className="absolute flex items-baseline gap-1.5" style={{ left: 18, top: 14, fontFamily: SG, fontVariantNumeric: "tabular-nums" }}>
        {q.score
          ? <span aria-label={`Index score ${q.score.display}`} style={{ fontWeight: 700, fontSize: "2.6rem", lineHeight: 1, letterSpacing: "-.04em", color: "var(--ink)" }}>{q.score.display}</span>
          : <span style={{ fontWeight: 600, fontSize: "1rem", color: "var(--ink)" }}>No score</span>}
      </span>
    </div>
  );
}

/**
 * One oil's panel: name and score, the figures, four tiles (the score's parts,
 * each with the figures that earned it), then lab, price and shipping. Every
 * figure appears once. `actions` sits beside the name (the board's buttons).
 */
export function OilSheet({ q, actions, rank = null }: { q: BoardOil; actions?: ReactNode; rank?: string | null }) {
  const t = q.total!, s = q.score;
  const qi = q.scoreInputs.quality;
  const hasFresh = !!qi && FRESH_KEYS.some((k) => qi[k] !== null);
  const mg = (v: string | null) => (v ? <>{v}<i> mg/kg</i></> : <i>Not published</i>);
  const pair: Cell[] = [{ k: "Oleocanthal", v: mg(OC(q)) }, { k: "Oleacein", v: mg(OA(q)) }];
  const total: Cell[] = t.est
    ? [{ k: "On IOC Method 2", v: mg(T(q)), tip: `Estimated from the lab's ${q.pTotalMethod} figure; likely between ${n(t.low)} and ${n(t.high)} mg/kg` }, { k: `Printed by ${q.pTotalMethod}`, v: mg(q.pTotal !== null ? n(q.pTotal) : null) }]
    : [{ k: "Measured by", v: q.pTotalMethod }, { k: "Total", v: mg(T(q)) }];
  const fresh: Cell[] = hasFresh
    ? FRESH_KEYS.filter((k) => qi![k] !== null).map((k) => ({ k: FRESH_NAME[k], v: <>{fmtFresh(k, qi![k]!)}</> }))
    : [{ k: "Acidity, peroxides, K values", v: <i>Not published</i> }];
  const p = s?.proof;
  const proof: Cell[] = p ? [
    { k: "IOC method", v: Frac(p.method, PROOF_POINTS.method2), tip: METHOD_TIP[p.method], off: !p.method },
    { k: "Harvest", v: Frac(p.harvest, PROOF_POINTS.harvest), tip: p.harvest ? "The report states the harvest" : "The report does not state the harvest", off: !p.harvest },
    { k: "Lot", v: Frac(p.lot, PROOF_POINTS.lot), tip: p.lot ? `The report states the lot${q.scoreInputs.lot ? `: ${q.scoreInputs.lot}` : ""}` : "The report does not state a lot or tank", off: !p.lot },
  ] : [];
  const report = q.reportStatus === "viewable" ? <a className="ix-link" href={q.reportHref} target="_blank" rel="noopener">lab report</a> : q.reportStatus === "pending" ? "report not yet published" : "no public report";
  const ships = q.regions.length ? q.regions.map((r) => REGIONS[r] ?? r).join(", ") : q.availability ?? "not stated";
  const price = q.priceEur500 !== null ? `${eur(q.priceEur500)} for 500 ml` : q.price ?? "Price not listed";
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div className="min-w-0 flex-1" style={{ minWidth: "12rem" }}>
          <p>{Name(q, "clamp(1.7rem,3vw,2.6rem)")}</p>
          <p className="mt-1" style={{ ...label, fontSize: "1rem" }}>{place(q)}</p>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-5">
        <div>
          <p style={label}>Total polyphenols, mg/kg</p>
          <p className="mt-1">{Big(T(q), "clamp(3rem,5.4vw,4.6rem)", ACC)}</p>
        </div>
        <div>
          <p style={label}>Oleocanthal, mg/kg</p>
          <p className="mt-1">{Big(OC(q), "clamp(1.8rem,2.8vw,2.4rem)")}</p>
        </div>
        <div>
          <p style={label}>Oleacein, mg/kg</p>
          <p className="mt-1">{Big(OA(q), "clamp(1.8rem,2.8vw,2.4rem)")}</p>
        </div>
      </div>
      <p className="mt-4" style={{ ...label, maxWidth: "62ch" }}>
        {t.est
          ? <>Estimated on IOC Method 2 from the {q.pTotal !== null ? `${n(q.pTotal)} mg/kg` : "figure"} its lab printed by {q.pTotalMethod}. Likely between {n(t.low)} and {n(t.high)}.</>
          : <>Measured by {q.pTotalMethod}</>}
      </p>

      <div className="mt-6 pt-6 flex items-end gap-3" style={{ borderTop: `1px solid ${cr(0.14)}` }}>
        {s
          ? <><p style={{ fontFamily: SG, fontWeight: 700, fontSize: "clamp(2.6rem,4vw,3.4rem)", lineHeight: 0.9, letterSpacing: "-.04em", color: ACC, fontVariantNumeric: "tabular-nums" }}>{s.display}<span style={{ fontWeight: 400, fontSize: ".4em", letterSpacing: 0, color: SAGE }}>/100</span></p><p style={{ ...label, paddingBottom: 2 }}>Index score{rank ? ` · ${rank}` : ""}</p></>
          : <p style={{ ...label, fontSize: "1rem" }}>No Index score: no lab report is public for this oil and harvest.</p>}
      </div>

      <div className="ix-tiles mt-5">
        <Tile name="Oleocanthal + oleacein" pts={s ? [s.parts.pair, SCORE_WEIGHTS.pair] : null} cells={pair} />
        <Tile name="Total polyphenols" pts={s ? [s.parts.total, SCORE_WEIGHTS.total] : null} cells={total} />
        {hasFresh && <Tile name="Freshness" pts={null} cells={fresh} foot="Shown as published; not part of the score" />}
        {s && <Tile name="The report" pts={[s.parts.proof, SCORE_WEIGHTS.proof]} cells={proof} foot={q.scoreInputs.proofAssumed ? "Certificate not yet read by us; points assumed" : undefined} />}
      </div>

      <div className="ix-lines mt-6 pt-5" style={{ borderTop: `1px solid ${cr(0.14)}` }}>
        <p><span>Lab method</span><span>{q.method}</span></p>
        <p><span>Lab</span><span>{q.lab ?? "Not named"} · {report}</span></p>
        <p><span>Price</span><span>{price}{q.value !== null && <> · {q.compounds?.est ? "~" : ""}{eur(q.value)} per 100 mg of oleocanthal + oleacein</>}</span></p>
        <p><span>Ships to</span><span>{ships} · <a className="ix-link" href={q.sourceUrl} target="_blank" rel="noopener">{q.brand}'s page</a></span></p>
        <p><span>Checked</span><span>{monthName(q.verified)}, against {q.brand}'s page{q.reportStatus === "viewable" ? " and lab report" : ""}</span></p>
      </div>
      {q.note && <p className="mt-5" style={{ ...label, fontSize: ".95rem", lineHeight: 1.55, maxWidth: "68ch" }}>{q.note}</p>}
    </div>
  );
}
