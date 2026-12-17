import re, json, requests, datetime as dt
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
PAGE="https://www.niftyindices.com/reports/historical-data"
s=requests.Session(); s.headers["User-Agent"]=UA; s.get(PAGE,timeout=30)
H={"X-Requested-With":"XMLHttpRequest","Referer":PAGE}
r=s.post("https://www.niftyindices.com/BackPage/gethistoricaltypedata1",headers=H,timeout=30); print("TYPES",r.text[:600])
for it in ("Multi Asset/Hybrid","HYBRID","Hybrid","Multi Asset","Fixed Income"):
  for grp in ("Multi Asset/Hybrid","HYBRID","Hybrid"):
    try:
        r=s.post("https://www.niftyindices.com/BackPage/gethistoricaltypeindexdata",data={"cinfo":json.dumps({"indextype":it,"indexgroup":grp})},headers=H,timeout=30)
        if len(r.text)>5: print("IDX",it,"|",grp,"|",r.text[:700]); 
    except Exception as e: print("IDXERR",it,grp,str(e)[:80])
