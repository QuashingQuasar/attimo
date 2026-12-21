#!/usr/bin/env python3
"""Merge new evidence rows (JSON arrays from a research round) into the
evidence files, by variety. Rejects rows that are malformed, duplicate an id,
or repeat a figure already held (same variety, study and value).

Usage: python3 scripts/merge-variety-evidence.py <new.json> [<new.json> ...] [--write]
Without --write it only reports.
"""
import json, sys, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / "src/lib/varieties/evidence"
FILE_OF = {
    "italy": ["carolea", "coratina", "frantoio", "leccino", "maurino", "moraiolo", "nocellara", "peranzana"],
    "east": ["bjelica", "kalamon", "koroneiki", "manaki", "memecik", "oblica", "tsounati"],
    "west": ["arbequina", "arbosana", "cornicabra", "hojiblanca", "picholine", "picholine-marocaine", "picual"],
    "south": ["chemlali", "chetoui", "cobrancosa", "galega"],
}
REGION = {v: f for f, vs in FILE_OF.items() for v in vs}
METHODS = {"folin", "hplc", "nmr", "colorimetric", "unstated"}
STATS = {"single", "mean", "median", "min", "max", "range"}
LATE = re.compile(r"\b(ripe|black|overripe|dark-coloured)\b", re.I)

def study(r):
    if r.get("doi"): return "doi:" + r["doi"].lower().strip()
    return r.get("sourceKey") or (r.get("citation") or "")[:60].lower()

def val(r):
    return (r.get("value"), r.get("low"), r.get("high"))

def problems(r):
    p = []
    for k in ("id", "variety", "unit", "method", "statistic", "country", "status"):
        if not r.get(k) and r.get(k) != 0: p.append(f"missing {k}")
    if not (r.get("citation") or r.get("sourceKey")): p.append("no citation")
    if r.get("variety") not in REGION: p.append(f"unknown variety {r.get('variety')}")
    if r.get("method") not in METHODS: p.append(f"bad method {r.get('method')}")
    if r.get("statistic") not in STATS: p.append(f"bad statistic {r.get('statistic')}")
    if r.get("status") not in ("kept", "dropped"): p.append("bad status")
    if r.get("value") is None and r.get("low") is None and r.get("high") is None: p.append("no figure")
    if r.get("status") == "kept":
        if r.get("method") != "folin": p.append("kept but not folin")
        if r.get("extraVirgin") == "no": p.append("kept but not extra virgin")
        if (r.get("ripenessIndex") or 0) > 3: p.append("kept but ripeness index above 3")
        if r.get("ripeness") and LATE.search(r["ripeness"]) and not re.search(r"\b(green|veraison|turning|spotted)\b", r["ripeness"], re.I): p.append(f"kept but ripeness '{r['ripeness']}'")
    if r.get("status") == "dropped" and not r.get("dropReason"): p.append("dropped without reason")
    return p

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    write = "--write" in sys.argv
    files = {f: json.loads((ROOT / f"polyphenols.{f}.json").read_text()) for f in FILE_OF}
    have = [r for rows in files.values() for r in rows]
    ids = {r["id"] for r in have}
    seen = {(r["variety"], study(r), val(r)) for r in have}
    added, rejected = 0, []
    for path in args:
        for r in json.loads(pathlib.Path(path).read_text()):
            p = problems(r)
            key = (r.get("variety"), study(r), val(r))
            if r.get("id") in ids: p.append("duplicate id")
            if key in seen: p.append("figure already held")
            if p:
                rejected.append((pathlib.Path(path).name, r.get("id"), "; ".join(p)))
                continue
            r["from"] = r.get("from") or pathlib.Path(path).stem
            files[REGION[r["variety"]]].append(r)
            ids.add(r["id"]); seen.add(key); added += 1
    print(f"added {added}, rejected {len(rejected)}")
    for f, i, why in rejected: print(f"  REJECT {f} {i}: {why}")
    if write:
        for f, rows in files.items():
            (ROOT / f"polyphenols.{f}.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n")
        print("written")

if __name__ == "__main__":
    main()
