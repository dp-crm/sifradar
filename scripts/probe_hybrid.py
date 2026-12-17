import re, json, requests, datetime as dt
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
B="https://liveindexsa.niftyindices.com"
s=requests.Session(); s.headers["User-Agent"]=UA
s.get("https://www.niftyindices.com/reports/historical-data",timeout=30)
t=s.get(B+"/assets/js/developer.js",timeout=30).text
for ep in ("gethistoricaltypeindexdata","gethistoricaltypedata1"):
    for m in re.finditer(r'.{700}BackPage/%s.{250}'%ep,t,re.S):
        print("CTX",ep,re.sub(r'\s+',' ',m.group(0))); break
