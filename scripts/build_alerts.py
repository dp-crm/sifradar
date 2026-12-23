#!/usr/bin/env python3
"""Build data/alerts.json: the dated list of changes read by the "Since your last visit" box and by phone alerts.
Everything comes from files already on the site; nothing is typed here. Kinds:
  new   first NAV of a SIF appeared (data.json, Returns tab)
  nfo   an NFO closes within 2 days (nfo.json, only when the date comes from the fund house, never from news reports)
  rank  a new month's quartiles are out; q holds "from,to" for each plan whose quartile changed (slow.json, Ranking tab)
  nav   a fund's Regular plan NAV moved 2% or more between its last two NAV dates (data.json, Returns tab)
  news  a news headline of the last 2 days names a SIF brand (news.json); concerns every live fund of that brand
  year  a live SIF has completed one year and its first 12-month return is out (data.json, Returns tab)
  report  the SIF Radar monthly report is on the site (reports.json; no file yet, so nothing is sent before the first one)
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

    # a big one-day move; the Regular plan decides, both plans are told
    MOVE, ODD = 2.0, 15.0            # above 15% in a day is more likely a wrong NAV than a real move: left out, for a person to check
    D = lambda x: dt.datetime.strptime(x, "%d-%b-%Y").date()
    rows = {r[0]: r for r in data[1:]}
    for f in funds:
        sids = [r[0] for r in f["pl"].values()]
        reg = [rows[s] for s in sids if s in rows and "direct" not in rows[s][1].lower()]
        if not reg:
            continue
        r = reg[0]
        try:
            v, d1, d0 = float(r[h.index("1 Day Return %")]), D(r[h.index("NAV Date")]), D(r[h.index("Previous NAV Date")])
        except ValueError:
            continue
        if MOVE <= abs(v) <= ODD and (today - d1).days <= 3 and (d1 - d0).days <= 5:
            add("nav|%s|%s" % (f["slug"], d1.isoformat()), "nav", sids, "%s: NAV %s %.1f%% on %d %s" % (f["name"], "rose" if v > 0 else "fell", abs(v), d1.day, MON[d1.month - 1]), "/fund/%s/" % f["slug"], b="Regular plan NAV \u20b9%s, against the NAV of %d %s." % (r[h.index("Latest NAV")], d0.day, MON[d0.month - 1]))

    # the first full year, told once, within 4 days of the date
    for f in funds:
        sids = [r[0] for r in f["pl"].values()]
        reg = [rows[s] for s in sids if s in rows and "direct" not in rows[s][1].lower()]
        try:
            r = reg[0]
            st, d1, y = D(r[h.index("First NAV Date")]), D(r[h.index("NAV Date")]), float(r[h.index("12 Month Return %")])
        except (IndexError, ValueError):
            continue
        on = st.replace(year=st.year + 1) if (st.month, st.day) != (2, 29) else dt.date(st.year + 1, 3, 1)
        if d1 >= on and 0 <= (today - on).days <= 4:
            add("year|" + f["slug"], "year", sids, f["name"] + " has completed one year", "/fund/%s/" % f["slug"], b="12-month return %+.1f%% to %d %s, Regular plan. Past returns do not indicate future returns." % (y, d1.day, MON[d1.month - 1]))

    # the monthly report, for every phone with a saved fund
    try:
        reps = J("reports.json")["reports"]
    except Exception:
        reps = []
    for p in reps:
        if 0 <= (today - dt.date.fromisoformat(p["d"])).days <= 3:
            add("report|" + p["m"], "report", list(by), "SIF Radar Monthly, %s, is out" % p["issue"], p["u"], b="Every SIF against its category average and benchmark.")

    # news about a brand: capital letters must match, so ordinary words such as "select" or "summit" do not count
    BR = {}
    for f in funds:
        for r in f["pl"].values():
            b = re.sub(r"\s+SIF$", "", rows[r[0]][2]) if r[0] in rows else ""
            if b:
                BR.setdefault({"SUMMIT": "Summit"}.get(b, b), []).append(r[0])
    try:
        news = J("news.json")["values"][1:]
    except Exception:
        news = []
    for r in news:
        try:
            if not 0 <= (today - dt.date.fromisoformat(r[0][:10])).days <= 1:
                continue
        except ValueError:
            continue
        hit = []
        for b, sids in BR.items():
            plain = b in ("Select", "Summit", "Apex", "Prism", "Platinum", "Titanium", "Magnum", "Infinity", "Eminence", "Sapphire")
            if re.search(r"(?<![\w-])" + re.escape(b) + (r"\s+(?:SIF|Equity|Hybrid|Active|Sector|Ex-Top|Long|Debt)\b" if plain else r"(?![\w-])"), r[2]):
                hit += sids
        if hit:
            u = (r[6] if len(r) > 6 else "") or r[2]
            add("news|" + hashlib.sha1(u.encode()).hexdigest()[:10], "news", hit, r[2][:110], "/sif-news/", b="News on a SIF brand you follow. Tap to read it.")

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
