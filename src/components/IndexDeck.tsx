import { useEffect, useRef } from "react";
import type { BoardOil } from "./IndexGallery";
import { bottleField } from "@/lib/indexBottleFields";
import { scoreOrder, SCORE_WEIGHTS } from "@/lib/polyphenolScore";
import { uiEn, type BoardUi } from "@/lib/polyphenolIndexContent/ui.en";
import { fmtInt, fmtDecStr, fill } from "@/lib/indexFormat";

/** Board order within a harvest: Index score, then total on IOC Method 2; oils without a score last. */
export const boardOrder = (a: BoardOil, b: BoardOil) => scoreOrder({ score: a.score, total: a.total?.v ?? null }, { score: b.score, total: b.total?.v ?? null });
/** "3 of 6", or "No score" for an oil without a public lab report. */
export const rankText = (q: BoardOil) => (q.rank ? `${q.rank} of ${q.of}` : "No score");

// The Polyphenol Index as a hand of cards: a cover-flow deck you flip through,
// one card per oil, grouped by harvest (newest first, ranked on the Index
// score within each harvest). The front shows the bottle standing in its
// green level and the three figures; the back shows what the lab found, the
// price and a line to cite. Port of the card-deck browser in
// ~/brain/Startup-Agents/card-deck-ux-brief.md (Startup Agents site, Dec 2026).
//
// React renders every card once; the deck itself (positions, turns, drag,
// momentum, tilt, readout) runs imperatively, as in the brief, so a move never
// re-renders the cards.

const GROUND = "#0E1C15", LEAF = "#1B4229", LIME = "#CDDB2D";
// Theme tokens for the Index top (light and dark values in global.css, .ix-top); the fallbacks are the dark look.
const CREAM = "var(--ix-fg,#FFFAEA)", SAGE = "var(--ix-mute,#9BAA95)", GRD = "var(--ix-ground,#0E1C15)", PNL = "var(--ix-panel,${PNL})", RCT = "var(--ix-rct,var(--rc))", ACC = "var(--ix-acc,#CDDB2D)";
const GROUP_COLOURS = [LIME, "#B3E58C", "#9DAE84", "#E6D28A"];
const UDC = "'UDC Working Man Sans', sans-serif", SG = "'Space Grotesk', sans-serif";
const REGIONS: Record<string, string> = { EU: "Europe", UK: "the United Kingdom", US: "the United States" };
const n = (v: number) => Math.round(v).toLocaleString("en-US");
const eur = (v: number) => (Math.abs(v - Math.round(v)) < 0.005 ? `€${Math.round(v)}` : `€${v.toFixed(2)}`);
const til = (est?: boolean) => (est ? "~" : "");

// The card face and its front: shared with the Gallery view (IndexMocks), which shows the same fronts as tiles.
export const FACE_CSS = `
.dk-sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.dk-face{grid-area:1/1;position:relative;height:100%;display:flex;flex-direction:column;overflow:hidden;border-radius:22px;
  background:${PNL};border:1.5px solid color-mix(in srgb,var(--rc) 55%,transparent);
  box-shadow:var(--ix-shadow,0 24px 48px rgba(0,0,0,.45)),var(--ix-inset,inset 0 0 0 6px rgba(14,28,21,.35))}
.dk-face::after{content:"";position:absolute;inset:-2px;background:${GRD};opacity:calc(var(--dim) * 1.05);pointer-events:none;z-index:7;border-radius:22px}
.dk-eye{margin:0;font-size:.9rem;color:${SAGE};position:relative;z-index:1}
.dk-eye b{font-weight:600;color:${RCT};margin-right:8px;font-variant-numeric:tabular-nums}
.dk-eye b::before{content:"No. "}

/* Front, top to bottom in the order a reader asks: which oil and where it ranks (the photo with its rank),
   what it is called and where it comes from, how much it holds, and how that figure was measured. */
.dk-front{padding:10px;gap:0}
.dk-photo{position:relative;flex:none;height:230px;border-radius:15px;overflow:hidden;
  background:var(--field,#D3CFC4);
  }
.dk-photo::after{content:"";position:absolute;left:28%;right:28%;bottom:12px;height:12px;border-radius:50%;background:rgba(14,28,21,.28);filter:blur(6px)}
.dk-photo img{position:absolute;left:50%;bottom:16px;z-index:1;transform:translateX(-50%);height:180px;max-width:64%;width:auto;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 10px 12px rgba(14,28,21,.3))}
.dk-photo .none{position:absolute;left:50%;bottom:16px;z-index:1;transform:translateX(-50%);height:180px;aspect-ratio:1/3.4;border-radius:40% 40% 9px 9px/18% 18% 9px 9px;background:${LEAF};box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ix-fg,#FFFAEA) 16%,transparent)}
.dk-rank{position:absolute;left:14px;top:10px;z-index:5;display:flex;align-items:baseline;gap:6px;font-variant-numeric:tabular-nums}
.dk-rank b{font-weight:700;font-size:2.6rem;line-height:1;letter-spacing:-.04em;color:${LEAF}}
.dk-rank span{font-size:.85rem;color:#5C6B57}
.dk-rank .ns{font-size:1rem;font-weight:600;color:${LEAF}}
/* The score alone on the card; its parts show on hover, focus or tap. */
.dk-score{position:relative;display:block;cursor:help;border-radius:6px}
.dk-score:focus-visible{outline:2px solid ${LEAF};outline-offset:3px}
.dk-rank .dk-tip{position:absolute;left:0;top:calc(100% + 8px);width:232px;padding:10px 12px;border-radius:10px;background:${GROUND};
  display:grid;gap:4px;font-size:.8rem;line-height:1.3;color:#FFFAEA;opacity:0;visibility:hidden;transform:translateY(-4px);
  transition:opacity .15s ease-out,transform .15s ease-out,visibility .15s;pointer-events:none;letter-spacing:0}
.dk-score:hover .dk-tip,.dk-score:focus .dk-tip{opacity:1;visibility:visible;transform:none}
.dk-rank .dk-tip span{font-size:inherit;color:inherit}
.dk-rank .dk-tip .h{font-weight:600;margin-bottom:2px}
.dk-rank .dk-tip .r{display:flex;justify-content:space-between;gap:12px}
.dk-rank .dk-tip .r span:first-child{color:#9BAA95}
.dk-rank .dk-tip .r span:last-child{font-variant-numeric:tabular-nums;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.dk-rank .dk-tip{transition:none;transform:none}}
.dk-body{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-evenly;padding:4px 8px 2px}
.dk-name{margin:0;font-family:${UDC};font-size:1.55rem;line-height:1.05;letter-spacing:-.015em;color:${CREAM};text-wrap:balance;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dk-name b{font-weight:700}.dk-name span{font-weight:300}
.dk-namebtn{all:unset;cursor:pointer}
.dk-namebtn::after{content:"";position:absolute;inset:0;z-index:4;border-radius:22px}
.dk-namebtn:focus-visible::after{outline:2px solid ${ACC};outline-offset:3px}
.dk-from{margin:5px 0 0;font-size:.9rem;line-height:1.3;color:${SAGE};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-figs{margin:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 28px;border-top:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 14%,transparent);padding-top:12px}
.dk-figs dd{margin:0}
.dk-lab{display:block;font-size:.8rem;line-height:1.2;color:${SAGE}}
.dk-total,.dk-print{grid-column:1/-1;display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.dk-print{margin-top:6px}
.dk-total .dk-lab,.dk-print .dk-lab{white-space:nowrap}
.dk-print dd > b{font-weight:600;font-size:1.05rem;line-height:1.1;color:${CREAM};font-variant-numeric:tabular-nums;white-space:nowrap}
.dk-print dd > b small{font-size:.72rem;font-weight:500;color:${SAGE};margin-left:3px}
.dk-total dd > b{display:block;white-space:nowrap;font-weight:700;font-size:1.8rem;line-height:1;letter-spacing:-.035em;color:${RCT};font-variant-numeric:tabular-nums}
.dk-total dd > b small{font-size:.9rem;font-weight:500;letter-spacing:0;color:${SAGE};margin-left:5px}
.dk-how{display:block;margin-top:4px;font-size:.8rem;line-height:1.25;color:color-mix(in srgb,var(--ix-fg,#FFFAEA) 72%,transparent)}
.dk-pair{margin-top:12px;border-top:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 10%,transparent);padding-top:10px}
.dk-pair + .dk-pair{padding-left:14px;border-left:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 10%,transparent)}
.dk-pair b{display:block;margin-top:2px;font-weight:600;font-size:1.2rem;line-height:1.1;color:${CREAM};font-variant-numeric:tabular-nums}
.dk-pair b small{font-size:.75rem;font-weight:500;color:${SAGE};margin-left:3px}
.dk-pair b.na{font-size:.9rem;font-weight:500;color:${SAGE}}
.dk-foot{margin-top:auto;position:relative;z-index:1;display:flex;align-items:center;gap:14px;padding-top:12px}
.dk-link{color:${RCT};font-size:.95rem;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.dk-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:var(--rc);color:${GROUND};font-weight:500;font-size:.95rem;text-decoration:none}
.dk-quiet{font-size:.92rem;color:${SAGE}}
@media (hover:hover){.dk-link:hover{color:${CREAM}}.dk-btn:hover{background:var(--ix-hover,#FFFAEA)}}

.soon .dk-photo img,.soon .dk-figs{opacity:.62}
.soon .dk-front{border-style:dashed}
.dk-stamp{position:absolute;right:16px;top:168px;z-index:3;transform:rotate(-12deg);padding:6px 12px;border:2px solid var(--rc);border-radius:6px;color:${RCT};font-size:.95rem;font-weight:500;background:color-mix(in srgb,var(--rc) 12%,${GRD})}

`;

