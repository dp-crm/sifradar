import requests,re
h={"User-Agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"}
for u in ("https://www.niftyindices.com/Daily_Snapshot/ind_close_all_15122026.csv","https://niftyindices.com/Daily_Snapshot/ind_close_all_15122026.csv","https://archives.nseindia.com/content/indices/ind_close_all_15122026.csv"):
    try:
        r=requests.get(u,headers=h,timeout=60);t=r.text
        print("PROBE file",u,r.status_code,len(t),t[:200].replace("\n"," | "))
        for l in t.splitlines():
            if re.search("hybrid|NIFTY 50,|Nifty 50,",l,re.I):print("PROBE row",l[:300])
    except Exception as e:print("PROBE err",u,e)
