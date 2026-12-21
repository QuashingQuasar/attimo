"""Does every published polyphenol range equal the lowest and highest kept
study figure for its variety? Run: python3 scripts/check-variety-evidence.py
Reads the ranges from src/lib/varieties/lab.ts (EXTRA_RANGES) and the figures
from src/lib/varieties/evidence/polyphenols.*.json."""
import glob, json, re, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, "src/lib/varieties")
lab = open(os.path.join(V, "lab.ts")).read()
block = lab[lab.index("const EXTRA_RANGES"):lab.index("};", lab.index("const EXTRA_RANGES"))]
ranges = {m.group(1): (int(m.group(2)), int(m.group(3))) for m in re.finditer(r'^\s*"?([a-z-]+)"?: \{ low: (\d+), high: (\d+)', block, re.M)}
slugs = re.findall(r'"([a-z-]+)"', open(os.path.join(V, "data.ts")).read().split("export type VarietySlug =")[1].split(";")[0])
rows = []
for f in sorted(glob.glob(os.path.join(V, "evidence/polyphenols.*.json"))):
    rows += json.load(open(f))
bad = 0
ids = [r["id"] for r in rows]
for d in sorted({i for i in ids if ids.count(i) > 1}):
    print("duplicate id", d); bad += 1
for s in slugs:
    kept = [r for r in rows if r["variety"] == s and r["status"] == "kept"]
    lows = [r.get("value", r.get("low")) for r in kept if r.get("value", r.get("low")) is not None]
    highs = [r.get("value", r.get("high")) for r in kept if r.get("value", r.get("high")) is not None]
    t = (int(min(lows) + 0.5), int(max(highs) + 0.5)) if lows else None
    p = ranges.get(s)
    ok = t == p
    bad += not ok
    n = sum(r["variety"] == s for r in rows)
    print(f"{'ok  ' if ok else 'DIFF'} {s:20} published {'–'.join(map(str, p)) if p else 'none':10} table {'–'.join(map(str, t)) if t else 'none':10} ({len(kept)} kept / {n})")
print(f"{len(rows)} figures, {bad} mismatches")
sys.exit(1 if bad else 0)