const CSS = `
${FACE_CSS}
.dk{--cardh:500px;color:${CREAM};font-family:${SG}}
.dk-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.dk-tab{--rc:${LIME};display:inline-flex;align-items:baseline;gap:10px;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 22%,transparent);background:transparent;color:${SAGE};font:inherit;font-size:1rem;cursor:pointer;transition:color .2s,border-color .2s,background .2s}
.dk-tab .ct{font-size:.85rem;color:color-mix(in srgb,var(--ix-fg,#FFFAEA) 45%,transparent);font-variant-numeric:tabular-nums}
.dk-tab[aria-current]{color:${GROUND};background:var(--rc);border-color:${RCT}}
.dk-tab[aria-current] .ct{color:color-mix(in srgb, var(--ink-0e) 60%, transparent)}
.dk-tab:focus-visible,.dk-nav:focus-visible,.dk-seg:focus-visible{outline:2px solid ${ACC};outline-offset:3px}
@media (hover:hover){.dk-tab:not([aria-current]):hover{color:${CREAM};border-color:${RCT}}}

.dk-stage{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr) 52px;align-items:center;gap:16px;outline:none;--glow:${LIME};transition:--glow .7s ease}
.dk-stage:focus-visible .dk-deck{outline:1px dashed color-mix(in srgb,var(--ix-fg,#FFFAEA) 25%,transparent);outline-offset:14px;border-radius:24px}
@property --glow{syntax:'<color>';inherits:true;initial-value:#CDDB2D}
@property --dim{syntax:'<number>';inherits:true;initial-value:0}
.dk-deck{position:relative;z-index:1;height:calc(var(--cardh) + 64px);perspective:1400px;overflow-x:clip;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.dk-nav{position:relative;z-index:1;display:grid;place-items:center;width:52px;height:52px;border-radius:999px;border:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 22%,transparent);background:${GRD};color:${CREAM};font-size:1.6rem;line-height:1;cursor:pointer;touch-action:manipulation;transition:border-color .2s,color .2s}
@media (hover:hover){.dk-nav:hover{border-color:${ACC};color:${ACC}}}

.dk-card{--rc:${LIME};--dim:0;position:absolute;left:50%;top:50%;width:330px;transform-origin:50% 50%;cursor:pointer;will-change:transform;
  transition:transform .55s cubic-bezier(.2,1,.3,1),--dim .45s,opacity .35s}
.dk-card.front{cursor:grab}
.dk-deck.drag .dk-card{transition:none!important;cursor:grabbing}
.dk-deck.riffle .dk-card{transition:transform .16s ease-out,--dim .16s,opacity .12s}
.dk-card.side .dk-tilt{pointer-events:none}
.dk-tilt{position:relative;width:100%;transition:transform .25s ease-out;transform-style:preserve-3d;--mx:50%;--my:50%;--ga:0}
.dk-tilt.live{transition:transform .08s linear}
.dk-inner{position:relative;display:grid;width:100%;height:var(--cardh);transform-origin:50% 50%;transform:perspective(1400px) rotateY(0deg);transform-style:preserve-3d;transition:transform .66s cubic-bezier(.45,.05,.25,1)}
.dk-card.front .dk-inner{will-change:transform}
.dk-card.flipped .dk-inner,.dk-card.facedown .dk-inner{transform:perspective(1400px) rotateY(-180deg)}
.dk-card.peeling .dk-inner{transition:none}
.dk-card.peel .dk-inner{animation:dk-lift .66s cubic-bezier(.45,.05,.25,1)}
@keyframes dk-lift{0%,100%{scale:1}50%{scale:1.05}}

.dk-back{transform:rotateY(180deg)}
/* Faces swap at the midpoint of the turn; no backface-visibility (it can hide the whole card, and iOS shows the front mirrored). */
/* The hidden face only goes transparent and stops taking clicks: it stays in the accessibility tree and the
   rendered page, so readers, crawlers and browsing agents get both faces of every card. */
.dk-card .dk-back{opacity:0;pointer-events:none;transition:opacity 0s linear .33s}
.dk-card.flipped .dk-back,.dk-card.facedown .dk-back{opacity:1;pointer-events:auto}
.dk-card .dk-front{transition:opacity 0s linear .33s}
.dk-card.flipped .dk-front,.dk-card.facedown .dk-front{opacity:0;pointer-events:none}
.dk-group,.dk-list{margin:0;padding:0;list-style:none}

/* Back, in the order of the questions the front raises: where the figure comes from, who measured it,
   then what a bottle costs and where to get it. */
.dk-back{padding:12px 18px 14px;gap:0}
.dk-bh{display:flex;align-items:baseline;gap:8px;min-height:30px;padding-left:40px;font-size:.88rem;color:${SAGE};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-bh b{font-weight:700;color:${RCT};font-variant-numeric:tabular-nums}
.dk-sum{margin:8px 0 0;font-size:.9rem;line-height:1.4;color:${CREAM}}
.dk-sum b{font-weight:700;color:${RCT};font-variant-numeric:tabular-nums}
/* The figure's path: what the lab printed, then the Index figure, joined by a short rail. */
.dk-path{position:relative;margin:12px 0 0;display:flex;flex-direction:column;gap:10px;padding-left:16px}
.dk-path:not(:has(.dk-step + .dk-step))::before{display:none}
.dk-path::before{content:"";position:absolute;left:3px;top:8px;bottom:22px;width:1.5px;background:color-mix(in srgb,var(--ix-fg,#FFFAEA) 30%,transparent)}
.dk-step{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-items:baseline}
.dk-step dd{margin:0}
.dk-step::before{content:"";position:absolute;left:-16px;top:5px;width:8px;height:8px;border-radius:50%;background:${GRD};box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--ix-fg,#FFFAEA) 45%,transparent)}
.dk-step.on::before{background:var(--rc);box-shadow:none}
.dk-step .k{font-size:.82rem;line-height:1.3;color:${SAGE}}
.dk-step .v{font-weight:600;font-size:1.05rem;color:${CREAM};font-variant-numeric:tabular-nums;white-space:nowrap}
.dk-step.on .v{font-size:1.35rem;font-weight:700;color:${RCT}}
.dk-step .v small{font-size:.72rem;font-weight:500;color:${SAGE};margin-left:3px}
.dk-step .dk-note{grid-column:1/-1;margin:2px 0 0;font-size:.78rem;line-height:1.35;color:color-mix(in srgb,var(--ix-fg,#FFFAEA) 60%,transparent)}
.dk-facts{margin:12px 0 0;border-top:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 12%,transparent)}
.dk-facts > div{display:grid;grid-template-columns:62px minmax(0,1fr);gap:10px;padding:7px 0;border-bottom:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 12%,transparent);align-items:baseline}
.dk-facts dt{font-size:.8rem;color:${SAGE}}
.dk-facts dd{margin:0;font-size:.86rem;line-height:1.3;color:${CREAM};display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dk-facts dd .dk-link{font-size:.86rem}
/* Buying: its own panel at the foot of the card. */
.dk-buy{margin-top:auto;border-radius:14px;padding:12px 14px 12px;background:color-mix(in srgb,var(--rc) 9%,var(--ix-buy,rgba(14,28,21,.7)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rc) 25%,transparent)}
.dk-price{display:flex;align-items:baseline;gap:6px}
.dk-price b{font-weight:700;font-size:1.6rem;line-height:1;letter-spacing:-.02em;color:${CREAM};font-variant-numeric:tabular-nums}
.dk-price span{font-size:.82rem;color:${SAGE}}
.dk-price b.na{font-size:1rem;font-weight:600}
.dk-ship{margin:4px 0 0;font-size:.8rem;line-height:1.35;color:color-mix(in srgb,var(--ix-fg,#FFFAEA) 72%,transparent);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dk-acts{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px;margin-top:10px}
.dk-btn{min-height:40px;padding:0 16px;font-size:.88rem;white-space:nowrap}
.dk-copy{flex:none;min-height:40px;padding:0 4px;border:0;background:transparent;color:${SAGE};font:inherit;font-size:.84rem;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px;cursor:pointer}
@media (hover:hover){.dk-copy:hover{color:${CREAM}}}

/* Light: a glare that follows the pointer, a faint foil on oils with a public report. Mouse and trackpad only. */
.dk-glare,.dk-foil{position:absolute;inset:0;pointer-events:none;z-index:3;border-radius:22px}
.dk-glare{opacity:calc(var(--ga) * .5);transition:opacity .5s;mix-blend-mode:overlay;background:radial-gradient(circle at var(--mx) var(--my),rgba(255,255,255,.45),rgba(255,255,255,.08) 22%,transparent 45%)}
.dk-foil{opacity:calc(.03 + var(--ga) * .09);transition:opacity .5s;mix-blend-mode:color-dodge;
  background:linear-gradient(115deg,transparent 20%,color-mix(in srgb,var(--rc) 70%,#fff) 38%,#B3E58C 48%,#F2E6A6 58%,transparent 76%);background-size:260% 260%;background-position:calc(100% - var(--mx)) calc(100% - var(--my))}
.dk-card:not(.front) .dk-glare,.dk-card:not(.front) .dk-foil{opacity:0}
.dk-glint{position:absolute;inset:0;pointer-events:none;z-index:8;overflow:hidden;opacity:0;border-radius:22px}
.dk-glint::before{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:45%;transform:skewX(-18deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent)}
.dk-card.glint .dk-glint{animation:dk-glintfade .78s ease both}
.dk-card.glint .dk-glint::before{animation:dk-sweep .78s cubic-bezier(.5,0,.3,1) both}
@keyframes dk-glintfade{0%,15%{opacity:0}35%,65%{opacity:1}100%{opacity:0}}
@keyframes dk-sweep{from{transform:translateX(0) skewX(-18deg)}to{transform:translateX(400%) skewX(-18deg)}}
.dk-card.fadeflip .dk-tilt{animation:dk-fade .4s ease both}
@keyframes dk-fade{0%,100%{opacity:1}50%{opacity:0}}
/* While a card turns nothing inside it repaints: no tilt, glare or foil. */
.dk-card.turning .dk-tilt{transform:none!important;transition:transform .35s cubic-bezier(.45,.05,.25,1)!important}
.dk-card.turning .dk-glare,.dk-card.turning .dk-foil{opacity:0!important}

/* The corner: a folded flap in the harvest colour over a sliver of the other side. */
.dk-ear{--es:36px;position:absolute;right:0;bottom:0;z-index:6;width:var(--es);height:var(--es);padding:0;border:0;background:transparent;cursor:pointer;transform:translateZ(1px);
  transition:width .32s cubic-bezier(.2,1.3,.4,1),height .32s cubic-bezier(.2,1.3,.4,1);touch-action:none;border-bottom-right-radius:20px;overflow:hidden}
.dk-ear.back{right:auto;bottom:auto;left:0;top:0;border-radius:20px 0 0 0}
.dk-under,.dk-flap{position:absolute;inset:0}
.dk-under{clip-path:polygon(100% 0,100% 100%,0 100%);background:color-mix(in srgb,var(--rc) 18%,${GRD})}
.dk-under i{position:absolute;right:8px;bottom:6px;font-style:normal;white-space:nowrap;font-size:9px;color:${RCT};opacity:0;transition:opacity .2s}
.dk-flap{clip-path:polygon(0 0,100% 0,0 100%);background:var(--rc);filter:drop-shadow(2px 2px 0 rgba(0,0,0,.35))}
.dk-ico{position:absolute;left:10%;top:10%;width:44%;height:44%;color:${GROUND}}
.dk-ico svg{width:100%;height:100%;display:block}
.dk-ear.back .dk-under{clip-path:polygon(0 0,100% 0,0 100%)}
.dk-ear.back .dk-under i{right:auto;bottom:auto;left:8px;top:6px}
.dk-ear.back .dk-flap{clip-path:polygon(100% 0,100% 100%,0 100%);background:var(--rc);filter:drop-shadow(-2px -2px 0 rgba(0,0,0,.3))}
.dk-ear.back .dk-ico{left:auto;top:auto;right:10%;bottom:10%}
.dk-ear:focus-visible{outline:2px solid var(--rc);outline-offset:-2px}
@media (hover:hover){.dk-card.front .dk-ear:hover{--es:64px;animation:none}}
.dk-card.front .dk-ear:focus-visible,.dk-card.peeling .dk-ear{--es:64px;animation:none}
.dk-card.front .dk-ear:is(:hover,:focus-visible) .dk-under i{opacity:1}
.dk:not(.turned) .dk-card.front:not(.flipped) .dk-ear:not(.back){animation:dk-breathe 4.2s ease-in-out 1.6s infinite}
@keyframes dk-breathe{0%,72%,100%{width:var(--es);height:var(--es)}82%{width:calc(var(--es) + 14px);height:calc(var(--es) + 14px)}90%{width:calc(var(--es) - 2px);height:calc(var(--es) - 2px)}}

/* Deal-in: face down while stacked; the back shows a cover until it turns face up. */
.dk-deck.dealing .dk-card.facedown .dk-back > *{opacity:0}
.dk-deck.dealing .dk-card .dk-back{background:${PNL}},${GRD})}

.dk-index{margin-top:18px;display:flex;flex-direction:column;gap:12px}
.dk-where{margin:0;font-size:.95rem;color:${SAGE}}
.dk-where b{font-weight:500}
.dk-segs{display:flex;gap:3px;height:14px;align-items:flex-end}
.dk-seg{flex:1 1 0;min-width:0;height:6px;padding:0;border:0;border-radius:2px;background:color-mix(in srgb,var(--rc) 45%,transparent);cursor:pointer;transition:height .2s,background .2s}
.dk-seg.soon{background:color-mix(in srgb,var(--rc) 20%,transparent)}
.dk-seg[aria-current]{height:14px;background:var(--rc)}
@media (hover:hover){.dk-seg:hover{height:11px}}
.dk-keys{margin:0;font-size:.85rem;color:color-mix(in srgb,var(--ix-fg,#FFFAEA) 50%,transparent);display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dk-keys kbd{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 6px;border-radius:6px;border:1px solid color-mix(in srgb,var(--ix-fg,#FFFAEA) 22%,transparent);font-family:${SG};font-size:.8rem;color:${SAGE}}
.dk-keys kbd + span{margin-right:10px}

@media (max-width:760px){
  .dk{--cardh:480px}
  .dk-stage{grid-template-columns:1fr 1fr;gap:12px;margin:0 -16px}
  .dk-deck{grid-column:1/-1;grid-row:1}
  .dk-prev{grid-column:1;grid-row:2;justify-self:end}
  .dk-next{grid-column:2;grid-row:2;justify-self:start}
  .dk-card{width:80%;max-width:330px}
  .dk-keys{display:none}
  .dk-ear{--es:44px}
  .dk-figs{grid-template-columns:minmax(0,1fr) minmax(0,1fr) 38px}
  .dk-pair + .dk-pair{padding-left:10px}
  .dk-tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px 4px}
  .dk-tabs::-webkit-scrollbar{display:none}
  .dk-tab{flex:none}
}
/* Phones: nothing blends, drifts or breathes, so the deck stays light while it moves. */
@media (pointer:coarse){
  .dk-foil,.dk-glare{display:none}
  .dk-ear{animation:none!important}
  .dk-flap,.dk-ear.back .dk-flap{filter:none!important}
}
@media (prefers-reduced-motion:reduce){
  .dk-card,.dk-tilt{transition:opacity .25s!important}
  .dk-inner,.dk-ear{transition:none!important}
  .dk-card .dk-front,.dk-card .dk-back{transition:none}
  .dk-stage{transition:none}
  .dk:not(.turned) .dk-card.front:not(.flipped) .dk-ear:not(.back){animation:none}
}
`;

