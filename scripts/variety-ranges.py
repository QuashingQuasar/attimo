#!/usr/bin/env python3
"""Polyphenol ranges for the atlas, computed from the evidence table.

Rule (Gilles, 21 Dec 2026): a figure counts when it is a Folin–Ciocalteu total on
an extra virgin oil from fruit at ripeness index 3 or below (see the dropReason of
every row that does not). With 8 or more counted figures, a variety shows its
typical range: the middle 80% of the counted figures (10th to 90th percentile,
linear interpolation), rounded to the nearest 10. With fewer, it shows the
lowest to the highest. A figure given as a span counts as its two ends.
Ranges use printed numbers only: a figure read off a chart stays in the
evidence table and the chart of dots, but does not enter a range.

Run: python3 scripts/variety-ranges.py          prints the ranges
     python3 scripts/variety-ranges.py --write  writes them into src/lib/varieties/lab.ts
"""
import glob, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, "src/lib/varieties")
MIN_FIGURES = 8
MIN_STUDIES = 3

def chart(r):
    return bool(r.get("chartRead"))

def rows():
    out = []
    for f in sorted(glob.glob(os.path.join(V, "evidence/polyphenols.*.json"))):
        out += json.load(open(f))
    return out

def study(r):
    if r.get("doi"): return "doi:" + r["doi"].lower().strip()
    if r.get("sourceKey"): return r["sourceKey"]
    if r.get("citation"): return r["citation"][:60].lower()
    return re.sub(r"-\d+$", "", r["id"])

def pct(xs, p):
    xs = sorted(xs); k = (len(xs) - 1) * p; f = int(k); c = min(f + 1, len(xs) - 1)
    return xs[f] + (xs[c] - xs[f]) * (k - f)

def compute():
    by = {}
    for r in rows():
        if r["status"] != "kept": continue
        pts = [r["value"]] if r.get("value") is not None else [x for x in (r.get("low"), r.get("high")) if x is not None]
        if not pts: continue
        if chart(r): continue
        b = by.setdefault(r["variety"], {"pts": [], "n": 0, "studies": set()})
        b["pts"] += pts; b["n"] += 1; b["studies"].add(study(r))
    out = {}
    for v, b in by.items():
        lo, hi = min(b["pts"]), max(b["pts"])
        if b["n"] >= MIN_FIGURES and len(b["studies"]) >= MIN_STUDIES:
            r10 = lambda x: int(round(x / 10.0)) * 10
            out[v] = dict(low=r10(pct(b["pts"], .1)), high=r10(pct(b["pts"], .9)), kind="typical")
        else:
            out[v] = dict(low=int(lo + .5), high=int(hi + .5), kind="span")
        out[v].update(min=int(lo + .5), max=int(hi + .5), n=b["n"], studies=len(b["studies"]))
    return out

ORDER = ["coratina", "peranzana", "frantoio", "leccino", "moraiolo", "nocellara", "carolea", "maurino", "taggiasca", "picholine", "picholine-marocaine", "koroneiki", "picual", "arbequina", "arbosana", "hojiblanca", "cornicabra", "chetoui", "galega", "cobrancosa", "chemlali", "bjelica", "oblica", "memecik", "kalamon", "manaki", "tsounati"]

def block(r):
    lines = []
    for v in ORDER:
        if v not in r: continue
        x = r[v]; k = f'"{v}"' if "-" in v else v
        lines.append(f'  {k}: {{ low: {x["low"]}, high: {x["high"]}, kind: "{x["kind"]}", min: {x["min"]}, max: {x["max"]}, n: {x["n"]}, studies: {x["studies"]} }},')
    return "\n".join(lines)

if __name__ == "__main__":
    r = compute()
    for v in ORDER:
        x = r.get(v)
        print(f"{v:20} " + (f'{x["kind"]:8} {x["low"]:>5}–{x["high"]:<5} span {x["min"]}–{x["max"]}  {x["n"]} figures, {x["studies"]} studies' if x else "no counted figure"))
    if "--write" in sys.argv:
        p = os.path.join(V, "lab.ts"); s = open(p).read()
        a = s.index("const EXTRA_RANGES"); a = s.index("{\n", a) + 2; b = s.index("\n};", a)
        open(p, "w").write(s[:a] + block(r) + s[b:])
        print("written")
