#!/usr/bin/env python3
"""Turn the Index tab of the SIF factsheet master sheet (values as JSON from the Sheets API)
into data/factsheet.json, keyed by SIF ID. Public AMC factsheet facts only. The internal
'Status / Note' column is never copied.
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
funds={}
for r in v[1:]:
    sid=g(r,"SIF ID")
    if not sid:continue
    band=re.sub(r"^risk band\s*","",g(r,"Risk Band"),flags=re.I)
    f={"bm":g(r,"Benchmark"),"start":g(r,"Started On"),"lump":g(r,"Minimum Lump Sum"),"sip":g(r,"Minimum SIP"),
       "er":g(r,"Expense Ratio"),"mgr":g(r,"Fund Manager"),"aum":g(r,"AUM"),"aumCr":aum_cr(g(r,"AUM")),
       "web":g(r,"Official Website"),"docs":docs(g(r,"SID / KIM / Other Documents (web address)")),
       "band":band,"asOn":g(r,"Data As On"),"src":g(r,"Source URL"),"month":g(r,"Factsheet Month")}
    funds[sid]={k:x for k,x in f.items() if x not in ("",None,[])}
json.dump({"builtAt":datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%MZ"),"source":"SIF factsheet master sheet (Index tab), read from the AMC factsheets","funds":funds},open(out,"w"),ensure_ascii=False,separators=(",",":"))
print(len(funds),"funds ->",out)