const TURN_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12a8 8 0 0 1 13.7-5.6L20 9" /><path d="M20 4v5h-5" /><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15" /><path d="M4 20v-5h5" />
  </svg>
);

const total = (q: BoardOil) => `${til(q.total!.est)}${n(q.total!.v)}`;
const comp = (q: BoardOil, v: number | null) => (v === null ? null : `${til(q.compounds?.est)}${n(v)}`);
// How the total was arrived at, in a few words: measured on the standard, or estimated from another method.

export const hSlug = (h: string) => h.replace("/", "-");
/** The anchor of an oil's card on the page, and its own address in the Index. */
export const cardId = (q: BoardOil) => `${q.slug}-${hSlug(q.harvest ?? "")}`;
export const oilHref = (q: BoardOil, base: string) => `${base}/${hSlug(q.harvest ?? "")}/${q.slug}`;

/** The front of an oil's card: photo with rank and harvest, name and origin, then the three figures as one
 *  definition list (label, value with unit, method), so the pairs read as pairs to any parser.
 *  `nameButton` turns the name into a button stretched over the card (Gallery tiles). */
export function CardFront({ q, harvest, cut, nameButton, children, ui = uiEn, lang = "en" }: {
  q: BoardOil; harvest: string; cut: Record<string, string>;
  nameButton?: { onClick: () => void; expanded: boolean; controls: string }; children?: React.ReactNode;
  /** The page language's board strings, and the language for numbers. */
  ui?: BoardUi; lang?: string;
}) {
  const C = ui.card;
  const nl = (v: number) => fmtInt(v, lang);
  const src = cut[q.id] ?? cut[q.slug];
  const comp2 = (v: number | null) => (v === null ? null : `${til(q.compounds?.est)}${nl(v)}`);
  const oc = comp2(q.oleocanthal), oa = comp2(q.oleacein);
  // Where the oil comes from (variety and growing region), never the seller's country: OlvLimits is a Dutch brand bottling Puglian Coratina.
  const from = q.sub.replace(" · ", ui.fromJoin);
  const fig = (shown: string | null, v: number | null) => (shown ? <b><data value={String(v)}>{shown}</data><small>mg/kg</small></b> : <b className="na">{C.notPublished}</b>);
  const name = <><b>{q.brand}</b> <span>{q.oil}</span></>;
  return (
    <div className="dk-face dk-front">
      <div className="dk-photo">
        <p className="dk-rank">{q.score
          ? <ScoreBadge q={q} harvest={harvest} ui={ui} lang={lang} />
          : <><span className="ns">{C.noScore}</span><span className="dk-sr">{fill(C.noScoreSr, { h: harvest })}</span></>}</p>
        {src ? <img src={src} alt={fill(C.bottle, { name: `${q.brand} ${q.oil}` })} loading="lazy" draggable={false} /> : <span className="none" role="img" aria-label={fill(C.noPhoto, { name: `${q.brand} ${q.oil}` })} />}
      </div>
      <div className="dk-body">
        <div>
          <h3 className="dk-name" id={`${cardId(q)}-n`}>{nameButton
            ? <button type="button" className="dk-namebtn" onClick={nameButton.onClick} aria-expanded={nameButton.expanded} aria-controls={nameButton.controls}>{name}</button>
            : name}</h3>
          {from && <p className="dk-from">{from}</p>}
        </div>
        <dl className="dk-figs">
          <div className="dk-total"><dt className="dk-lab">{C.onM2}</dt><dd><b><data value={String(q.total!.v)}>{`${til(q.total!.est)}${nl(q.total!.v)}`}</data><small>mg/kg</small></b></dd></div>
          {q.total!.est
            ? <div className="dk-print"><dt className="dk-lab">{fill(C.printedBy, { m: q.pTotalMethod })}</dt><dd><b>{q.pTotal !== null ? <data value={String(q.pTotal)}>{nl(q.pTotal)}</data> : "–"}<small>mg/kg</small></b></dd></div>
            : <div className="dk-print"><dt className="dk-lab">{C.measuredM2}</dt></div>}
          <div className="dk-pair"><dt className="dk-lab">{C.oleocanthal}</dt><dd>{fig(oc, q.oleocanthal)}</dd></div>
          <div className="dk-pair"><dt className="dk-lab">{C.oleacein}</dt><dd>{fig(oa, q.oleacein)}</dd></div>
        </dl>
      </div>
      {q.reportStatus !== "viewable" && <span className="dk-stamp">{q.reportStatus === "pending" ? C.reportPending : C.reportNone}</span>}
      {children}
    </div>
  );
}

