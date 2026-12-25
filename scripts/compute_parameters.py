#!/usr/bin/env python3
"""Daily risk parameters per scheme over the last 6 calendar months, from daily NAV in data/data.json.
Standard deviation  = sqrt( sum (Ri - mean)^2 / (N-1) ) * sqrt(252)
Downside deviation  = sqrt( sum min(0, Ri - T)^2 / N ) * sqrt(252)   (T = Rf/252 per day, all N periods in the denominator)
Sortino = (Rp - Rf) / downside deviation      Sharpe = (Rp - Rf) / standard deviation
Rp = mean daily return * 252 (annualised). Rf = repo rate + spread (data/params_config.json).
A scheme needs NAV from the start of the window (no history gap) to get a 6M figure; otherwise it is left blank.
Beta  = covariance(fund daily return, benchmark daily return) / variance(benchmark daily return)
Alpha = (Rp - Rf) - Beta x (Rb - Rf), annualised (Jensen's alpha); Rp, Rb = mean daily return x 252
R-squared = (correlation of the two daily return series)^2 x 100
Benchmark = the scheme's own declared index where we have one (type "Official"); otherwise the nearest rebuilt composite we show on the site (type "Derived reference"); otherwise blank."""
import json, math, re, os, datetime as D, sys
MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
ANN=252
def pdate(s):
    d,m,y=s.split('-'); return D.date(int(y),MON.index(m)+1,int(d))
def minus_months(d,n):
    y,m=d.year,d.month-n
    while m<1: m+=12; y-=1
    import calendar
    return D.date(y,m,min(d.day,calendar.monthrange(y,m)[1]))
def skey(n):
    n=str(n or '').lower()
    n=re.sub(r'ex[\s-]*top[\s-]*100','extop100',n); n=re.sub(r'active asset allocator','aaa',n)
    n=re.sub(r'regularplan','regular plan',n); n=re.sub(r'long[\s-]*short','',n)
    n=re.sub(r'\b(fund|sif|regular|direct|plan|growth|option|idcw|payout|dividend)\b',' ',n)
    return re.sub(r'[^a-z0-9]+',' ',n).strip()
def load_bm(data):
    here=os.path.dirname(os.path.abspath(__file__)); root=os.path.join(here,'..')
    ser={}
    try:
        b=json.load(open(os.path.join(root,'data/benchmarks.json')))['series']
        for k,v in b.items(): ser[k.upper()]={pdate2(d):x for d,x in v.items()}
    except Exception: pass
    try:
        sys.path.insert(0,here); import derived_rows
        cols,rows=derived_rows.load(root,data)
        for i,c in enumerate(cols[1:],1): ser[c.upper()]={pdate2(r[0]):r[i] for r in rows if r[i] is not None}
    except Exception: pass
    try: sheet=json.load(open(os.path.join(root,'data/scheme_benchmarks.json')))
    except Exception: sheet={}
    try: dflt=json.load(open(os.path.join(root,'data/scheme_benchmarks_default.json')))
    except Exception: dflt={}
    st=data['sheets'].get('Scheme Benchmarks')
    if st: sheet={r[0]:(r[4] if len(r)>4 else '') for r in st[1:] if r and r[0]}
    return ser,{skey(k):(v or '').strip() for k,v in sheet.items()},dflt
def load_hol():
    """NSE weekday holidays from data/holidays.json (official yearly circulars)."""
    here=os.path.dirname(os.path.abspath(__file__))
    try: return {pdate2(x) for x in json.load(open(os.path.join(here,'..','data/holidays.json')))['days']}
    except Exception: return set()
def pdate2(s): y,m,d=s.split('-'); return D.date(int(y),int(m),int(d))
def pick_bm(name,ser,sheet,dflt):
    k=skey(name); off=sheet.get(k,'')
    if off:
        nm=re.sub(r'\s+TRI$','',off.strip(),flags=re.I).upper()
        if nm in ser: return nm,'Official',off
        return None,'',off
    der=dflt.get(k,'')
    if der and der.upper() in ser: return der.upper(),'Derived reference',der
    return None,'',''
def last_on(sr,dates,d):
    # last available index value on or before d
    import bisect
    i=bisect.bisect_right(dates,d)-1
    return sr[dates[i]] if i>=0 else None
def reg(ser_pts,bm,rf):
    # ser_pts: [(date,nav)] from window base; bm: dict date->value
    ds=sorted(bm); fr=[];br=[]
    for i in range(1,len(ser_pts)):
        a=last_on(bm,ds,ser_pts[i-1][0]); b=last_on(bm,ds,ser_pts[i][0])
        if a is None or b is None or ser_pts[i-1][0]<ds[0]: return None
        fr.append(ser_pts[i][1]/ser_pts[i-1][1]-1); br.append(b/a-1)
    n=len(fr)
    if n<30: return None
    mf=sum(fr)/n; mb=sum(br)/n
    cov=sum((x-mf)*(y-mb) for x,y in zip(fr,br))/(n-1); vb=sum((y-mb)**2 for y in br)/(n-1); vf=sum((x-mf)**2 for x in fr)/(n-1)
    if vb<=0 or vf<=0: return None
    beta=cov/vb; r2=(cov*cov)/(vb*vf)
    rp=mf*ANN; rbm=mb*ANN
    alpha=(rp-rf/100)-beta*(rbm-rf/100)
    return {'beta':round(beta,2),'alpha':round(alpha*100,2),'r2':round(r2*100,1),'bn':n}
