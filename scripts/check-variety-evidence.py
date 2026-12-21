"""Does every published polyphenol range in src/lib/varieties/lab.ts equal the
range scripts/variety-ranges.py computes from the evidence table?
Run: python3 scripts/check-variety-evidence.py"""
import importlib.util, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("ranges", os.path.join(ROOT, "scripts/variety-ranges.py"))
R = importlib.util.module_from_spec(spec); spec.loader.exec_module(R)
lab = open(os.path.join(R.V, "lab.ts")).read()
block = lab[lab.index("const EXTRA_RANGES"):lab.index("};", lab.index("const EXTRA_RANGES"))]
pub = {m.group(1): m.group(2) for m in re.finditer(r'^\s*"?([a-z-]+)"?: (\{[^}]*\})', block, re.M)}
rows = R.rows(); ids = [r["id"] for r in rows]
bad = 0
for d in sorted({i for i in ids if ids.count(i) > 1}):
    print("duplicate id", d); bad += 1
want = R.compute()
for v in R.ORDER:
    w = want.get(v)
    exp = None if w is None else "{ " + f'low: {w["low"]}, high: {w["high"]}, kind: "{w["kind"]}", min: {w["min"]}, max: {w["max"]}, n: {w["n"]}, studies: {w["studies"]}' + " }"
    ok = pub.get(v) == exp
    bad += not ok
    print(f"{'ok  ' if ok else 'DIFF'} {v:20} {pub.get(v) or 'none'}" + ("" if ok else f"  expected {exp}"))
print(f"{len(rows)} figures, {bad} mismatches")
sys.exit(1 if bad else 0)
