#!/usr/bin/env python3
"""Build data/alerts.json: the dated list of changes read by the "Since your last visit" box and by phone alerts.
Everything comes from files already on the site; nothing is typed here. Kinds:
  new   first NAV of a SIF appeared (data.json, Returns tab)
  nfo   an NFO closes within 2 days (nfo.json, only when the date comes from the fund house, never from news reports)
  rank  a new month's quartiles are out; q holds "from,to" for each plan whose quartile changed (slow.json, Ranking tab)
  fact  the factsheet reader recorded a change in risk band, benchmark, manager or cost (factsheet.json, chg)
"d" is the day this list first showed the change. An id already in the file keeps its day. Kept for 120 days.
The file has no build time, so a day without changes makes no commit."""
import json, os, re, sys, hashlib, datetime as dt
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_fund_pages as B

ROOT = B.ROOT
OUT = os.path.join(ROOT, "data", "alerts.json")
TODAY = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=5, minutes=30)).date()
MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()


def J(p):
    with open(os.path.join(ROOT, "data", p), encoding="utf-8") as f:
        return json.load(f)


def build(today=TODAY, old=None):
    first_run = old is None
    known = {e["id"]: e for e in (old or [])}
    out = []

    def add(id_, k, sids, t, u, day=None, **more):
        d = known[id_]["d"] if id_ in known else (day if first_run and day else today).isoformat()
        out.append(dict(id=id_, d=d, k=k, s=sorted(sids), t=t, u=u, **more))

    data = J("data.json")["sheets"]["Returns"]
    h = data[0]
    first = {r[0]: r[h.index("First NAV Date")] for r in data[1:]}
    by, funds = {}, B.load()[1]
    for f in funds:
        sids = [r[0] for r in f["pl"].values()]
        for s in sids:
            by[s] = f
        ds = [dt.datetime.strptime(first[s], "%d-%b-%Y").date() for s in sids if first.get(s)]
        if ds and (today - min(ds)).days <= 30:
            add("new|" + f["slug"], "new", sids, "New SIF: " + f["name"], "/fund/%s/" % f["slug"], min(ds) + dt.timedelta(days=1))

    try:
        nfos = J("nfo.json")["nfos"]
    except Exception:
        nfos = []
    for n in nfos:
        if n.get("secondary") or not n.get("closes"):
            continue
        c = dt.date.fromisoformat(n["closes"])
        if 0 <= (c - today).days <= 2:
            add("nfo|%s|%s" % (B.slugify(n["name"]), n["closes"]), "nfo", [], "NFO closes on %d %s: %s" % (c.day, MON[c.month - 1], n["name"]), "/nfo/", c=n["closes"])

    slow = J("slow.json")
    R = slow.get("sheets", slow)["Ranking"]
    ix = {x: i for i, x in enumerate(R[0])}
    q = {}
    for r in R[1:]:
        v = r[ix["Quartile"]]
        if re.fullmatch(r"Q[1-4]", v):
            q.setdefault(r[ix["Month"]], {})[r[0]] = v
    ms = sorted(q)
    if len(ms) > 1:
        a, b = ms[-2], ms[-1]
        y, m = map(int, b.split("-"))
        nextm = dt.date(y + m // 12, m % 12 + 1, 1)
        if nextm <= today and (int(a[:4]) * 12 + int(a[5:]) + 1 == y * 12 + m):
            ch = {s: [q[a][s], q[b][s]] for s in q[b] if s in q[a] and q[a][s] != q[b][s]}
            names = {s: by[s]["name"] for s in ch if s in by}
            add("rank|" + b, "rank", list(ch), "%s %d quartile ranks are out" % (MON[m - 1], y), "/performance/", nextm, q=ch, n=names, m=b)

    LAB = (("risk band", "Risk band"), ("benchmark", "Benchmark"), ("fund manager", "Fund manager"), ("expense ratio", "Expense ratio"), ("exit load", "Exit load"))
    grp = {}
    for s, f in J("factsheet.json")["funds"].items():
        for part in (f.get("chg") or "").split(" | "):
            part = part.strip()
            m = re.match(r"([A-Za-z ]+):\s*(.+?)\s*->\s*(.+)$", part)
            lab = m and dict(LAB).get(m.group(1).strip().lower())
            if lab and s in by:
                grp.setdefault((by[s]["slug"], lab, m.group(2), m.group(3)), []).append(s)
    for (slug, lab, was, now), sids in sorted(grp.items()):
        now = re.sub(r"\s*\([^()]*\)\s*$", "", now)
        key = hashlib.sha1("|".join((slug, lab, was, now)).encode()).hexdigest()[:8]
        f = by[sids[0]]
        add("fact|%s|%s" % (slug, key), "fact", sids, "%s: %s changed" % (f["name"], lab.lower()), "/fund/%s/" % slug, dt.date(2026, 12, 18), b="%s: %s to %s" % (lab, was[:70], now[:70]))

    have = {e["id"] for e in out}
    out += [e for i, e in known.items() if i not in have]
    cut = (today - dt.timedelta(days=120)).isoformat()
    out = [e for e in out if e["d"] >= cut]
    out.sort(key=lambda e: (e["d"], e["id"]), reverse=True)
    return out


if __name__ == "__main__":
    old = None
    if os.path.exists(OUT):
        with open(OUT, encoding="utf-8") as f:
            old = json.load(f)["events"]
    ev = build(old=old)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write('{"events":[\n' + ",\n".join(json.dumps(e, ensure_ascii=False, separators=(",", ":")) for e in ev) + "\n]}\n")
    print(len(ev), "changes ->", OUT)