const pt = (v: number, lang = "en") => (Number.isInteger(v) ? String(v) : fmtDecStr(v.toFixed(1), lang));
/** The score on its own; hover, focus or tap shows what it adds up. */
function ScoreBadge({ q, harvest, ui = uiEn, lang = "en" }: { q: BoardOil; harvest: string; ui?: BoardUi; lang?: string }) {
  const s = q.score!, C = ui.card;
  const tip = `${cardId(q)}-score`;
  const rows: [string, number, number][] = [[C.tipPair, s.parts.pair, SCORE_WEIGHTS.pair], [C.tipTotal, s.parts.total, SCORE_WEIGHTS.total], [C.tipReport, s.parts.proof, SCORE_WEIGHTS.proof]];
  return (
    <span className="dk-score" tabIndex={0} aria-describedby={tip}>
      <b><data value={String(s.display)}>{s.display}</data></b>
      <span className="dk-sr">{fill(C.scoreSr, { rank: q.rank ?? "", of: q.of, h: harvest })}</span>
      <span className="dk-tip" role="tooltip" id={tip}>
        <span className="h">{fill(C.scoreTip, { s: s.display })}</span>
        {rows.map(([k, v, of]) => <span key={k} className="r"><span>{k}</span><span>{pt(v, lang)}/{of}</span></span>)}
      </span>
    </span>
  );
}

