#!/usr/bin/env python3
"""Copy index.html into 404.html and every route folder, keeping each route's own <head> (title, description, canonical).
Run after every edit of index.html:  python3 scripts/sync_routes.py"""
import os
ROUTES=['feedback','find-my-sif','home','is-sif-for-me','ranking','screener','compare','sif-labs','fall-cushion','pain-meter','fund-personality','sif-news','nfo','what-if','live-strategies','fund-houses']
def split(t):
    i=t.index('<meta name="theme-color"'); i=t.index('\n',i)+1; return t[:i],t[i:]
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
idx=open(os.path.join(root,'index.html')).read(); body=split(idx)[1]
open(os.path.join(root,'404.html'),'w').write(idx)
for d in ROUTES:
    f=os.path.join(root,d,'index.html'); head=split(open(f).read())[0]; open(f,'w').write(head+body)
print('synced',len(ROUTES),'routes')
# fund pages and the /funds/ hub reuse the same shell, so rebuild them here too
import subprocess, sys
subprocess.check_call([sys.executable, os.path.join(root, 'scripts', 'build_fund_pages.py')])
