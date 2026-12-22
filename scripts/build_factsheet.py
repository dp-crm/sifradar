#!/usr/bin/env python3
"""Turn the Index tab of the latest monthly sheet "Fact Sheet Master <Month> YYYY" (values as JSON from the Sheets API)
into data/factsheet.json, keyed by SIF ID. Public AMC factsheet facts only (now also asset mix, cap split, top 10 holdings and the changes note, Index columns R to AA). The internal
'Status / Note' column is never copied.
The same rules run every night in Apps Script (nightFacts in 07_Nightly.gs): change both together.
Usage: python3 scripts/build_factsheet.py <values.json> [out.json]"""
import json,re,sys,datetime
src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else "data/factsheet.json"
d=json.load(open(src));v=d["values"] if isinstance(d,dict) else d
H=v[0];ix={h.strip():i for i,h in enumerate(H)}
def g(r,k):
    i=ix.get(k);return (r[i].strip() if i is not None and len(r)>i and r[i] else "")
def aum_cr(t):
    m=re.search(r"(?:Month end|Fund size|Net AUM)\s*:\s*Rs\.?\s*([\d,]+(?:\.\d+)?)\s*Cr",t,re.I)
    return float(m.group(1).replace(",","")) if m else None
def docs(t):
    o=[]
    for part in re.split(r"\s*\|\s*",t):
        m=re.search(r"https?://[^\s|)]+",part)
        if m:
            lab=part.split(":")[0].strip() if ":" in part.split("http")[0] else "Document"
            o.append([lab or "Document",m.group(0)])
    return o
def url1(t):
    """Only the web address of the source reaches the site, never a working note such as a mail or file name."""
    m=re.search(r"https?://[^\s|)]+",t);return m.group(0) if m else ""
def nm(t):
    try: return float(str(t).replace(",","").replace("%",""))
    except: return None
def top10(t):
    o=[]
    for part in re.split(r"\s*;\s*",t):
        m=re.match(r"(.+?)\s+(-?\d+(?:\.\d+)?)%?$",part.strip())
        if m:o.append([m.group(1).strip(),float(m.group(2))])
    return o[:10]
funds={}
for r in v[1:]:
    sid=g(r,"SIF ID")
    if not sid:continue
    band=re.sub(r"^risk band\s*","",g(r,"Risk Band"),flags=re.I)
    f={"bm":g(r,"Benchmark"),"start":g(r,"Started On"),"lump":g(r,"Minimum Lump Sum"),"sip":g(r,"Minimum SIP"),
       "er":g(r,"Expense Ratio"),"mgr":g(r,"Fund Manager"),"aum":g(r,"AUM"),"aumCr":aum_cr(g(r,"AUM")),
       "web":g(r,"Official Website"),"docs":docs(g(r,"SID / KIM / Other Documents (web address)")),
       "band":band,"asOn":g(r,"Data As On"),"src":url1(g(r,"Source URL")),"month":g(r,"Factsheet Month")}
    for k,h in (("eq","Equity %"),("debt","Debt %"),("com","Commodity %"),("cash","Cash %"),("der","Derivatives %"),("lc","Large cap %"),("mc","Mid cap %"),("sc","Small cap %")):
        n=nm(g(r,h))
        if n is not None:f[k]=n
    t=top10(g(r,"Top 10 holdings"))
    if t:f["top"]=t
    c=g(r,"Changes (previous factsheet to this one)")
    if c and not re.match(r"^(no change|no factsheet|updated to|new scheme)",c,re.I):f["chg"]=c
    # Factsheet month must be a real month ("Nov 2026"). Sheet notes such as "No factsheet yet (...)" never reach the site,
    # and without a factsheet the AUM is left out too: the site shows fund AUM from the AMC factsheet only, never from data sites.
    if not re.match(r"^[A-Z][a-z]{2} \d{4}$",f["month"]):f["month"]="";f["aum"]="";f["aumCr"]=None
    funds[sid]={k:x for k,x in f.items() if x not in ("",None,[])}
def pub(o):
    """Working notes in the sheet ("per Arjun", "Attached by Arjun") stay in the sheet; the website file gets only the fact."""
    if isinstance(o,str):
        o=re.sub(r";?\s*per Arjun(,\s*\d+ \w+ \d{4})?","",o)
        return re.sub(r"(?i)\s*attached by Arjun:?\s*(\(([^)]*)\))?",lambda m:m.group(2) or "",o).strip()
    if isinstance(o,list):return [pub(x) for x in o]
    if isinstance(o,dict):return {k:pub(x) for k,x in o.items()}
    return o
funds=pub(funds)
json.dump({"builtAt":datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),"source":"SIF factsheet master sheet (Index tab), read from the AMC factsheets","funds":funds},open(out,"w"),ensure_ascii=False,separators=(",",":"))
print(len(funds),"funds ->",out)
