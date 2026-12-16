import re,requests
s=requests.Session();s.headers["User-Agent"]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"
pg=s.get("https://www.niftyindices.com/reports/historical-data",timeout=30).text
i=pg.find('ddlHistoricalreturntypee"');print("PROBE html",pg[i-300:i+1500].replace("\n"," "))
t=s.get("https://www.niftyindices.com/assets/js/developer.js",timeout=30).text
for k in ("gethistoricaltypeindexdata","gethistoricaltypedata1"):
    for m in list(re.finditer(k,t))[:2]:
        print("PROBE dev",k,"::",t[max(0,m.start()-900):m.end()+700].replace("\n"," ").replace("\r"," "))
