// Inline markup for atlas copy: [text](href) and **bold**. Everything else is escaped.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function inline(s: string, linkStyle = ""): string {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[(.+?)\]\((.+?)\)/g, (_m, text, href) => {
      const ext = /^https?:/.test(href);
      return `<a href="${href}" class="underline underline-offset-4"${linkStyle ? ` style="${linkStyle}"` : ""}${ext ? ' rel="noopener" target="_blank"' : ""}>${text}</a>`;
    });
}

/** Fill {placeholders} in a template. */
export const fill = (s: string, vars: Record<string, string | number>) =>
  Object.entries(vars).reduce((acc, [k, v]) => acc.split(`{${k}}`).join(String(v)), s);

/** Thousands separator per language: a comma in English, a point or a space elsewhere. */
const SEP: Record<string, string> = { en: ",", de: ".", nl: ".", da: ".", sv: " ", fr: " ", pl: " ", cs: " ", it: "." };
export const numFor = (lang: string) => (x: number) => {
  const n = Math.round(x);
  return n >= 1000 ? `${String(n).slice(0, -3)}${SEP[lang] ?? ","}${String(n).slice(-3)}` : String(n);
};
