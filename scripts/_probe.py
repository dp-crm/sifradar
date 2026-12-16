import re,requests
s=requests.Session();s.headers["User-Agent"]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"
s.get("https://www.niftyindices.com/reports/historical-data",timeout=30)
for u in ("https://liveindexsa.niftyindices.com/assets/js/IISLComponet.js","https://liveindexsa.niftyindices.com/assets/js/historicalData.js","https://www.niftyindices.com/assets/js/developer.js"):
    t=s.get(u,timeout=30).text
    n=u.split('/')[-1]
    for m in list(re.finditer(r'var indexArray',t))[:2]:
        print("PROBE arr",n,"::",t[m.start():m.start()+1800].replace("\n"," ").replace("\r"," "))
    for m in list(re.finditer(r'getTotalReturnIndexString\s*\(',t))[:6]:
        print("PROBE call",n,"::",t[max(0,m.start()-500):m.end()+150].replace("\n"," ").replace("\r"," "))
    for m in list(re.finditer(r'(?i)hybrid',t))[:6]:
        print("PROBE hyb",n,"::",t[max(0,m.start()-200):m.end()+200].replace("\n"," ").replace("\r"," "))
