#!/usr/bin/env python3
"""Data freshness check for SIF Radar. Exits with code 1 (so the GitHub job fails and you get an email) when any data file is stale.

Rules (India time). Holidays come from the official NSE list in data/holidays.json:
- 2 or more trading days have passed since the NAV date (one waiting day is normal), or it is older than the latest benchmark date.
- From 20 December: the NSE holiday list has no dates for the next year.
- Benchmark values older than 4 days.
- News file not rebuilt for 2 days.
- data.json not rebuilt for 30 hours.
- Risk parameters or MIXLAB data older than the NAV date in data.json 4 hours after it was published
  (a later date is fine: the daily tab carries Friday's NAV into weekend rows).
Writes health_report.md for the job summary and the alert issue."""
import json, os, sys, datetime as dt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
now = dt.datetime.now(IST)
today = now.date()
problems, ok = [], []

def load(p):
    with open(os.path.join(ROOT, p)) as f:
        return json.load(f)

def iso_ts(s):
    s = str(s).replace('Z', '+00:00').replace(' UTC', '+00:00')
    try:
        t = dt.datetime.fromisoformat(s)
    except ValueError:
        t = dt.datetime.strptime(s[:16], '%Y-%m-%d %H:%M').replace(tzinfo=dt.timezone.utc)
    if t.tzinfo is None:
        t = t.replace(tzinfo=dt.timezone.utc)
    return t.astimezone(IST)

def check(cond, good, bad):
    (ok if cond else problems).append(good if cond else bad)

d = load('data/data.json')
nav = dt.datetime.strptime(d['meta']['navDate'], '%d-%b-%Y').date()
built = iso_ts(d['meta']['builtAt'])
b = load('data/benchmarks.json')
def last_date(v):
    if isinstance(v, dict):
        return max(v)
    return max(str(x[0]) for x in v)
bm_last = dt.date.fromisoformat(str(max(last_date(v) for v in b['series'].values() if v))[:10])
news = iso_ts(load('data/news.json')['builtAt'])
par = dt.date.fromisoformat(load('data/parameters.json')['asof'])
try:
    mix = dt.date.fromisoformat(load('data/mixlab.json')['asof'])
except Exception:
    mix = None

hol = set(load('data/holidays.json')['days'])
def missed(a):   # trading days after a and before today
    return sum(1 for i in range(1, (today - a).days) if (a + dt.timedelta(i)).weekday() < 5 and (a + dt.timedelta(i)).isoformat() not in hol)
check(missed(nav) < 2, f'NAV date {nav} is current.', f'NAV date is {nav}: {missed(nav)} trading days have passed since then.')
need = today.year + (1 if (today.month, today.day) >= (12, 20) else 0)
check(any(x.startswith(str(need)) for x in hol), f'NSE holiday list covers {need}.', f'NSE holiday list has no dates for {need}: add them to the Holidays tab and data/holidays.json from the NSE circular.')
check(nav >= bm_last, 'NAV is not behind the benchmarks.', f'NAV ({nav}) is behind the benchmark values ({bm_last}): the NAV pull may have failed.')
check((today - bm_last).days <= 4, f'Benchmarks to {bm_last}.', f'Benchmark values stop at {bm_last}, {(today - bm_last).days} days old: the niftyindices fetch may be failing.')
check((now - news).total_seconds() < 2 * 86400, f'News rebuilt {news:%d %b %H:%M} IST.', f'News file not rebuilt since {news:%d %b %Y %H:%M} IST.')
check((now - built).total_seconds() < 30 * 3600, f'data.json built {built:%d %b %H:%M} IST.', f'data.json not rebuilt since {built:%d %b %Y %H:%M} IST: the Apps Script publish may have stopped (trigger or GitHub token).')
fresh = (now - built).total_seconds() < 4 * 3600   # the parameters job runs a few hours after each publish
check(par >= nav or fresh, f'Risk parameters on {par}.', f'Risk parameters are for {par}, NAV is for {nav}, 4+ hours after the publish.')
check((mix is not None and mix >= nav) or fresh, f'MIXLAB data on {mix}.', f'MIXLAB data is for {mix}, NAV is for {nav}, 4+ hours after the publish.')

# Regular and Direct twins: every strategy must have both plans, both with a NAV on the same date.
import re
def pkey(n):
    return re.sub(r'[^a-z0-9]+', '', re.sub(r'direct|regular|plan|growth|option', '', n.lower()))
ret = d['sheets'].get('Returns', [])[1:]
pairs = {}
for r in ret:
    nm = str(r[1])
    if 'growth' not in nm.lower():
        continue
    pl = 'Direct' if 'direct' in nm.lower() else 'Regular'
    pairs.setdefault(pkey(nm), {})[pl] = (nm, str(r[4] or ''), str(r[5] or ''))
twin_bad = []
for k, v in pairs.items():
    if len(v) < 2:
        have = re.sub(r'\s*-?\s*(Regular|Direct)?\s*(Plan)?\s*-?\s*Growth.*$', '', next(iter(v.values()))[0], flags=re.I)
        twin_bad.append(f"{have}: the {'Direct' if 'Regular' in v else 'Regular'} plan is missing")
        continue
    (rn, rd, rv), (dn, dd, dv) = v['Regular'], v['Direct']
    if bool(rv) != bool(dv):
        twin_bad.append(f"{(rn if rv else dn)}: NAV on one plan only")
    elif rd != dd:
        twin_bad.append(f"{re.sub(r'\s*-?\s*(Regular|Direct)?\s*(Plan)?\s*-?\s*Growth.*$', '', rn, flags=re.I)}: Regular NAV is {rd or 'blank'}, Direct NAV is {dd or 'blank'}")
check(not twin_bad, f'All {len(pairs)} strategies have Regular and Direct NAVs on the same date.',
      'Regular/Direct mismatch for ' + str(len(twin_bad)) + ' strategies: ' + '; '.join(twin_bad[:8]) + ('; ...' if len(twin_bad) > 8 else ''))

lines = ['# SIF Radar data check, ' + now.strftime('%d %b %Y %H:%M IST'), '']
if problems:
    lines += ['## Needs attention', ''] + ['- ' + p for p in problems] + ['']
lines += ['## OK', ''] + ['- ' + o for o in ok]
report = '\n'.join(lines) + '\n'
open(os.path.join(ROOT, 'health_report.md'), 'w').write(report)
print(report)
sys.exit(1 if problems else 0)
