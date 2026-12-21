import type { ReactNode } from "react";
import type { BoardOil } from "./IndexGallery";
import { FRESH_KEYS, PROOF_POINTS, SCORE_WEIGHTS, type FreshKey } from "@/lib/polyphenolScore";
import { bottleField } from "@/lib/indexBottleFields";
import { uiEn, type BoardUi } from "@/lib/polyphenolIndexContent/ui.en";
import { fmtInt, fmtEur, fmtDecStr, fill } from "@/lib/indexFormat";

// One oil as the Polyphenol Index shows it: the bottle photo with its score,
// and the sheet beside it (figures, the score's four parts as tiles, lab,
// price and shipping). The Index board and the certificate pages both render
// these, so one oil reads the same wherever it appears.

const LEAF = "#1B4229", LIME = "#CDDB2D";
// Theme tokens for the Index top (global.css, .ix-top); the fallbacks are the dark look.
const CREAM = "var(--ix-fg,#FFFAEA)", SAGE = "var(--ix-mute,#9BAA95)", GRD = "var(--ix-ground,#0E1C15)", ACC = "var(--ix-acc,#CDDB2D)";
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const cr = (a: number) => `color-mix(in srgb,${CREAM} ${Math.round(a * 1000) / 10}%,transparent)`;
/** "2026-12" → "December 2026", in the page language. */
const monthName = (ym: string, months: string[]) => { const m = /^(\d{4})-(\d{2})/.exec(ym); return m ? `${months[Number(m[2]) - 1]} ${m[1]}` : ym; };
// A cut-out's URL carries its pixel height (?h=, see indexCutouts.ts); draw it no taller than 1.5 pixels per CSS pixel so it stays sharp.
const sharpHeight = (src: string) => { const m = /[?&]h=(\d+)/.exec(src); return m ? Math.round(Number(m[1]) / 1.5) : null; };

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
const label: React.CSSProperties = { fontFamily: SG, fontSize: ".92rem", lineHeight: 1.4, color: SAGE };

export function Bottle({ q, cut, h, ui = uiEn }: { q: BoardOil; cut: Record<string, string>; h: number | string; ui?: BoardUi }) {
  const src = cut[q.id] ?? cut[q.slug];
  if (src) return <img className="ix-bottle" src={src} loading="lazy" decoding="async" alt={`${q.brand} ${q.oil}`} style={{ height: h, maxHeight: sharpHeight(src) ?? undefined, alignSelf: "flex-end", width: "auto", maxWidth: "100%", display: "block", objectFit: "contain", objectPosition: "center bottom", filter: "drop-shadow(0 12px 14px rgba(14,28,21,.3))" }} />;
  return <span className="ix-bottle" role="img" aria-label={fill(ui.sheet.noPhoto, { name: `${q.brand} ${q.oil}` })} style={{ height: h, aspectRatio: "1 / 3.1", maxWidth: "100%", display: "block", borderRadius: "38% 38% 10px 10px / 22% 22% 10px 10px", background: LEAF, border: `1px solid ${cr(0.18)}` }} />;
}

const Name = (q: BoardOil, size: string) => (
  <span style={{ fontFamily: UDC, fontSize: size, letterSpacing: "-.02em", lineHeight: 1.05, color: CREAM }}>
    <span style={{ fontWeight: 700 }}>{q.brand}</span> <span style={{ fontWeight: 300 }}>{q.oil}</span>
  </span>
);
const Big = (v: string | null, size: string, color = CREAM, none = uiEn.sheet.notPublished) => (
  <span style={{ fontFamily: UDC, fontWeight: 700, fontSize: v ? size : "1.1rem", lineHeight: 1, letterSpacing: "-.03em", color: v ? color : SAGE, fontVariantNumeric: "tabular-nums" }}>{v ?? none}</span>
);

