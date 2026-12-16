import re,json,requests
s=requests.Session();s.headers["User-Agent"]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"
P="https://www.niftyindices.com/reports/historical-data"
s.get(P,timeout=60)
H={"X-Requested-With":"XMLHttpRequest","Referer":P}
try: t=s.get("https://www.niftyindices.com/assets/js/developer.js",timeout=60).text
except Exception as e: t="";print("PROBE devjs fail",e)
i=t.find("gethistoricaltypeSubindexdata");print("PROBE subjs",t[max(0,i-900):i+500].replace("\n"," ").replace("\r"," "))
def post(u,d):
    r=s.post("https://www.niftyindices.com/BackPage/"+u,data=d,headers=H,timeout=60);return r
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
