import json, re, io, csv, requests, datetime as dt
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
PAGE="https://www.niftyindices.com/reports/historical-data"
s=requests.Session(); s.headers["User-Agent"]=UA
# 1) NSE daily close file for all indices
names=set()
for back in range(1,8):
    d=dt.date.today()-dt.timedelta(days=back)
    for host in ("nsearchives.nseindia.com","archives.nseindia.com"):
        u="https://%s/content/indices/ind_close_all_%s.csv"%(host,d.strftime("%d%m%Y"))
        try:
            r=s.get(u,timeout=30)
            print("CLOSE FILE",u,r.status_code,len(r.text))
            if r.status_code==200 and "Index" in r.text[:200]:
                rows=list(csv.reader(io.StringIO(r.text)))
                print("HEADER",rows[0])
                for row in rows[1:]:
                    if re.search(r"hybrid|composite|g-?sec|debt",row[0],re.I): print("ROW",row[:6])
                print("TOTAL INDICES",len(rows)-1); raise SystemExit if False else None
                names=True; break
        except Exception as e: print("ERR",u,str(e)[:100])
    if names: break
# 2) names on historical-data page
try:
    h=s.get(PAGE,timeout=30).text
    print("PAGE len",len(h))
    for m in sorted(set(re.findall(r'>([^<>]*(?:Hybrid|Composite|G-?Sec)[^<>]*)<',h,re.I))): print("OPT",m)
    for m in sorted(set(re.findall(r'(?:src|href)="([^"]*(?:historical|index)[^"]*\.js[^"]*)"',h,re.I))): print("JS",m)
except Exception as e: print("PAGE ERR",e)
