import re,requests
s=requests.Session();s.headers["User-Agent"]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"
s.get("https://www.niftyindices.com/reports/historical-data",timeout=30)
for u,keys in (("https://liveindexsa.niftyindices.com/assets/js/historicalData.js",["getIndex"]),("https://liveindexsa.niftyindices.com/assets/js/IISLComponet.js",["getTotalReturnIndexString","getIndex"])):
    t=s.get(u,timeout=30).text;print("PROBE file",u.split('/')[-1],len(t))
    for k in keys:
        for m in list(re.finditer(re.escape(k),t))[:3]:
            print("PROBE ctx",k,"::",t[max(0,m.start()-400):m.end()+500].replace("\n"," ").replace("\r"," "))
