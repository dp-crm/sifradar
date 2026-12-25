#!/usr/bin/env python3
"""Builds data/mixlab.json for the MIXLAB page (/mixlab/): every scheme NAV on one date axis, benchmark values, factsheet facts and the risk-free rate.
Source files only (data/data.json, data/nav/*.json, data/derived.json, data/factsheet.json, data/params_config.json). Run daily after the data publish."""
import json,glob,re,datetime as D
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R=ROOT+'/data/'
mon={m:i+1 for i,m in enumerate('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split())}
def iso(s):
    d,m,y=s.split('-'); return '%s-%02d-%02d'%(y,mon[m],int(d))
nav={};alld=set()
for f in sorted(glob.glob(R+'nav/*.json')):
    v=json.load(open(f))['values'];h=v[0]
    for r in v[1:]:
        for dt,x in zip(h[4:],r[4:]):
            if x in ('',None): continue
            try: val=float(x)
            except: continue
            nav.setdefault(r[0],{})[iso(dt)]=val; alld.add(iso(dt))
dates=sorted(alld)
ret=json.load(open(R+'data.json'))['sheets']['Returns']
H=ret[0];info={r[0]:dict(zip(H,r)) for r in ret[1:]}
fs=json.load(open(R+'factsheet.json'))
def short(n):
    s=n
    s=re.sub(r'\b(Direct|Regular)\b\s*(Plan)?','',s,flags=re.I)
    s=re.sub(r'\bGrowth\b\s*(Option)?','',s,flags=re.I)
    s=re.sub(r'Regular\s*Plan','',s,flags=re.I)
    s=re.sub(r'\bPlan\b','',s,flags=re.I)
    s=re.sub(r'Ex-\s+Top','Ex-Top',s)
    s=re.sub(r'(Fund)\s*-\s*$',r'\1',s)
    s=re.sub(r'\s*[-–]\s*(?=[-–]|$)','',s)
    s=re.sub(r'\s*-\s*$','',s); s=re.sub(r'(\s*-\s*)+$','',s.strip())
    s=re.sub(r'\s+',' ',s).strip(' -')
    s=re.sub(r'Long[ -]*Short','Long-Short',s,flags=re.I)
    s=re.sub(r'\s*-\s*',' ',s) if False else s
    return s
schemes=[]
for sid,i in info.items():
    if sid not in nav: continue
    nm=i['Scheme Name']; plan='Direct' if re.search('direct',nm,re.I) else 'Regular'
    arr=[nav[sid].get(d) for d in dates]
    pts=sum(1 for a in arr if a is not None)
    first=next(d for d,a in zip(dates,arr) if a is not None)
    cat=i['Category'].split(' - ')[-1] if ' - ' in i['Category'] else i['Category']
    top=i['Category'].split(' - ')[0]
    schemes.append(dict(id=sid,name=short(nm),full=nm,amc=i['SIF Name'],cat=cat,type=top.replace(' Investment Strategies',''),plan=plan,first=first,n=pts,navs=arr))
bt=json.load(open(R+'data.json'))['sheets']['Benchmark NAV'];bh=bt[0]
bm={}
rows={r[0]:r for r in bt[1:]}
for j,name in enumerate(bh[1:],1):
    bm[name]=[ (float(rows[d][j]) if d in rows and rows[d][j] not in ('',None) else None) for d in dates]
import sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import derived_rows
dc,_dr=derived_rows.load(ROOT);drows={r[0]:r for r in _dr}
for j,name in enumerate(dc[1:],1):
    bm[name]=[ (float(drows[d][j]) if d in drows and drows[d][j] not in ('',None) else None) for d in dates]
fx={}
for sid,f in fs['funds'].items():
    if sid in {s['id'] for s in schemes}:
        fx[sid]={k:f.get(k) for k in ('eq','debt','cash','lc','mc','sc','top','asOn','month','der') if f.get(k) is not None}
pa=json.load(open(R+'params_config.json'))
hol=[d for d in json.load(open(R+'holidays.json'))['days'] if d<=dates[-1]]   # NSE holidays: the page drops rows on these days that only repeat the previous NAV
real=[d for d in dates if D.date.fromisoformat(d).weekday()<5 and d not in hol]   # the date shown is the last trading day, not a copied row
out=dict(hol=hol,asof=real[-1],rf=pa['repo_rate']+pa['spread'],repo=pa['repo_rate'],spread=pa['spread'],repoAsOf=pa['repo_as_of'],dates=dates,schemes=schemes,bm=bm,fs=fx)
json.dump(out,open(R+'mixlab.json','w'),separators=(',',':'))
print('mixlab.json',os.path.getsize(R+'mixlab.json'),'bytes;',len(dates),'dates;',len(schemes),'schemes;',len(bm),'benchmarks')
