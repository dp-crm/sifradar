import re,json,requests
s=requests.Session();s.headers["User-Agent"]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"
P="https://www.niftyindices.com/reports/historical-data"
s.get(P,timeout=60)
H={"X-Requested-With":"XMLHttpRequest","Referer":P}
rr=s.post("https://www.niftyindices.com/BackPage/gethistoricaltypeindexdata",data={"cinfo[indextype]":"Hybrid Indices","cinfo[indexgroup]":"Historical Index Data"},headers=H,timeout=60)
names=[x["indextype"] for x in json.loads(rr.text)]
print("PROBE names",names)
J={"Content-Type":"application/json; charset=UTF-8","X-Requested-With":"XMLHttpRequest","Referer":P}
for nm in names:
    for ep in ("getTotalReturnIndexString","getHistoricaldatatabletoString"):
        ci="{'name':'%s','startDate':'01-Dec-2026','endDate':'15-Dec-2026','indexName':'%s'}"%(nm,nm)
        r=s.post("https://www.niftyindices.com/BackPage/"+ep,data=json.dumps({"cinfo":ci}),headers=J,timeout=60)
        print("PROBE call",ep,repr(nm),r.status_code,r.text[:260].replace("\n"," "))
