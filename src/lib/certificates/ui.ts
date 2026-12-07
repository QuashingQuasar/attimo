// Style strings shared by the certificate pages. Tokens and type rules come
// from ATTIMO-DESIGN-SYSTEM.md; nothing new is introduced here.
export const GREEN = "#1B4229";
export const DEEP = "#10221B";
export const CREAM = "#FFFAEA";
export const ACCENT = "#CDDB2D";
export const LIME = "#B3E58C";
export const UDC = "'UDC Working Man Sans', sans-serif";
export const SG = "'Space Grotesk', sans-serif";

export const h1 = `font-family:${UDC}; font-weight:300; font-size:clamp(2.1rem,4.2vw,3.7rem); line-height:1.02; letter-spacing:-0.03em;`;
export const h2 = `font-family:${UDC}; font-weight:300; font-size:clamp(1.9rem,3vw,3rem); line-height:1.05; letter-spacing:-0.025em;`;
export const h3 = `font-family:${UDC}; font-weight:700; font-size:1.25rem; letter-spacing:-0.01em;`;
// Sentence case, as on the Polyphenol Index (no uppercase tracked labels).
export const eyebrow = `font-family:${SG}; font-weight:400; font-size:.95rem;`;
export const eyebrowSm = `font-family:${SG}; font-weight:500; font-size:.9rem;`;
export const lead = `font-family:${SG}; font-size:clamp(1.05rem,1.25vw,1.3rem); line-height:1.65;`;
export const body = `font-family:${SG}; font-size:1.125rem; line-height:1.7;`;
export const small = `font-family:${SG}; font-size:.95rem; line-height:1.6;`;
export const stat = `font-family:${UDC}; font-weight:300; font-size:clamp(2.4rem,4.5vw,3.4rem); line-height:1; letter-spacing:-0.03em;`;
export const btn = `font-family:${UDC}; font-weight:700; font-size:1.05rem; letter-spacing:.05em; border-radius:8px; padding:.95rem 1.6rem; display:inline-block;`;

// Card fills per surface.
export const cardOnCream = `background-color:var(--surface); border:1px solid color-mix(in srgb, var(--ink) 18%, transparent); border-radius:1rem;`;
export const cardOnGreen = `background-color:rgba(255,250,234,.07); border:1px solid rgba(255,250,234,.22); border-radius:1rem;`;
