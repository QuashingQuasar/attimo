// Cut-out bottle photos for the Index, by oil id or shared slug. Each URL
// carries the photo's pixel height (?h=), which also busts the browser cache
// when a photo is replaced; the board never draws a bottle taller than that
// height allows on a high-density screen.
import fs from "node:fs";
import path from "node:path";

/** Pixel height of a WebP file (VP8X, VP8L or VP8), or null. */
function webpHeight(file: string): number | null {
  const b = fs.readFileSync(file);
  if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8X") return 1 + b.readUIntLE(27, 3);
  if (chunk === "VP8L") return 1 + (((b[22] & 0xf) << 10) | (b[23] << 2) | ((b[21] & 0xc0) >> 6));
  if (chunk === "VP8 ") return b.readUInt16LE(28) & 0x3fff;
  return null;
}

export function getIndexCutouts(): Record<string, string> {
  const dir = path.join(process.cwd(), "public/images/index/cut");
  const cut: Record<string, string> = {};
  if (!fs.existsSync(dir)) return cut;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith(".webp")) continue;
    const h = webpHeight(path.join(dir, f));
    cut[f.replace(/\.webp$/, "")] = `/images/index/cut/${f}${h ? `?h=${h}` : ""}`;
  }
  return cut;
}

