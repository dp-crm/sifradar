import re,json,requests
s=requests.Session();s.headers["User-Agent"]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"
P="https://www.niftyindices.com/reports/historical-data"
pg=s.get(P,timeout=30).text
m=re.search(r'id="HistoricalMenu"[^>]*>([^<]*)<',pg);print("PROBE menu",m.group(1) if m else None)
H={"X-Requested-With":"XMLHttpRequest","Referer":P}
r=s.post("https://www.niftyindices.com/BackPage/gethistoricaltypedata1",headers=H,timeout=30)
print("PROBE types",r.status_code,r.text[:600])
types=[x["indextype"] for x in json.loads(r.text) if x.get("indextype")]
groups=[m.group(1) if m else ""]+["Historical Data","Equity","Multi Asset/Hybrid","HYBRID"]
for g in dict.fromkeys(groups):
  for t in types:
    rr=s.post("https://www.niftyindices.com/BackPage/gethistoricaltypeindexdata",data={"cinfo[indextype]":t,"cinfo[indexgroup]":g},headers=H,timeout=30)
    try:
        names=[x["indextype"] for x in json.loads(rr.text)]
    except Exception: names=[]
    hits=[n for n in names if re.search(r"hybrid",n,re.I)]
    print("PROBE list",repr(g),repr(t),len(names),hits[:10])
