import re,json,requests
s=requests.Session();s.headers["User-Agent"]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"
P="https://www.niftyindices.com/reports/historical-data"
s.get(P,timeout=30)
H={"X-Requested-With":"XMLHttpRequest","Referer":P}
t=requests.Session().get("https://www.niftyindices.com/assets/js/developer.js",timeout=30).text
i=t.find("gethistoricaltypeSubindexdata");print("PROBE subjs",t[max(0,i-900):i+500].replace("\n"," ").replace("\r"," "))
def post(u,d):
    r=s.post("https://www.niftyindices.com/BackPage/"+u,data=d,headers=H,timeout=30);return r
for key in ("cinfo[indextype]",):
  for ty in ("Multi Asset","Equity"):
    r=post("gethistoricaltypeSubindexdata",{key:ty,"cinfo[indexgroup]":"Historical Index Data"})
    print("PROBE sub",ty,r.status_code,r.text[:500])
    try: subs=[x.get("indextype") for x in json.loads(r.text)]
    except Exception: subs=[]
    for sb in subs:
        rr=post("gethistoricaltypeindexdata",{"cinfo[indextype]":sb,"cinfo[indexgroup]":"Historical Index Data"})
        try: names=[x["indextype"] for x in json.loads(rr.text)]
        except Exception: names=[]
        print("PROBE names",ty,"/",sb,len(names),[n for n in names if re.search("hybrid",n,re.I)])
