import json,sys,collections,re
rows=[]
import glob,os
OUT=os.environ.get('AUDIT_OUT','/tmp/sifradar_audit')
for f in sorted(glob.glob(OUT+'/*.json')):rows+=json.load(open(f))
agg=collections.defaultdict(lambda:collections.defaultdict(set))
def add(t,sig,r):agg[t][sig].add((r['profile'],r['route']))
for r in rows:
    if r.get('error'):add('ERROR',r['error'][:90],r);continue
    if r['route']=='_errors':
        for e in r['errs']:add('JS',e,r)
        for e in r['bad']:add('HTTP',e,r)
        continue
    if r['docOverflow']>1:add('DOC H-SCROLL',str(r['docOverflow'])+'px',r)
    for o in r['over']:add('OFF-SCREEN',re.sub(r' -?\d+\.\.\d+','',o),r)
    for o in r['clip']:
        if re.search(r'>1 "',o):continue
        add('CLIPPED',re.sub(r'\d+>\d+','',o),r)
    for o in r['fixedOverlap']:
        if o=='div#chatDock x button#chatFab':continue
        add('FIXED OVERLAP',o,r)
    if r.get('brandClip',0)>1:add('BRAND CLIP','px',r)
    for o in r['brokenImg']:add('BROKEN IMG',o,r)
    for o in r['tap']:add('TAP<32',re.sub(r' \d+x\d+','',o),r)
    for o in r['small']:
        if 'stD' in o or 'stU' in o:continue
        add('FONT<10',re.sub(r'"[^"]*"','',o),r)
for t,d in agg.items():
    print("==",t)
    for sig,s in sorted(d.items(),key=lambda x:-len(x[1]))[:12]:
        profs=sorted({p for p,_ in s});routes=sorted({q for _,q in s})
        print("  %-55s %3d hits | %s | %s"%(sig[:55],len(s),",".join(p.replace('iPhone','iP') for p in profs)[:60],",".join(routes)[:70]))
