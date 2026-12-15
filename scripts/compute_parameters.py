#!/usr/bin/env python3
"""Daily risk parameters per scheme over the last 6 calendar months, from daily NAV in data/data.json.
Standard deviation  = sqrt( sum (Ri - mean)^2 / (N-1) ) * sqrt(252)
Downside deviation  = sqrt( sum min(0, Ri - T)^2 / N ) * sqrt(252)   (T = Rf/252 per day, all N periods in the denominator)
Sortino = (Rp - Rf) / downside deviation      Sharpe = (Rp - Rf) / standard deviation
Rp = mean daily return * 252 (annualised). Rf = repo rate + spread (data/params_config.json).
A scheme needs NAV from the start of the window (no history gap) to get a 6M figure; otherwise it is left blank."""
import json, math, datetime as D, sys
MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
ANN=252
def pdate(s):
    d,m,y=s.split('-'); return D.date(int(y),MON.index(m)+1,int(d))
def minus_months(d,n):
    y,m=d.year,d.month-n
    while m<1: m+=12; y-=1
    import calendar
    return D.date(y,m,min(d.day,calendar.monthrange(y,m)[1]))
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
    alld=sorted({d for s in series.values() for d in s}); end=alld[-1]
    start=minus_months(end,6)
    rf=cfg['repo_rate']+cfg['spread']; rf_d=rf/100/ANN
    out={}
    meta={r[0]:(r[1],r[2]) for r in sh['Returns'][1:]}
    for sid,s in series.items():
        pts=sorted(s.items())
        first=pts[0][0]
        # weekend rows that only repeat the previous NAV are not trading days
        ser=[]
        for d,v in pts:
            if d<start: 
                continue
            if ser and v==ser[-1][1] and d.weekday()>=5: continue
            ser.append((d,v))
        base=[(d,v) for d,v in pts if d<=start]
        rec={'name':meta.get(sid,('',''))[0],'from':None,'n':0,'sd':None,'dd':None,'sortino':None,'sharpe':None,'ret':None}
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
        out[sid]=rec
    return {'asof':end.isoformat(),'window_from':start.isoformat(),'period':'6M','trading_days_per_year':ANN,
            'repo_rate':cfg['repo_rate'],'spread':cfg['spread'],'rf':rf,'funds':out}
if __name__=='__main__':
    data=json.load(open('data/data.json')); cfg=json.load(open('data/params_config.json'))
    res=build(data,cfg)
    res['updated']=D.datetime.now(D.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    json.dump(res,open('data/parameters.json','w'),separators=(',',':'),ensure_ascii=False)
    ok=[v for v in res['funds'].values() if v['sd'] is not None]
    print('asof',res['asof'],'window from',res['window_from'],'rf',res['rf'],'funds',len(res['funds']),'with 6M values',len(ok))
