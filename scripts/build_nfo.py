#!/usr/bin/env python3
"""Build data/nfo.json (new fund offers) from the factsheet master sheet Index tab: rows that have no SIF ID yet.
Dates come only from the sheet's Status / Note text (AMC notices, or news reports where it says so). Nothing is invented.
Usage: python3 scripts/build_nfo.py <values.json> [out.json]"""
import json,re,sys,datetime
src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else "data/nfo.json"
d=json.load(open(src));v=d["values"] if isinstance(d,dict) else d
ix={h.strip():i for i,h in enumerate(v[0])}
def g(r,k):
    i=ix[k];return r[i].strip() if len(r)>i and r[i] else ""
MON={m:i+1 for i,m in enumerate("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split())}
def iso(d,m,y):return "%04d-%02d-%02d"%(int(y),MON[m[:3].title()],int(d))
HOUSE={"H-SIF":"HDFC Mutual Fund","iSIF":"ICICI Prudential Mutual Fund","Altiva":"Edelweiss Mutual Fund","Infinity":"Kotak Mahindra Mutual Fund","MSIF":"Mahindra Manulife Mutual Fund","Numa":"Nuvama (per news reports)"}
rows=v[1:]
site={}
for r in rows:
    n=g(r,"Scheme Name");w=g(r,"Official Website")
    for b in HOUSE:
        if n.startswith(b) and w and b not in site:site[b]=w
# the official site is the SIF's own site, not one fund page; Kotak's sheet rows carry no address, so its AMC home page is used
site["H-SIF"]=re.match(r"https?://[^/]+",site.get("H-SIF","")).group(0) if site.get("H-SIF") else ""
site.setdefault("Infinity","https://www.kotakmf.com")
nfo={}
for r in rows:
    if g(r,"SIF ID"):continue
    n=g(r,"Scheme Name");note=g(r,"Status / Note")
    if not n or not re.search(r"\bNFO\b",note):continue
    base=re.sub(r"\s*-\s*(Regular|Direct) Plan\s*-\s*Growth.*$","",n).strip()
    if base in nfo:continue
    brand=next((b for b in HOUSE if base.startswith(b)),"")
    o=c=None
    m=re.search(r"NFO\s+(\d{1,2})\s+([A-Za-z]{3})\w*\s+to\s+(\d{1,2})\s+([A-Za-z]{3})\w*\s+(\d{4})",note)
    if m:
        c=iso(m.group(3),m.group(4),m.group(5));o=iso(m.group(1),m.group(2),m.group(5) if MON[m.group(2)[:3].title()]<=MON[m.group(4)[:3].title()] else str(int(m.group(5))-1))
    else:
        m=re.search(r"(?:till|closes)\s+(\d{1,2})\s+([A-Za-z]{3})\w*\s+(\d{4})",note)
        if m:c=iso(*m.groups())
    sec=bool(re.search(r"secondary|aggregator|news report",note,re.I))
    sm=re.search(r"\(([^)]*)\)",note)
    srcn=("News reports; confirm with the AMC notice" if re.search(r"secondary|news report",note,re.I) else ("Aggregator listing; confirm with the AMC notice" if "aggregator" in note.lower() else (sm.group(1) if sm else "")))
    cat=("Active Asset Allocator" if "Active Asset Allocator" in base else "Sector Rotation" if "Sector Rotation" in base else "Ex-Top 100" if "Ex-Top 100" in base else "Hybrid" if "Hybrid" in base else "Equity Long-Short")
    nfo[base]={"name":base,"brand":brand,"house":HOUSE.get(brand,""),"cat":cat,"opens":o,"closes":c,"source":srcn,"secondary":sec,"provisional":"provisional" in note.lower(),"web":site.get(brand,"")}
json.dump({"builtAt":datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),"nfos":list(nfo.values())},open(out,"w"),ensure_ascii=False,indent=1)
print(len(nfo),"NFOs ->",out)