const FRESH_DEC: Record<FreshKey, number> = { acidity: 2, peroxides: 1, k232: 2, k268: 3 };
const fmtFresh = (k: FreshKey, v: number, lang: string) => fmtDecStr(v.toFixed(Math.max(FRESH_DEC[k], (String(v).split(".")[1] ?? "").length)), lang);
const pv = (v: number, lang = "en") => (Number.isInteger(v) ? String(v) : fmtDecStr(v.toFixed(1), lang));
const Frac = (v: number, of: number, lang = "en") => <span className="ix-frac">{pv(v, lang)}<i>/{of}</i></span>;
type Cell = { k: string; v: React.ReactNode; tip?: string; off?: boolean };
const Tile = ({ name, pts, cells, foot, ui = uiEn, lang = "en" }: { name: string; pts: [number, number] | null; cells: Cell[]; foot?: string; ui?: BoardUi; lang?: string }) => (
  <div className="ix-tile-s">
    <div className="flex items-baseline justify-between gap-3">
      <p className="ix-tname">{name}</p>
      {pts && <span style={{ fontSize: "1.15rem", fontWeight: 700 }}>{Frac(pts[0], pts[1], lang)}</span>}
    </div>
    {pts && <div className="ix-meter" role="img" aria-label={fill(ui.sheet.pointsAria, { v: pv(pts[0], lang), of: pts[1] })}><span style={{ width: `${Math.max(0, Math.min(100, (pts[0] / pts[1]) * 100))}%` }} /></div>}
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
export function OilPhoto({ q, cut, h, ui = uiEn }: { q: BoardOil; cut: Record<string, string>; h: string; ui?: BoardUi }) {
  return (
    <div className="ix-photo relative overflow-hidden" style={{ height: h, borderRadius: 22, background: bottleField(q.id, q.slug) }}>
      <span aria-hidden="true" className="absolute" style={{ left: "26%", right: "26%", bottom: 18, height: 16, borderRadius: "50%", background: "rgba(14,28,21,.28)", filter: "blur(8px)" }} />
      <span className="absolute left-0 right-0 flex justify-center" style={{ top: "9%", bottom: 22 }}><Bottle q={q} cut={cut} h="100%" ui={ui} /></span>
      <span className="absolute flex items-baseline gap-1.5" style={{ left: 18, top: 14, fontFamily: SG, fontVariantNumeric: "tabular-nums" }}>
        {q.score
          ? <span aria-label={fill(ui.sheet.scoreAria, { s: q.score.display })} style={{ fontWeight: 700, fontSize: "2.6rem", lineHeight: 1, letterSpacing: "-.04em", color: "var(--ink)" }}>{q.score.display}</span>
          : <span style={{ fontWeight: 600, fontSize: "1rem", color: "var(--ink)" }}>{ui.sheet.noScore}</span>}
      </span>
    </div>
  );
}

/**
 * One oil's panel: name and score, the figures, four tiles (the score's parts,
 * each with the figures that earned it), then lab, price and shipping. Every
 * figure appears once. `actions` sits beside the name (the board's buttons).
 */
export function OilSheet({ q, actions, rank = null, ui = uiEn, lang = "en" }: { q: BoardOil; actions?: ReactNode; rank?: string | null; ui?: BoardUi; lang?: string }) {
  const S = ui.sheet;
  const n = (v: number) => fmtInt(v, lang);
  const eur = (v: number) => fmtEur(v, lang);
  const T = (q: BoardOil) => `${til(q.total!.est)}${n(q.total!.v)}`;
  const OC = (q: BoardOil) => (q.oleocanthal === null ? null : `${til(q.compounds?.est)}${n(q.oleocanthal)}`);
  const OA = (q: BoardOil) => (q.oleacein === null ? null : `${til(q.compounds?.est)}${n(q.oleacein)}`);
  const place = (q: BoardOil) => q.sub.replace(" · ", ui.fromJoin);
  const Fr = (v: number, of: number) => Frac(v, of, lang);
  const t = q.total!, s = q.score;
  const qi = q.scoreInputs.quality;
  const hasFresh = !!qi && FRESH_KEYS.some((k) => qi[k] !== null);
  const mg = (v: string | null) => (v ? <>{v}<i> mg/kg</i></> : <i>{S.notPublished}</i>);
  const pair: Cell[] = [{ k: S.oleocanthal, v: mg(OC(q)) }, { k: S.oleacein, v: mg(OA(q)) }];
  const total: Cell[] = t.est
    ? [{ k: S.onM2, v: mg(T(q)), tip: fill(S.estimatedTip, { m: q.pTotalMethod, low: n(t.low), high: n(t.high) }) }, { k: fill(S.printedBy, { m: q.pTotalMethod }), v: mg(q.pTotal !== null ? n(q.pTotal) : null) }]
    : [{ k: S.measuredBy, v: q.pTotalMethod }, { k: S.total, v: mg(T(q)) }];
  const fresh: Cell[] = hasFresh
    ? FRESH_KEYS.filter((k) => qi![k] !== null).map((k) => ({ k: S.freshNames[k], v: <>{fmtFresh(k, qi![k]!, lang)}</> }))
    : [{ k: S.freshNone, v: <i>{S.notPublished}</i> }];
  const p = s?.proof;
  const proof: Cell[] = p ? [
    { k: S.iocMethod, v: Fr(p.method, PROOF_POINTS.method2), tip: S.methodTip[p.method], off: !p.method },
    { k: S.harvest, v: Fr(p.harvest, PROOF_POINTS.harvest), tip: p.harvest ? S.harvestYes : S.harvestNo, off: !p.harvest },
    { k: S.lot, v: Fr(p.lot, PROOF_POINTS.lot), tip: p.lot ? (q.scoreInputs.lot ? fill(S.lotYesValue, { lot: q.scoreInputs.lot }) : S.lotYes) : S.lotNo, off: !p.lot },
  ] : [];
  const report = q.reportStatus === "viewable" ? <a className="ix-link" href={q.reportHref} target="_blank" rel="noopener">{S.reportLink}</a> : q.reportStatus === "pending" ? S.reportPending : S.reportNone;
  const ships = q.regions.length ? q.regions.map((r) => ui.regions[r] ?? r).join(", ") : q.availability ?? S.shipsNotStated;
  const price = q.priceEur500 !== null ? fill(S.priceFor500, { v: eur(q.priceEur500) }) : q.price ?? S.priceNotListed;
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
          <p style={label}>{S.totalHead}</p>
          <p className="mt-1">{Big(T(q), "clamp(3rem,5.4vw,4.6rem)", ACC, S.notPublished)}</p>
        </div>
        <div>
          <p style={label}>{S.oleocanthalHead}</p>
          <p className="mt-1">{Big(OC(q), "clamp(1.8rem,2.8vw,2.4rem)", CREAM, S.notPublished)}</p>
        </div>
        <div>
          <p style={label}>{S.oleaceinHead}</p>
          <p className="mt-1">{Big(OA(q), "clamp(1.8rem,2.8vw,2.4rem)", CREAM, S.notPublished)}</p>
        </div>
      </div>
      <p className="mt-4" style={{ ...label, maxWidth: "62ch" }}>
        {t.est
          ? <>{fill(S.estimatedFrom, { v: q.pTotal !== null ? fill(S.estimatedMg, { v: n(q.pTotal) }) : S.estimatedFigure, m: q.pTotalMethod, low: n(t.low), high: n(t.high) })}</>
          : <>{fill(S.measuredLine, { m: q.pTotalMethod })}</>}
      </p>

      <div className="mt-6 pt-6 flex items-end gap-3" style={{ borderTop: `1px solid ${cr(0.14)}` }}>
        {s
          ? <><p style={{ fontFamily: SG, fontWeight: 700, fontSize: "clamp(2.6rem,4vw,3.4rem)", lineHeight: 0.9, letterSpacing: "-.04em", color: ACC, fontVariantNumeric: "tabular-nums" }}>{s.display}<span style={{ fontWeight: 400, fontSize: ".4em", letterSpacing: 0, color: SAGE }}>/100</span></p><p style={{ ...label, paddingBottom: 2 }}>{S.indexScore}{rank ? ` · ${rank}` : ""}</p></>
          : <p style={{ ...label, fontSize: "1rem" }}>{S.noIndexScore}</p>}
      </div>

      <div className="ix-tiles mt-5">
        <Tile ui={ui} lang={lang} name={S.tilePair} pts={s ? [s.parts.pair, SCORE_WEIGHTS.pair] : null} cells={pair} />
        <Tile ui={ui} lang={lang} name={S.tileTotal} pts={s ? [s.parts.total, SCORE_WEIGHTS.total] : null} cells={total} />
        {hasFresh && <Tile ui={ui} lang={lang} name={S.tileFresh} pts={null} cells={fresh} foot={S.tileFreshFoot} />}
        {s && <Tile ui={ui} lang={lang} name={S.tileReport} pts={[s.parts.proof, SCORE_WEIGHTS.proof]} cells={proof} foot={q.scoreInputs.proofAssumed ? S.tileReportAssumed : undefined} />}
      </div>

      <div className="ix-lines mt-6 pt-5" style={{ borderTop: `1px solid ${cr(0.14)}` }}>
        <p><span>{S.labMethod}</span><span>{q.method}</span></p>
        <p><span>{S.lab}</span><span>{q.lab ?? S.labNotNamed} · {report}</span></p>
        <p><span>{S.price}</span><span>{price}{q.value !== null && <> · {fill(S.perValue, { v: `${q.compounds?.est ? "~" : ""}${eur(q.value)}` })}</>}</span></p>
        <p><span>{S.shipsTo}</span><span>{ships} · <a className="ix-link" href={q.sourceUrl} target="_blank" rel="noopener">{fill(S.producerPage, { brand: q.brand })}</a></span></p>
        <p><span>{S.checked}</span><span>{fill(S.checkedLine, { month: monthName(q.verified, ui.months), brand: q.brand })}{q.reportStatus === "viewable" ? S.checkedReport : ""}</span></p>
      </div>
      {q.note && <p className="mt-5" style={{ ...label, fontSize: ".95rem", lineHeight: 1.55, maxWidth: "68ch" }}>{q.note}</p>}
    </div>
  );
}
