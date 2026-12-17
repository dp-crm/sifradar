import re, requests
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
PAGE="https://www.niftyindices.com/reports/historical-data"
s=requests.Session(); s.headers["User-Agent"]=UA
h=s.get(PAGE,timeout=30).text
srcs=re.findall(r'<script[^>]+src="([^"]+)"',h)
print("SCRIPTS",[x for x in srcs if 'niftyindices' in x or x.startswith('/')][:20])
texts=[("page",h)]
for u in srcs:
    if re.search(r'historical|report|common|index',u,re.I) and 'jquery' not in u.lower():
        full=u if u.startswith('http') else "https://www.niftyindices.com"+(u if u.startswith('/') else '/'+u)
        try: texts.append((full,s.get(full,timeout=30).text))
        except Exception as e: print("JSERR",u,e)
eps=set()
for n,t in texts:
    for m in re.finditer(r'BackPage/(\w+)',t): eps.add((n[-60:],m.group(1)))
for e in sorted(eps): print("EP",e)
for n,t in texts:
    for m in re.finditer(r'.{200}getTotalReturnIndexString.{300}',t,re.S):
        print("CTX",n[-50:],re.sub(r'\s+',' ',m.group(0))[:500]); break
