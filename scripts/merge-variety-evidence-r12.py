import json, glob, re, sys, os, copy
REPO="/Users/gillesdc/attimo/.claude/worktrees/variety-atlas-6d17c5"
NOTES="/Users/gillesdc/Library/Application Support/Claude/side-session-notes/local_d7f73790-79c9-4d47-ba47-2628c02253f9"
EV=REPO+"/src/lib/varieties/evidence/"
sys.path.insert(0, REPO+"/scripts")
import importlib.util
spec=importlib.util.spec_from_file_location("m", REPO+"/scripts/merge-variety-evidence.py"); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
files={f: json.load(open(EV+f"polyphenols.{f}.json")) for f in m.FILE_OF}
byid={r["id"]:r for rows in files.values() for r in rows}
log=[]
def fix(i, **kw):
    r=byid.get(i)
    if r is None: log.append(f"MISSING {i}"); return
    r.update({k:v for k,v in kw.items() if v is not None})
    for k,v in kw.items():
        if v is None: r.pop(k,None)
    log.append(f"fixed {i}: {', '.join(kw)}")
LATE=lambda ri: dict(status="dropped", dropReason=f"late fruit (RI {ri})")
# --- corrections from the r12 reports ---
for i in ("coratina-deiana2019-1","coratina-deiana2019-2"):
    first=i.endswith("-1")
    fix(i, method="folin", unit="mg GAE/kg", statistic="mean", n=2, country="Italy", region="Sardinia (San Quirico–Fenosu, Oristano)", harvest="2016/17",
        pickDate="15 Oct 2016" if first else "30 Nov 2016", ripenessIndex=1.0 if first else 2.6, oilSource="small-scale mill (experimental station)",
        extraVirgin="not stated", status="kept", dropReason=None, locator="abstract; §2.5; §3.3; Fig. 1 (total phenols); Table 1 (maturation index)",
        note="Folin–Ciocalteu total in gallic acid units (§2.5). Mean of 2 oils × 2 analyses, from a small industrial mill (blade crusher, two-phase decanter). 2016 was a drought year.")
for i in ("koroneiki-mansouri2015-1","picholine-marocaine-mansouri2015-1","arbequina-mansouri2015-1"): fix(i, **LATE("3.8"))
fix("picholine-marocaine-mansouri2015-1", extraVirgin="yes", n=4)
for i in ("koroneiki-mansouri2013-1","arbequina-mansouri2013-1"):
    fix(i, status="dropped", dropReason="late fruit: same grove and oils as the RI 3.8 to 4.0 harvest of the same group's later papers", citation="Mansouri F. et al. (2013). Book of Proceedings, InsideFood Symposium, Leuven.")
for i in ("koroneiki-stefanoudaki2009-1","koroneiki-anastasopoulos2011-1"):
    fix(i, method="unstated", status="dropped", dropReason="method not confirmed: taken from a review that does not name it")
fix("koroneiki-ayadi2026-1", doi="10.1002/agj2.70282")
fix("memecik-koseoglu2016-1", doi="10.1016/j.foodchem.2016.06.027", citation="Köseoğlu O., Sevim D., Kadiroğlu P. (2016). Food Chemistry.")
fix("chetoui-snippet-1", status="dropped", dropReason="duplicate of Guerfel et al. 2009")
for i in ("galega-peres2016-1","cobrancosa-peres2016-1"):
    fix(i, status="dropped", dropReason="read from a chart that includes fruit up to RI 4.2; superseded by the printed means in Peres et al. 2016 (JAOCS)")
fix("arbequina-gharby2016-1", status="dropped", dropReason="unverified: the same group reports the same figure for a bought oil that fails extra virgin (Gharby et al. 2018)")
fix("hojiblanca-borges2019-1", status="dropped", dropReason="duplicate: the full text gives the 4 oils separately")
for r in files["west"]:
    if r["id"].startswith("hojiblanca-aristoil"):
        fix(r["id"], method="hplc", status="dropped", dropReason="HPLC sum: the deliverable totals individually measured phenols")
for i,(val,season,n) in {"bjelica-koprivnjak2012b-1":(11.6,"2010",41),"bjelica-koprivnjak2012b-2":(14.5,"2011",57)}.items():
    fix(i, method="folin", unit="mg CAE/20 g", value=val, harvest=season, n=n, status="kept", dropReason=None, locator="Fig. 2",
        note="Folin–Ciocalteu by citation (Gutfinger 1981), caffeic acid units, printed per 20 g of oil. Lab-milled oils from 46 groves.")
for i in ("oblica-jukicspika2021-2","oblica-jukicspika2021-3","oblica-jukicspika2021-4"):
    fix(i, status="dropped", dropReason="mean that pools oils from fruit above RI 3 (MI 3.87 to 3.97)")
# --- new rows ---
new=[]
for f in sorted(glob.glob(NOTES+"/evidence-r12-*.json")): new+=json.load(open(f))
ids=set(byid); seen={(r["variety"], m.study(r), m.val(r)) for r in byid.values()}
added=0; rej=[]
for r in new:
    p=m.problems(r)
    if r["id"] in ids: p.append("duplicate id")
    if p: rej.append((r["id"],p)); continue
    r["from"]=r.get("from") or "evidence-r12"
    files[m.REGION[r["variety"]]].append(r); ids.add(r["id"]); byid[r["id"]]=r; added+=1
# --- units: every figure in mg/kg, printed form kept ---
def factor(u):
    u2=u.replace("−","-").replace("·","/").replace(" ","")
    if re.search(r"\(printedas|printedas", u.replace(" ","")) : return None  # already converted by the agent
    if re.search(r"mM|mol|extract|dryweight|fruitpulp|alperujo|notprinted|notstated|unclear|ml/kg|ambig|\(text\)orper", u2, re.I): return None
    if re.search(r"/100g|per100g", u2, re.I): return 10
    if re.search(r"/20g", u2, re.I): return 50
    if re.search(r"/10g", u2, re.I): return None
    if re.search(r"/L\b|mg/L|perlitre|perL\b", u2): return 1/0.916
    if re.search(r"(mg[A-Za-z.]*/g|mgGAEg-1|mgGAE/g)\b", u2) and not re.search(r"µg|μg", u2): return 1000
    return 1
conv=0
for r in byid.values():
    f=factor(r["unit"])
    if f in (None,1): continue
    printed=", ".join(f"{k} {r[k]}" for k in ("value","low","high") if r.get(k) is not None)
    for k in ("value","low","high"):
        if r.get(k) is not None: r[k]=round(r[k]*f, 2)
    r["printed"]=f"{printed} {r['unit']}".replace("value ","")
    r["unit"]=re.sub(r"\s*/\s*(100 g|20 g|g|L)\b|\s*g−1", "/kg", r["unit"]) if f!=1/0.916 else r["unit"].replace("/L","/kg").replace("mg/L","mg/kg")
    conv+=1; log.append(f"converted {r['id']}: {r['printed']} -> {r.get('value', (r.get('low'),r.get('high')))} {r['unit']}")
print(f"added {added}, rejected {len(rej)}, converted {conv}")
for i,p in rej: print("  REJECT",i,p)
for l in log: print(" ",l)
if "--write" in sys.argv:
    for f,rows in files.items():
        open(EV+f"polyphenols.{f}.json","w").write(json.dumps(rows, ensure_ascii=False, indent=2)+"\n")
    print("written")
