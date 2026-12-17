import json, requests, datetime as dt
URL="https://www.niftyindices.com/BackPage/getTotalReturnIndexString"
PAGE="https://www.niftyindices.com/reports/historical-data"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
NAMES=["NIFTY 50 HYBRID COMPOSITE DEBT 50:50 INDEX","NIFTY 50 Hybrid Composite Debt 50:50 Index","NIFTY 50 HYBRID COMPOSITE DEBT 50:50",
"NIFTY 50 HYBRID COMPOSITE DEBT 15:85 INDEX","NIFTY 50 Hybrid Composite Debt 15:85 Index","NIFTY 50 HYBRID COMPOSITE DEBT 15:85",
"NIFTY COMPOSITE DEBT INDEX","Nifty Composite Debt Index","NIFTY COMPOSITE DEBT","NIFTY COMPOSITE G-SEC INDEX","NIFTY 4-8 YR G-SEC INDEX"]
s=requests.Session(); s.headers["User-Agent"]=UA
try: s.get(PAGE,timeout=30)
except Exception as e: print("page visit failed",e)
f=lambda d:d.strftime("%d-%b-%Y"); end=dt.date.today(); st=end-dt.timedelta(days=20)
for n in NAMES:
    for ep in ("getTotalReturnIndexString","getHistoricaldatatabletoString"):
        try:
            c="{'name':'%s','startDate':'%s','endDate':'%s','indexName':'%s'}"%(n,f(st),f(end),n)
            r=s.post("https://www.niftyindices.com/BackPage/"+ep,data=json.dumps({"cinfo":c}),timeout=60,headers={"Content-Type":"application/json; charset=UTF-8","X-Requested-With":"XMLHttpRequest","Referer":PAGE,"Accept":"application/json, text/javascript, */*; q=0.01"})
            d=r.json().get("d") if r.headers.get("content-type","").startswith("application/json") else r.text[:120]
            rows=json.loads(d) if d and d.startswith("[") else []
            print("%-48s %-30s HTTP %s rows=%d first=%s last=%s"%(n,ep,r.status_code,len(rows),rows[0] if rows else d if isinstance(d,str) else d, rows[-1] if rows else ""))
        except Exception as e: print("%-48s %-30s ERR %s"%(n,ep,str(e)[:120]))
