import re,requests,json
s=requests.Session();s.headers["User-Agent"]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"
P="https://www.niftyindices.com/reports/historical-data"
pg=s.get(P,timeout=30).text
print("PROBE len",len(pg))
for m in re.finditer(r'<select[^>]*>',pg):print("PROBE select",m.group(0)[:200])
srcs=re.findall(r'<script[^>]+src="([^"]+)"',pg);print("PROBE scripts",srcs[:40])
for m in re.finditer(r'(?i)(getindex|indexlist|getIndexName|Backpage[^"\']{0,60})',pg):print("PROBE ref",m.group(0)[:100])
for src in srcs:
    if 'niftyindices' in src or src.startswith('/'):
        u=src if src.startswith('http') else 'https://www.niftyindices.com'+src
        try:
            t=s.get(u,timeout=30).text
            for m in re.finditer(r'(?i)(getHistoricaldata\w*|getTotalReturn\w*|getIndex\w*|getindex\w*|BackPage[./]\w+)',t):print("PROBE js",u.split('/')[-1],m.group(0))
        except Exception as e:print("PROBE err",u,e)
