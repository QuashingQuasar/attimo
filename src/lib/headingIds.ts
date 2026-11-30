// Anchor ids for H2 headings in a post body. PortableText and PostNav both
// walk the H2s in document order with their own allocator, so they produce
// the same ids without sharing state.

const FOLD: Record<string, string> = { ø: "o", æ: "ae", å: "a", ß: "ss", œ: "oe" };

export function headingSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[øæåßœ]/g, (c) => FOLD[c] || c)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

export function blockText(block: any): string {
  return (block?.children || []).map((c: any) => c?.text || "").join("").trim();
}

export function createIdAllocator() {
  const seen = new Map<string, number>();
  let n = 0;
  return (text: string): string => {
    n += 1;
    const base = headingSlug(text) || `section-${n}`;
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  };
}