def build(data, cfg):
    sh=data['sheets']; series={}
    for k,t in sh.items():
        if not k.startswith('NAV ') or not t: continue
        dates=[pdate(x) if x else None for x in t[0][4:]]
        for row in t[1:]:
            sid=row[0]
            if not sid: continue
            for dt,v in zip(dates,row[4:]):
                if dt and v not in ('',None):
                    try: series.setdefault(sid,{})[dt]=float(v)
                    except ValueError: pass
    hol=load_hol(); trading=lambda d: d.weekday()<5 and d not in hol
    # last date with a fresh NAV: a holiday or weekend copy of the previous NAV never moves the "as on" date
    fresh=set()
    for s in series.values():
        prev=None
        for d,v in sorted(s.items()):
            if trading(d) or v!=prev: fresh.add(d)
            prev=v
    end=max(fresh)
    for s in series.values():
        for d in [x for x in s if x>end]: del s[d]
    start=minus_months(end,6)
    rf=cfg['repo_rate']+cfg['spread']; rf_d=rf/100/ANN
    out={}
    bser,bsheet,bdef=load_bm(data)
    meta={r[0]:(r[1],r[2]) for r in sh['Returns'][1:]}
    for sid,s in series.items():
        pts=sorted(s.items())
        first=pts[0][0]
        # weekend and NSE holiday rows that only repeat the previous NAV are not trading days
        ser=[]
        for d,v in pts:
            if d<start: 
                continue
            if ser and v==ser[-1][1] and not trading(d): continue
            ser.append((d,v))
        base=[(d,v) for d,v in pts if d<=start]
        rec={'name':meta.get(sid,('',''))[0],'from':None,'n':0,'sd':None,'dd':None,'sortino':None,'sharpe':None,'ret':None,'beta':None,'alpha':None,'r2':None,'bm':'','bmt':''}
        if not base or (end-start).days<150 or not ser:
            out[sid]=rec; continue
        ser=[base[-1]]+[x for x in ser if x[0]>base[-1][0]]
        if len(ser)<30: out[sid]=rec; continue
        r=[ser[i][1]/ser[i-1][1]-1 for i in range(1,len(ser))]; n=len(r)
        mean=sum(r)/n
        sd=math.sqrt(sum((x-mean)**2 for x in r)/(n-1))*math.sqrt(ANN)
        dd=math.sqrt(sum(min(0,x-rf_d)**2 for x in r)/n)*math.sqrt(ANN)
        rp=mean*ANN
        rec.update(**{'from':ser[0][0].isoformat(),'n':n,'ret':round(rp*100,2),
          'sd':round(sd*100,2),'dd':round(dd*100,2),
          'sortino':round((rp-rf/100)/dd,2) if dd>0 else None,
          'sharpe':round((rp-rf/100)/sd,2) if sd>0 else None})
        bk,bt,bl=pick_bm(rec['name'],bser,bsheet,bdef)
        if bk:
            g=reg(ser,bser[bk],rf)
            if g: rec.update(beta=g['beta'],alpha=g['alpha'],r2=g['r2'],bm=bl,bmt=bt)
        out[sid]=rec
    return {'asof':end.isoformat(),'window_from':start.isoformat(),'period':'6M','trading_days_per_year':ANN,
            'repo_rate':cfg['repo_rate'],'spread':cfg['spread'],'rf':rf,'funds':out}
def load_data():
    """data.json now holds only the daily tabs. The monthly tabs are in slow.json and each NAV month is data/nav/YYYY-MM.json.
    Put them back together; a tab already in data.json wins, so the older single-file format still works."""
    import glob
    d=json.load(open('data/data.json')); sh=d.setdefault('sheets',{})
    try:
        for k,v in (json.load(open('data/slow.json')).get('sheets') or {}).items(): sh.setdefault(k,v)
    except FileNotFoundError: pass
    for p in sorted(glob.glob('data/nav/*.json')):
        j=json.load(open(p))
        if j.get('tab') and j.get('values'): sh.setdefault(j['tab'],j['values'])
    return d
if __name__=='__main__':
    data=load_data(); cfg=json.load(open('data/params_config.json'))
    res=build(data,cfg)
    res['updated']=D.datetime.now(D.timezone.utc).strftime('%Y-%m-%d')
    json.dump(res,open('data/parameters.json','w'),separators=(',',':'),ensure_ascii=False)
    ok=[v for v in res['funds'].values() if v['sd'] is not None]
    print('beta values',sum(1 for v in res['funds'].values() if v.get('beta') is not None),'asof',res['asof'],'window from',res['window_from'],'rf',res['rf'],'funds',len(res['funds']),'with 6M values',len(ok))