/** One sentence that states the card on its own: what an assistant would quote. Shown on the back and copied by Copy citation. */
export const summary = (q: BoardOil) =>
  `${q.brand} ${q.oil} holds ${q.total!.est ? "about " : ""}${n(q.total!.v)} mg/kg of total polyphenols on IOC Method 2${q.total!.est ? `, estimated from ${q.pTotalMethod}` : ""}. ${q.score ? `Its Polyphenol Index score is ${q.score.display} of 100, rank ${q.rank} of ${q.of} in the ${q.harvest} harvest.` : `It has no Polyphenol Index score because no lab report is public.`}`;

type Card = { q: BoardOil; rank: number | null; group: number; scale: number };

export default function IndexDeck({ oils, cut, basePath = "/polyphenol-index", origin = "https://attimo-oil.com" }: { oils: BoardOil[]; cut: Record<string, string>; basePath?: string; origin?: string }) {
  // Groups: one per harvest with a ranked oil, newest first.
  const keys = [...new Set(oils.filter((o) => o.harvest && o.total).map((o) => o.harvest!))].sort().reverse();
  const groups = keys.map((h, g) => {
    const list = oils.filter((o) => o.harvest === h && o.total).sort(boardOrder);
    const scale = Math.ceil((Math.max(...list.map((o) => o.total!.v)) * 1.08) / 100) * 100;
    return { key: h, colour: GROUP_COLOURS[g % GROUP_COLOURS.length], list, scale };
  });
  const deck: Card[] = groups.flatMap((G, g) => G.list.map((q) => ({ q, rank: q.rank, group: g, scale: G.scale })));

  // Structured data: one ranked list per harvest, each oil a Product whose figures are PropertyValues with unit and method.
  const jsonLd = groups.map((G) => ({
    "@context": "https://schema.org", "@type": "ItemList", name: `Olive oils ranked by Polyphenol Index score, ${G.key} harvest`,
    itemListOrder: "https://schema.org/ItemListOrderDescending", numberOfItems: G.list.filter((q) => q.rank).length,
    itemListElement: G.list.filter((q) => q.rank).map((q) => ({
      "@type": "ListItem", position: q.rank, url: `${origin}${oilHref(q, basePath)}`,
      item: {
        "@type": "Product", name: `${q.brand} ${q.oil}`, brand: { "@type": "Brand", name: q.brand }, category: "Extra virgin olive oil",
        ...(cut[q.id] ?? cut[q.slug] ? { image: `${origin}${cut[q.id] ?? cut[q.slug]}` } : {}),
        countryOfOrigin: q.country, description: summary(q),
        additionalProperty: [
          { "@type": "PropertyValue", name: "Total polyphenols, on IOC Method 2", value: q.total!.v, unitText: "mg/kg", ...(q.total!.est ? { minValue: q.total!.low, maxValue: q.total!.high, measurementTechnique: `Estimated from ${q.pTotalMethod}` } : { measurementTechnique: q.pTotalMethod }) },
          ...(q.oleocanthal !== null ? [{ "@type": "PropertyValue", name: "Oleocanthal", value: q.oleocanthal, unitText: "mg/kg" }] : []),
          ...(q.oleacein !== null ? [{ "@type": "PropertyValue", name: "Oleacein", value: q.oleacein, unitText: "mg/kg" }] : []),
        ],
      },
    })),
  }));

  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = root.current;
    if (!sec) return;
    const $ = <T extends Element = HTMLElement>(s: string) => sec.querySelector(s) as unknown as T;
    const deckEl = $<HTMLDivElement>(".dk-deck"), stage = $<HTMLDivElement>(".dk-stage");
    const where = $<HTMLParagraphElement>(".dk-where");
    const tabs = [...sec.querySelectorAll<HTMLButtonElement>(".dk-tab")];
    const segs = [...sec.querySelectorAll<HTMLButtonElement>(".dk-seg")];
    const els = [...deckEl.querySelectorAll<HTMLElement & Record<string, any>>(".dk-card")];
    const N = els.length;
    if (!N) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const S: { pos: number; p: number; busy: boolean; pre: boolean } = { pos: 0, p: 0, busy: false, pre: false };
    const cleanups: (() => void)[] = [];
    const on = (t: EventTarget, ev: string, fn: any, opt?: any) => { t.addEventListener(ev, fn, opt); cleanups.push(() => t.removeEventListener(ev, fn, opt)); };

    // Layout: front card in the middle, two each side, smaller, turned toward it and dimmed. p may be fractional.
    const offsetOf = (k: number, p: number) => { let d = (((k - p) % N) + N) % N; if (d > N / 2) d -= N; return d; };
    const geo = () => { const w = deckEl.clientWidth, cw = els[0].offsetWidth || 330, phone = w < 560; return { a: phone ? cw * 0.9 : cw * 0.74, b: phone ? cw * 0.5 : cw * 0.44 }; };
    function place(p: number) {
      S.p = p;
      const g = geo(), front = (((Math.round(p)) % N) + N) % N;
      els.forEach((el, k) => {
        const o = N < 2 ? 0 : offsetOf(k, p), ao = Math.abs(o), s = o < 0 ? -1 : 1, one = Math.min(ao, 1), more = Math.max(ao - 1, 0);
        const x = s * (one * g.a + more * g.b), sc = 1 - 0.17 * one - 0.12 * more, ry = -s * (one * 32 + more * 10), dim = 0.5 * one + 0.18 * more;
        const vis = ao < 2.6;
        el._t = `translate(-50%,-50%) translateX(${x.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        el._d = dim.toFixed(3);
        el._o = vis ? (ao > 2 ? String(Math.max(0, 1 - (ao - 2) / 0.6)) : "1") : "0";
        if (!vis && el._wasVis === false && !S.pre) return;
        el._wasVis = vis;
        if (!S.pre) { el.style.transform = el._t; if (el._lo !== el._o) { el.style.opacity = el._o; el._lo = el._o; } el.style.setProperty("--dim", el._d); }
        const z = String(100 - Math.round(ao * 10)); if (el._z !== z) { el.style.zIndex = z; el._z = z; }
        const isFront = k === front, state = isFront ? "f" : vis ? "s" : "h";
        if (el._st !== state) {
          el._st = state;
          el.classList.toggle("front", isFront); el.classList.toggle("side", !isFront && vis);
          el.style.pointerEvents = vis ? "" : "none";
        }
        if (!isFront && el.classList.contains("flipped")) el.classList.remove("flipped");
        focusFaces(el, isFront);
      });
    }
    // Keyboard focus reaches only the face you can see on the front card; everything stays readable.
    function focusFaces(el: any, isFront: boolean) {
      const key = isFront ? (el.classList.contains("flipped") ? "b" : "f") : "n";
      if (el._tk === key) return; el._tk = key;
      el.querySelectorAll(".dk-front a, .dk-front button").forEach((x: HTMLElement) => { x.tabIndex = key === "f" ? 0 : -1; });
      el.querySelectorAll(".dk-back a, .dk-back button").forEach((x: HTMLElement) => { x.tabIndex = key === "b" ? 0 : -1; });
    }
    // Readout, tabs and segments follow the front card.
    function readout() {
      const c = deck[S.pos], G = groups[c.group];
      stage.style.setProperty("--glow", G.colour);
      where.innerHTML = `<b style="color:${G.colour}">${G.key} harvest</b>, ${c.rank ? `${c.rank} / ${c.q.of}` : "no score"}`;
      tabs.forEach((t, g) => { if (g === c.group) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current"); });
      segs.forEach((b, k) => { if (k === S.pos) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      const t = tabs[c.group], bar = t?.parentElement;
      if (t && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: t.offsetLeft - bar.clientWidth / 2 + t.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
    }
    const layout = () => { place(S.pos); readout(); };

    const step = (d: number) => { if (S.busy || N < 2) return; S.pos = (((S.pos + d) % N) + N) % N; layout(); };
    // Riffle: the row slides fast through every card on the way, the shorter way round.
    function goTo(k: number) {
      if (S.busy) return;
      const f = (k - S.pos + N) % N; if (!f) return;
      const fwd = f <= N - f, steps = fwd ? f : N - f;
      if (reduce || steps === 1) { S.pos = k; layout(); return; }
      S.busy = true; deckEl.classList.add("riffle");
      const t = Math.max(40, Math.min(110, 900 / steps)); let i = 0;
      const iv = setInterval(() => {
        S.pos = (S.pos + (fwd ? 1 : -1) + N) % N; layout(); i++;
        if (i >= steps) { clearInterval(iv); setTimeout(() => { deckEl.classList.remove("riffle"); S.busy = false; }, 220); }
      }, t);
    }

    // Turning a card over.
    try { if (sessionStorage.getItem("ixTurned")) sec.classList.add("turned"); } catch { /* storage blocked */ }
    const turned = () => { sec.classList.add("turned"); try { sessionStorage.setItem("ixTurned", "1"); } catch { /* storage blocked */ } };
    function setFlip(el: any, to: boolean) {
      el.classList.add("turning"); clearTimeout(el._tt); el._tt = setTimeout(() => el.classList.remove("turning"), 760);
      el.classList.toggle("flipped", to);
      focusFaces(el, true);
      if (to) turned();
    }
    function turn() {
      const el = els[S.pos], to = !el.classList.contains("flipped");
      el.classList.remove("peel", "glint", "fadeflip");
      requestAnimationFrame(() => {
        if (reduce) { el.classList.add("fadeflip"); setTimeout(() => el.classList.remove("fadeflip"), 420); }
        else { el.classList.add("peel", "glint"); setTimeout(() => el.classList.remove("peel", "glint"), 760); }
        setFlip(el, to);
      });
    }

    // Peel the corner with the mouse: the card follows the pointer; past half it turns, else it springs back.
    let peel: any = null, swallowClick = false, lastAct = 0;
    on(deckEl, "pointerdown", (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const ear = (e.target as Element).closest(".dk-card.front .dk-ear"); if (!ear || e.button > 0 || S.busy) return;
      const el = ear.closest(".dk-card") as HTMLElement;
      peel = { el, inner: el.querySelector(".dk-inner"), back: ear.classList.contains("back"), x: e.clientX, w: el.offsetWidth, p: 0, moved: false };
      try { (ear as HTMLElement).setPointerCapture(e.pointerId); } catch { /* ignore */ }
    });
    function peelMove(e: PointerEvent) {
      const dx = e.clientX - peel.x;
      if (!peel.moved && Math.abs(dx) < 6) return;
      if (!peel.moved) { peel.moved = true; peel.el.classList.add("peeling"); }
      const p = Math.max(0, Math.min(1, (peel.back ? dx : -dx) / peel.w)); peel.p = p;
      const q = peel.back ? 1 - p : p;
      peel.inner.style.transform = `perspective(1400px) rotateY(${(-q * 180).toFixed(1)}deg)`;
      peel.inner.style.scale = (1 + Math.sin(q * Math.PI) * 0.05).toFixed(3);
      // Swap faces by hand while peeling: the delayed opacity swap only runs on a class change.
      const front = peel.el.querySelector(".dk-front"), back = peel.el.querySelector(".dk-back");
      front.style.opacity = q > 0.5 ? "0" : "1"; back.style.opacity = q > 0.5 ? "1" : "0";
    }
    function peelEnd() {
      if (!peel) return; const d = peel; peel = null;
      if (!d.moved) return;
      swallowClick = true; setTimeout(() => { swallowClick = false; }, 50);
      d.el.classList.remove("peeling");
      d.el.querySelector(".dk-front").style.opacity = ""; d.el.querySelector(".dk-back").style.opacity = "";
      if (d.p > 0.5) setFlip(d.el, !d.back);
      d.inner.style.transform = ""; d.inner.style.scale = "";
    }
    on(deckEl, "pointerup", peelEnd);

    // Drag or swipe moves the whole row; on release it keeps its speed, slows with friction and snaps.
    let drag: any = null, glide = 0, raf = 0, pending: number | null = null;
    const stopGlide = () => { if (glide) { cancelAnimationFrame(glide); glide = 0; } };
    on(deckEl, "pointerdown", (e: PointerEvent) => {
      if (S.busy || e.button > 0 || peel) return;
      const t = e.target as Element;
      if (e.pointerType === "mouse" && t.closest(".dk-card.front") && t.closest("a,button")) return;
      if (e.pointerType === "mouse" && t.closest(".dk-get")) return;
      let from = S.pos; const caught = !!glide;
      if (caught) { stopGlide(); from = S.p; deckEl.classList.add("drag"); }
      drag = { ctl: t.closest("a,button"), x: e.clientX, y: e.clientY, sy: scrollY, t0: performance.now(), touch: e.pointerType !== "mouse", from, moved: caught, card: t.closest(".dk-card"), id: e.pointerId, trail: [{ x: e.clientX, t: performance.now() }] };
    });
    on(deckEl, "pointermove", (e: PointerEvent) => {
      if (peel) { peelMove(e); return; }
      if (!drag) { tilt(e); return; }
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y, slop = drag.touch ? 10 : 6;
      if (!drag.moved && Math.abs(dx) < slop && Math.abs(dy) < slop) return;
      if (!drag.moved && drag.touch && Math.abs(dy) > Math.abs(dx) * 1.2) { drag = null; return; }
      if (!drag.moved) { drag.moved = true; deckEl.classList.add("drag"); flat(); try { deckEl.setPointerCapture(drag.id); } catch { /* ignore */ } }
      const now = performance.now(); drag.trail.push({ x: e.clientX, t: now });
      while (drag.trail.length > 2 && now - drag.trail[0].t > 100) drag.trail.shift();
      pending = drag.from - dx / (geo().a * (drag.touch ? 0.6 : 1)); S.p = pending;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (pending != null) { place(pending); pending = null; } });
    });
    const settleAt = (p: number) => { deckEl.classList.remove("drag"); S.pos = ((Math.round(p) % N) + N) % N; layout(); };
    on(deckEl, "pointerup", () => {
      if (!drag) return; const d = drag; drag = null;
      if (raf) { cancelAnimationFrame(raf); raf = 0; if (pending != null) { place(pending); pending = null; } }
      if (!d.moved) {
        deckEl.classList.remove("drag");
        if (!d.card || d.ctl) return;
        // A touch that scrolled the page or lingered is a scroll, never a tap.
        if (d.touch && (Math.abs(scrollY - d.sy) > 2 || performance.now() - d.t0 > 450)) return;
        lastAct = performance.now();
        if (d.card.classList.contains("front")) { turn(); return; }
        goTo(els.indexOf(d.card)); return;
      }
      lastAct = performance.now();
      const t0 = d.trail[0], t1 = d.trail[d.trail.length - 1], g = geo();
      let v = t1.t - t0.t > 0 ? -(t1.x - t0.x) / (t1.t - t0.t) / (g.a * (d.touch ? 0.6 : 1)) : 0;
      if (reduce || Math.abs(v) < 0.0008) { settleAt(S.p); return; }
      const vmax = d.touch ? 0.035 : 0.012; v = Math.max(-vmax, Math.min(vmax, v));
      const cap = d.touch ? N : 6, fr = d.touch ? 0.965 : 0.94, start = S.p; let last = performance.now();
      const run = (now: number) => {
        const dt = Math.min(40, now - last); last = now;
        S.p += v * dt; v *= Math.pow(fr, dt / 16);
        if (Math.abs(S.p - start) > cap) { S.p = start + Math.sign(S.p - start) * cap; v = 0; }
        place(S.p);
        if (Math.abs(v) > 0.0006) glide = requestAnimationFrame(run); else { glide = 0; settleAt(S.p); }
      };
      run(last);
    });
    on(deckEl, "pointercancel", () => {
      if (peel) { peel.el.classList.remove("peeling"); peel.inner.style.transform = ""; peel.inner.style.scale = ""; peel.el.querySelector(".dk-front").style.opacity = ""; peel.el.querySelector(".dk-back").style.opacity = ""; peel = null; }
      if (drag) { drag = null; settleAt(S.p); }
    });

    // Tilt and light on the front card, mouse and trackpad only.
    function tilt(e: PointerEvent) {
      if (!fine || reduce) return;
      const el = (e.target as Element).closest?.(".dk-card.front") as HTMLElement | null;
      if (!el || el.classList.contains("flipped") || el.classList.contains("turning")) { flat(); return; }
      const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const t = el.querySelector(".dk-tilt") as HTMLElement;
      t.classList.add("live");
      t.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 20).toFixed(2)}deg) rotateY(${((px - 0.5) * 20).toFixed(2)}deg)`;
      t.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`); t.style.setProperty("--my", `${(py * 100).toFixed(1)}%`); t.style.setProperty("--ga", "1");
    }
    function flat() { deckEl.querySelectorAll<HTMLElement>(".dk-tilt.live").forEach((t) => { t.classList.remove("live"); t.style.transform = ""; t.style.setProperty("--ga", "0"); }); }
    on(deckEl, "pointerleave", flat);

    // Arrows, tabs, segments.
    on($(".dk-next"), "click", (e: Event) => { e.preventDefault(); lastAct = performance.now(); step(1); });
    on($(".dk-prev"), "click", (e: Event) => { e.preventDefault(); lastAct = performance.now(); step(-1); });
    tabs.forEach((t, g) => on(t, "click", () => goTo(deck.findIndex((c) => c.group === g))));
    segs.forEach((b, k) => on(b, "click", () => goTo(k)));
    // Phones fire a late click after a tap: swallow link and deck-button clicks for 500ms after any tap, arrow or swipe.
    on(stage, "click", (e: Event) => {
      const t = (e.target as Element).closest("a,button");
      if (performance.now() - lastAct < 500 && t && (t.tagName === "A" || deckEl.contains(t))) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    on(deckEl, "click", (e: Event) => {
      const t = e.target as Element;
      if (t.closest(".dk-ear")) { if (!swallowClick) turn(); return; }
      const b = t.closest(".dk-copy") as HTMLButtonElement | null; if (!b) return;
      const done = () => { b.textContent = "Copied"; setTimeout(() => { b.textContent = "Copy citation"; }, 1600); };
      try { navigator.clipboard.writeText(b.dataset.copy ?? "").then(done, () => {}); } catch { /* no clipboard */ }
    });

    // Wheel or trackpad: vertical over the front card, horizontal anywhere on the stage.
    let acc = 0, lock = 0;
    on(stage, "wheel", (e: WheelEvent) => {
      const t = e.target as Element;
      const onCard = !!t.closest(".dk-card.front") && !t.closest(".dk-get");
      const h = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!onCard && !h) return;
      e.preventDefault();
      if (performance.now() < lock) return;
      acc += h ? e.deltaX : e.deltaY;
      if (Math.abs(acc) > 40) { step(acc > 0 ? 1 : -1); acc = 0; lock = performance.now() + 420; }
    }, { passive: false });

    on(stage, "keydown", (e: KeyboardEvent) => {
      const t = e.target as Element;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); step(-1); }
      else if ((e.key === " " || e.key === "Enter") && !t.closest("a,button")) { e.preventDefault(); turn(); }
      else if (e.key === "Home") { e.preventDefault(); goTo(0); }
      else if (e.key === "End") { e.preventDefault(); goTo(N - 1); }
    });

    // Deal-in: the first time the deck is 35% in view, the cards are dealt from one face-down stack. Desktop only, once.
    function stack() {
      S.pre = true; deckEl.classList.add("dealing");
      deckEl.querySelectorAll<HTMLElement>(".dk-card.front,.dk-card.side").forEach((el, i) => {
        el.classList.add("facedown"); el.style.transition = "none";
        el.style.transform = `translate(-50%,-50%) translateY(46px) rotate(${((i % 2 ? 1 : -1) * (1.5 + i * 0.8)).toFixed(1)}deg) scale(.84)`;
        el.style.setProperty("--dim", ".12"); el.style.opacity = "1";
      });
    }
    function dealOut() {
      S.busy = true; S.pre = false; void deckEl.offsetWidth;
      const cards = [...deckEl.querySelectorAll<any>(".dk-card.front,.dk-card.side")]
        .map((el) => ({ el, ao: Math.abs(offsetOf(els.indexOf(el), S.pos)) })).sort((a, b) => b.ao - a.ao);
      cards.forEach((c, i) => setTimeout(() => {
        c.el.style.transition = ""; c.el.style.transform = c.el._t; c.el.style.opacity = c.el._o; c.el.style.setProperty("--dim", c.el._d);
        if (c.ao > 0) setTimeout(() => c.el.classList.remove("facedown"), 260);
      }, 140 + i * 110));
      setTimeout(() => {
        deckEl.querySelector(".dk-card.front")?.classList.remove("facedown");
        setTimeout(() => { deckEl.classList.remove("dealing"); deckEl.querySelectorAll(".facedown").forEach((el) => el.classList.remove("facedown")); S.busy = false; }, 700);
      }, 140 + cards.length * 110 + 380);
    }

    layout();
    on(window, "resize", layout);
    let io: IntersectionObserver | null = null;
    if (!reduce && fine && "IntersectionObserver" in window) {
      stack();
      io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io!.disconnect(); dealOut(); } }, { threshold: 0.35 });
      io.observe(stage);
    }
    document.fonts?.ready.then(layout);
    return () => { cleanups.forEach((f) => f()); io?.disconnect(); stopGlide(); };
  }, []);

  const Back = ({ q, rank, group }: Card) => {
    const G = groups[group], t = q.total!;
    const ships = q.regions.length ? `Ships to ${q.regions.map((r) => REGIONS[r] ?? r).join(", ")}` : q.availability ?? "Shipping not stated";
    const listed = q.price && q.priceEur500 !== null && !q.price.includes("500") ? q.price : null;
    const cite = summary(q);
    const report = q.reportStatus === "viewable"
      ? <a className="dk-link" href={q.reportHref} target="_blank" rel="noopener">Open the PDF</a>
      : q.reportStatus === "pending" ? "Not yet published" : "Not published";
    return (
      <div className="dk-face dk-back">
        <p className="dk-bh"><b>{q.score?.display ?? "–"}</b>{q.brand} {q.oil}</p>

        <p className="dk-sum">{q.brand} {q.oil} holds <b>{total(q)} mg/kg</b> of total polyphenols on IOC Method 2. {q.score ? <>Index score <b>{q.score.display}</b>: oleocanthal and oleacein {q.score.parts.pair} of {SCORE_WEIGHTS.pair}, total {q.score.parts.total} of {SCORE_WEIGHTS.total}, report {q.score.parts.proof} of {SCORE_WEIGHTS.proof}. Rank {rank} of {q.of} in the {G.key} harvest.</> : <>No score: no public lab report.</>}</p>
        <dl className="dk-path">
          {t.est ? (
            <>
              <div className="dk-step">
                <dt className="k">The lab printed, by {q.pTotalMethod}</dt><dd className="v">{q.pTotal !== null ? <data value={String(q.pTotal)}>{n(q.pTotal)}</data> : "–"}<small>mg/kg</small></dd>
              </div>
              <div className="dk-step on">
                <dt className="k">On IOC Method 2, the Index standard</dt><dd className="v"><data value={String(t.v)}>{total(q)}</data><small>mg/kg</small></dd>
                <dd className="dk-note">Likely between {n(t.low)} and {n(t.high)}</dd>
              </div>
            </>
          ) : (
            <div className="dk-step on">
              <dt className="k">The lab printed, by IOC Method 2</dt><dd className="v"><data value={String(t.v)}>{total(q)}</data><small>mg/kg</small></dd>
              <dd className="dk-note">Measured on the Index standard, so it counts as printed</dd>
            </div>
          )}
        </dl>

        <dl className="dk-facts">
          <div><dt>Lab</dt><dd>{q.lab ?? "Not named"}</dd></div>
          <div><dt>Report</dt><dd>{report}</dd></div>
          <div><dt>Profile</dt><dd><a className="dk-link" href={oilHref(q, basePath)}>Every figure for this oil</a></dd></div>
        </dl>

        <div className="dk-buy">
          <p className="dk-price">{q.priceEur500 !== null ? <><b>{eur(q.priceEur500)}</b><span>for 500 ml{listed ? `, sold as ${listed}` : ""}</span></> : <b className="na">{q.price ?? "Price not listed"}</b>}</p>
          <p className="dk-ship">{ships}</p>
          <div className="dk-acts">
            <a className="dk-btn" href={q.sourceUrl} target="_blank" rel="noopener">{q.brand}'s page</a>
            <button type="button" className="dk-copy" data-copy={cite}>Copy citation</button>
          </div>
        </div>
        <button type="button" className="dk-ear back" aria-label={`Turn back: front of ${q.brand} ${q.oil}`}><span className="dk-under" aria-hidden="true"><i>Bottle</i></span><span className="dk-flap" aria-hidden="true"><span className="dk-ico">{TURN_ICON}</span></span></button>
      </div>
    );
  };

  return (
    <div ref={root} className="dk">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {jsonLd.map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j).replace(/</g, "\\u003c") }} />)}
      <div className="dk-tabs" aria-label="Jump to a harvest">
        {groups.map((G) => (
          <button key={G.key} type="button" className="dk-tab" style={{ ["--rc" as string]: G.colour }}>
            <span>{G.key} harvest</span><span className="ct">{G.list.length}</span>
          </button>
        ))}
      </div>
      <div className="dk-stage" tabIndex={0} role="region" aria-roledescription="deck" aria-label="Oil cards. Arrow keys flip through, Space turns a card over.">
        <button type="button" className="dk-nav dk-prev" aria-label="Previous oil"><span aria-hidden="true">‹</span></button>
        <div className="dk-deck">
          {groups.map((G, g) => (
            <section key={G.key} className="dk-group" aria-labelledby={`dk-h-${hSlug(G.key)}`}>
              <h2 id={`dk-h-${hSlug(G.key)}`} className="dk-sr">Olive oils ranked by Polyphenol Index score, {G.key} harvest</h2>
              <ol className="dk-list">
                {deck.filter((c) => c.group === g).map((c) => (
                  <li key={c.q.id} id={cardId(c.q)} className={`dk-card${c.q.reportStatus === "viewable" ? "" : " soon"}`} style={{ ["--rc" as string]: G.colour, ["--field" as string]: bottleField(c.q.id, c.q.slug) }}>
                    <article className="dk-tilt" aria-labelledby={`${cardId(c.q)}-n`}>
                      <div className="dk-inner"><CardFront q={c.q} harvest={G.key} cut={cut}>
                          <span className="dk-glare" aria-hidden="true" />
                          <button type="button" className="dk-ear" aria-label={`Turn over: lab details for ${c.q.brand} ${c.q.oil}`}><span className="dk-under" aria-hidden="true"><i>Lab details</i></span><span className="dk-flap" aria-hidden="true"><span className="dk-ico">{TURN_ICON}</span></span></button>
                        </CardFront>{Back(c)}</div>
                      <span className="dk-glint" aria-hidden="true" />
                    </article>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
        <button type="button" className="dk-nav dk-next" aria-label="Next oil"><span aria-hidden="true">›</span></button>
      </div>
      <div className="dk-index">
        <p className="dk-where" aria-live="polite" />
        <div className="dk-segs" aria-label="Every card in the deck">
          {deck.map((c) => (
            <button key={c.q.id} type="button" className={`dk-seg${c.q.reportStatus === "viewable" ? "" : " soon"}`} style={{ ["--rc" as string]: groups[c.group].colour }} aria-label={`${c.rank ? `${c.rank}. ` : ""}${c.q.brand} ${c.q.oil}, ${groups[c.group].key}`} />
          ))}
        </div>
        <p className="dk-keys" aria-hidden="true"><kbd>←</kbd><kbd>→</kbd><span>flip</span><kbd>Space</kbd><span>turn over</span></p>
      </div>
    </div>
  );
}
