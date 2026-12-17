import json, re, requests, datetime as dt
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
PAGE="https://www.niftyindices.com/reports/historical-data"
s=requests.Session(); s.headers["User-Agent"]=UA
h=s.get(PAGE,timeout=30).text
opts=re.findall(r'<option[^>]*value="([^"]*)"[^>]*>([^<]*)</option>',h,re.I)
sel=[(v,t) for v,t in opts if re.search(r"composite|hybrid",v+t,re.I)]
for v,t in sel: print("OPTION value=[%s] text=[%s]"%(v,t))
f=lambda d:d.strftime("%d-%b-%Y"); end=dt.date.today(); st=end-dt.timedelta(days=30)
cand=["NIFTY 50 Hybrid Composite Debt 50:50 Index ","NIFTY 50 Hybrid Composite Debt 50:50 Index","NIFTY 50 Hybrid Composite Debt 15:85 Index ","NIFTY 50 Hybrid Composite Debt 15:85 Index","NIFTY COMPOSITE GSEC","NIFTY COMPOSITE DEBT"]
seen=set()
for n in cand:
    if n in seen: continue
    seen.add(n)
    for ep in ("getTotalReturnIndexString","getHistoricaldatatabletoString"):
        try:
            c="{'name':'%s','startDate':'%s','endDate':'%s','indexName':'%s'}"%(n,f(st),f(end),n)
            r=s.post("https://www.niftyindices.com/BackPage/"+ep,data=json.dumps({"cinfo":c}),timeout=60,headers={"Content-Type":"application/json; charset=UTF-8","X-Requested-With":"XMLHttpRequest","Referer":PAGE,"Accept":"application/json, text/javascript, */*; q=0.01"})
            j=r.json(); rows=j if isinstance(j,list) else (json.loads(j["d"]) if j.get("d","").startswith("[") else [])
            print("TRY [%s] %s HTTP %s rows=%d first=%s last=%s"%(n,ep,r.status_code,len(rows),rows[0] if rows else "", rows[-1] if rows else ""))
        except Exception as e: print("TRY [%s] %s ERR %s"%(n,ep,str(e)[:100]))
