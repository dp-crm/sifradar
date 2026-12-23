#!/usr/bin/env python3
"""Build one static, crawlable page per SIF (fund/<slug>/index.html), the /funds/ hub, and sitemap.xml.

Source: data/data.json -> 'Returns' tab only (already public NAV and returns). Nothing is estimated.
Run after the nightly data commit:  python3 scripts/build_fund_pages.py
Every page carries the real NAV, NAV date, returns, title, description and canonical in the served HTML,
so Google can read it without running the app. The interactive view stays at /home/?f=<id>&plan=<plan>.
"""
import json, os, re, html
from collections import defaultdict
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.sifradar.in"
OWNER = "Deep Pocket Fintech Pvt Ltd  |  ARN-281808"
DISC = "Past data only. Consult your Personal Finance Professional (PFP) before taking a decision."
# (column index in the Returns tab, label)
PERIODS = [(7, "1 Day"), (8, "1 Week"), (9, "1 Month"), (10, "3 Months"), (11, "6 Months"), (12, "12 Months"),
           (13, "2 Years (CAGR)"), (14, "3 Years (CAGR)"), (15, "4 Years (CAGR)"), (16, "5 Years (CAGR)"),
           (17, "7 Years (CAGR)"), (18, "10 Years (CAGR)")]
# Existing app routes, kept exactly as sync_routes.py lists them (sitemap order of the live file).
APP_ROUTES = ["home", "performance", "screener", "find-my-sif", "is-sif-for-me", "sif-news", "nfo", "live-strategies",
              "fund-houses", "industry-aum", "what-if", "compare", "feedback", "sif-labs", "fall-cushion", "pain-meter",
              "fund-personality", "mixlab"]


def esc(s):
    return html.escape(str(s), quote=True)


def clean_name(n):
    s = n
    s = re.sub(r"(?i)[\s\-]*\b(regular|direct)\s*plan\b", "", s)
    s = re.sub(r"(?i)[\s\-]*\b(regular|direct)\b", "", s)
    s = re.sub(r"(?i)[\s\-]*\bgrowth\b(\s+option)?", "", s)
    s = re.sub(r"(?i)[\s\-]*\boption\b", "", s)
    s = re.sub(r"(?i)[\s\-]*\bplan\b", "", s)
    s = re.sub(r"(?i)\bex-\s+top", "Ex-Top", s)
    s = re.sub(r"(?i)long\s*-\s*short", lambda m: "Long-Short" if "-" in m.group(0) else m.group(0), s)
    s = re.sub(r"\s+", " ", s).strip(" -")
    return s


def display_name(n, house):
    raw = n
    letters = re.sub(r"[^A-Za-z]", "", re.sub(r"(?i)\b(regular|direct|growth|option|plan)\b", "", raw))
    if letters.isupper():  # e.g. INFINITY HYBRID LONG-SHORT FUND
        raw = " ".join(w.capitalize() for w in raw.split(" "))
        raw = re.sub(r"(?i)long-short", "Long-Short", raw)
        first = house.replace(" SIF", "").strip()
        if raw.lower().startswith(first.lower()):
            raw = first + raw[len(first):]
    return re.sub(r"(?i)\bex-top\b", "Ex-Top", clean_name(raw))


def slugify(s):
    s = s.lower().replace("&", " and ")
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s


def brand_name(s):
    """Same rule as brNm() in index.src.html: "iSIF SIF" reads as iSIF, "SUMMIT SIF" as Summit SIF."""
    s = re.sub(r"(?i)(sif) SIF$", r"\1", s)
    return re.sub(r"^[A-Z]{4,}(?= )", lambda m: m.group(0).capitalize(), s)


def num(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return None


def fmt_pct(v):
    if v is None:
        return "–"
    return ("+" if v > 0 else ("−" if v < 0 else "")) + "%.2f%%" % abs(v)


def cls(v):
    return "pos" if v is not None and v > 0 else ("neg" if v is not None and v < 0 else "")


def fmt_nav(v):
    return "–" if v is None else "%.4f" % v


def short_cat(c):
    return c.split(" - ", 1)[1] if " - " in c else c


def style_group(c):
    return c.split(" - ", 1)[0] if " - " in c else ""


CSS = """
.fp{max-width:860px;margin:0 auto}
.fp nav.crumb{font-size:12px;color:var(--muted);margin:2px 0 12px}
.fp nav.crumb a{color:var(--muted)}
.fp h1{margin:var(--gap-top) 0 4px}
.fp h2{font-family:var(--font-editorial);font-weight:var(--w-med);color:var(--headline);font-size:var(--fs-h2);line-height:var(--lh-h2);margin:24px 0 8px}
.fp .sub{color:var(--muted);margin:0 0 14px}
.fp .cards{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.fp .cd{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:10px 12px}
.fp .cd small{display:block;font-size:11px;color:var(--muted)}
.fp .cd .v{font-size:17px;font-variant-numeric:tabular-nums}
.fp .tw{overflow-x:auto;border:1px solid var(--line);border-radius:10px}
.fp table{border-collapse:collapse;width:100%;font-size:12px}
.fp th,.fp td{padding:8px 10px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}
.fp th:first-child,.fp td:first-child{text-align:left}
.fp th{background:var(--soft);font-weight:700}
.fp tr:last-child td{border-bottom:0}
.fp td.n{font-variant-numeric:tabular-nums}
.fp .pos{color:var(--good)}.fp .neg{color:var(--bad)}
.fp .btns{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.fp .tw.hub td:first-child{white-space:normal;min-width:150px;max-width:300px;line-height:1.35}.fp h3{margin:16px 0 4px;font-size:var(--fs-h4)}
.fp ul.l{margin:6px 0 0;padding-left:18px}.fp ul.l li{margin:3px 0}
.fp .note{font-size:11px;color:var(--muted);margin:8px 0}
@media(min-width:600px){.fp .cards{grid-template-columns:repeat(4,1fr)}}
"""


def green(name):
    """One brand-green word in a fund headline: the word that says what the fund does."""
    m = re.search(r'\b(Hybrid|Equity|Sector|Asset|Debt)\b', name, re.I)
    if not m:
        return esc(name)
    return '%s<span class="hgr">%s</span>%s' % (esc(name[:m.start()]), esc(m.group(0)), esc(name[m.end():]))


def breadcrumb_ld(items):
    return ('<script type="application/ld+json">' + json.dumps({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(items)]
    }, ensure_ascii=False) + '</script>')


def load():
    d = json.load(open(os.path.join(ROOT, "data", "data.json"), encoding="utf-8"))
    rows = d["sheets"]["Returns"][1:]
    groups = defaultdict(dict)
    for r in rows:
        plan = "Direct" if re.search("direct", r[1], re.I) else "Regular"
        groups[(r[2], r[3])][plan] = r
    funds = []
    for (house, cat), pl in groups.items():
        if "Regular" not in pl or "Direct" not in pl:
            raise SystemExit("Missing a plan for %s / %s: %s" % (house, cat, list(pl)))
        name = display_name(pl["Regular"][1], house)
        funds.append({"house": house, "cat": cat, "name": name, "slug": slugify(name), "pl": pl})
    slugs = [f["slug"] for f in funds]
    dup = {s for s in slugs if slugs.count(s) > 1}
    if dup:
        raise SystemExit("Duplicate slugs: %s" % dup)
    funds.sort(key=lambda f: (f["cat"], f["house"].lower(), f["name"].lower()))
    return d["meta"], funds


def split_shell():
    """Slim shell shared with every other page: (head, body) from scripts/shell.py."""
    import sys
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import shell
    return shell.get_shell()


def fund_title(name):
    """Same rule as tabTitle() in index.src.html: what people type is "<fund> NAV". Long names drop the last words."""
    for tail in (" NAV today, returns and AUM | SIF Radar", " NAV, returns and AUM | SIF Radar", " NAV and returns | SIF Radar"):
        if len(name + tail) <= 70:
            return name + tail
    return name + " NAV | SIF Radar"


def extras():
    """Fund facts from the factsheet file and the fund house behind each SIF brand. Missing files only leave the section out."""
    try:
        fs = json.load(open(os.path.join(ROOT, "data", "factsheet.json"), encoding="utf-8"))["funds"]
        hs = json.load(open(os.path.join(ROOT, "data", "slow.json"), encoding="utf-8"))["sheets"]["SIF Houses"][1:]
        return fs, {x[0].strip(): x[1].strip() for x in hs if len(x) > 1 and x[1].strip()}
    except (OSError, KeyError, ValueError):
        return {}, {}


FS, AMC = extras()


def inr(v):
    s = str(int(round(v)))
    if len(s) <= 3:
        return s
    a, b = s[:-3], s[-3:]
    return re.sub(r"(?<=\d)(?=(\d\d)+$)", ",", a) + "," + b


def facts_html(f):
    a, b = FS.get(f["pl"]["Regular"][0]) or {}, FS.get(f["pl"]["Direct"][0]) or {}
    v = a or b
    rows = [("SIF brand", f["house"]), ("Mutual fund house", AMC.get(f["house"], "")), ("Category", short_cat(f["cat"])), ("Benchmark", v.get("bm"))]
    if v.get("aumCr") is not None:
        rows.append(("AUM", "₹%s Cr (%s factsheet)" % (inr(v["aumCr"]), v.get("month") or "latest")))
    if a.get("er") or b.get("er"):
        rows.append(("Expense ratio", "Regular %s, Direct %s" % (a.get("er") or "not printed", b.get("er") or "not printed")))
    rows += [("Risk band", v.get("band")), ("Start date", v.get("start")), ("Minimum investment", "₹10 lakh per PAN (SEBI rule)")]
    return ('<h2>Key facts</h2><div class="tw tx"><table><tbody>' + "".join('<tr><td>%s</td><td style="white-space:normal;text-align:left">%s</td></tr>' % (k, esc(x)) for k, x in rows if x)
            + '</tbody></table></div><p class="note">From the AMC factsheet and scheme documents.</p>')


def tab_rows(fname, tab):
    try:
        return json.load(open(os.path.join(ROOT, "data", fname), encoding="utf-8"))["sheets"][tab]
    except (OSError, KeyError, ValueError):
        return []


RANK, RISK = defaultdict(list), {}
for _r in tab_rows("slow.json", "Ranking")[1:]:   # Sd_Id, name, category, month, month-end NAV, return, rank, peers, quartile
    RANK[_r[0]].append(_r)
for _v in RANK.values():
    _v.sort(key=lambda r: r[3])
for _r in tab_rows("data.json", "Risk Metrics")[1:]:   # 7 volatility, 8 worst fall, 9 peak, 10 trough, 12 recovered, 13 best day, 14 worst day, 17 positive months
    RISK[_r[0]] = _r
QNAME = {"Q1": "top group (Q1)", "Q2": "upper-middle group (Q2)", "Q3": "lower-middle group (Q3)", "Q4": "bottom group (Q4)"}


def mon(k):
    return datetime.strptime(k, "%Y-%m").strftime("%b %Y")


def day(x):
    """'30 Nov 2026' only when the sheet holds a plain date."""
    return x if re.match(r"^\d{1,2} [A-Z][a-z]{2,8} \d{4}$", x or "") else ""


def nice_stock(n):
    if n.upper() != n:
        return n
    keep = {"ITC", "HDFC", "ICICI", "SBI", "LIC", "NTPC", "ONGC", "TCS", "HCL", "UPL", "MRF", "DLF", "JSW", "BSE", "NHPC", "NMDC", "GAIL", "ITD", "CG", "REC", "TVS", "ABB", "PI", "UTI", "BEML", "HPCL", "BPCL", "IRB", "JK", "KEI", "PNB", "IDFC", "AU", "RBL", "NLC", "SJVN", "CESC", "ACC", "GMR", "IDBI", "PB", "FSN", "MCX", "CDSL", "NSDL", "HFCL", "L&T", "M&M"}
    return " ".join(w if w in keep or not w.isalpha() else w.lower() if i and w in ("OF", "AND", "THE") else w.capitalize() for i, w in enumerate(n.split(" ")))


def aum_txt(v):
    return "₹%s crore" % inr(v["aumCr"])


def fund_qa(f, asof):
    """[(question, answer html)] from our own data files. A question is left out when its data is missing; nothing is estimated."""
    n, R, D = f["name"], f["pl"]["Regular"], f["pl"]["Direct"]
    a, b = FS.get(R[0]) or {}, FS.get(D[0]) or {}
    v, q = a or b, []
    N = esc(n)
    q.append(("What is the NAV of %s today?" % n, "<p>The latest NAV is ₹%s for the Regular plan and ₹%s for the Direct plan, both Growth option, dated %s.</p>" % (fmt_nav(num(R[5])), fmt_nav(num(D[5])), esc(R[4]))))
    per = [(lab.lower().replace(" (cagr)", " a year (CAGR)"), num(R[i])) for i, lab in PERIODS if i >= 9 and num(R[i]) is not None]
    since = num(R[20])
    if since is not None and R[19] and R[19] != R[4]:
        t = "<p>Regular plan, up to %s: " % esc(R[4]) + "".join("%s over %s, " % (fmt_pct(x), lab) for lab, x in per) + "%s%s since the first NAV on %s." % ("and " if per else "", fmt_pct(since), esc(R[19]))
        if num(D[20]) is not None:
            t += " The Direct plan is at %s since its first NAV." % fmt_pct(num(D[20]))
        q.append(("What returns has it given so far?", t + "</p>"))
    rk = [r for r in RANK.get(R[0], []) if num(r[5]) is not None][-12:]
    if rk:
        last = rk[-1]
        t = "<p>In %s the Regular plan returned %s" % (mon(last[3]), fmt_pct(num(last[5])))
        t += " and ranked %s of %s funds in its category, in the %s." % (esc(last[6]), esc(last[7]), QNAME[last[8]]) if last[6] and last[8] in QNAME else ". It has no rank for that month."
        t += '</p><div class="tw"><table><thead><tr><th>Month</th><th>Return</th><th>Rank</th><th>Quartile</th></tr></thead><tbody>'
        t += "".join('<tr><td>%s</td><td class="n %s">%s</td><td class="n">%s</td><td>%s</td></tr>' % (mon(r[3]), cls(num(r[5])), fmt_pct(num(r[5])), esc("%s of %s" % (r[6], r[7]) if r[6] else "–"), esc(r[8] or "–")) for r in reversed(rk))
        q.append(("How did it do month by month?", t + '</tbody></table></div><p>%sSee <a href="/performance/">all funds, month by month</a>.</p>' % ("" if all(r[6] for r in rk) else "–: too few funds to rank that month. ")))
    x = RISK.get(R[0]) or []
    if len(x) > 14 and num(x[8]) is not None:
        t = "<p>Its worst fall so far was %.2f%%, from %s to %s." % (abs(num(x[8])), esc(x[9]), esc(x[10])) if num(x[8]) < 0 and x[9] and x[10] else "<p>Its NAV has not fallen below an earlier peak so far."
        if num(x[8]) < 0 and x[12] in ("Yes", "No"):
            t += " It has %s." % ("since recovered to its earlier peak" if x[12] == "Yes" else "not yet returned to its earlier peak")
        if num(x[13]) is not None and num(x[14]) is not None:
            t += " Its best day was %s and its worst day %s." % (fmt_pct(num(x[13])), fmt_pct(num(x[14])))
        if num(x[7]) is not None:
            t += " Volatility is %.2f%% a year." % num(x[7])
        if re.match(r"^Level [1-5]$", v.get("band") or ""):
            t += " Risk band: %s of 5." % v["band"]
        q.append(("How much has it fallen, and how risky is it?", t + ' Regular plan, up to %s. A larger fall is always possible.</p>' % esc(x[5])))
    mix = [(lab, v[k]) for k, lab in (("eq", "equity"), ("debt", "debt"), ("com", "commodities"), ("cash", "cash and similar"), ("der", "derivatives (net)")) if v.get(k) is not None]
    cap = [(lab, v[k]) for k, lab in (("lc", "large cap"), ("mc", "mid cap"), ("sc", "small cap")) if v.get(k) is not None]
    if v.get("month") and (mix or v.get("top")):
        t = "<p>From the %s factsheet%s." % (esc(v["month"]), " (as on %s)" % day(v.get("asOn")) if day(v.get("asOn")) else "")
        if mix:
            t += " Asset mix: " + ", ".join("%s %s%%" % (lab, ("%.2f" % p).rstrip("0").rstrip(".").replace("-", "−")) for lab, p in mix) + "."
        if len(cap) == 3:
            t += " Shares by size: " + ", ".join("%s %s%%" % (lab, ("%.2f" % p).rstrip("0").rstrip(".")) for lab, p in cap) + "."
        t += "</p>"
        if v.get("top"):
            t += "<p>Largest shareholdings:</p><ol>" + "".join("<li>%s, %.2f%%</li>" % (esc(nice_stock(m)), p) for m, p in v["top"]) + "</ol>"
        q.append(("What does %s hold?" % n, t))
    if v.get("aumCr") is not None and v.get("month"):
        q.append(("What is its AUM?", "<p>%s in the %s factsheet. See <a href=\"/industry-aum/\">AUM of all fund houses</a>.</p>" % (aum_txt(v), esc(v["month"]))))
    if a.get("er") and b.get("er"):
        q.append(("What is the expense ratio?", "<p>Base expense ratio: %s for the Regular plan, %s for the Direct plan. The NAV is already after this cost. GST, STT and brokerage are not in this figure. See <a href=\"/sif-expense-ratio/\">the expense ratio of all SIFs</a>.</p>" % (esc(a["er"]), esc(b["er"]))))
    if v.get("mgr"):
        q.append(("Who manages the fund?", "<p>%s.</p>" % esc(v["mgr"].rstrip(". "))))
    t = "<p>₹10 lakh per PAN, counted across all strategies of the same SIF. Accredited investors are exempt."
    if v.get("sip") and "not stated" not in v["sip"]:
        t += " SIP: %s." % esc(v["sip"].rstrip(". "))
    q.append(("What is the minimum investment?", t + ' Read <a href="/learn/sif-minimum-investment-10-lakh/">how the ₹10 lakh rule works</a> and <a href="/learn/sif-taxation/">how SIFs are taxed</a>.</p>'))
    return q


def peer_table(f, funds):
    """The funds of the same category, by name. Facts side by side; no order of merit."""
    group = sorted([g for g in funds if g["cat"] == f["cat"]], key=lambda g: g["name"].lower())
    if len(group) < 2:
        return ""
    months = [(FS.get(g["pl"]["Regular"][0]) or {}).get("month") for g in group]
    main_m = max(set(m for m in months if m), key=months.count) if any(months) else ""
    h = '<h2>Compare with other %ss</h2><div class="tw hub" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table><thead><tr><th>Fund</th><th>NAV</th><th>1 month</th><th>3 months</th><th>6 months</th><th>AUM (₹ Cr)</th><th>Expense ratio</th></tr></thead><tbody>' % esc(short_cat(f["cat"]))
    for g in group:
        r = g["pl"]["Regular"]
        v = FS.get(r[0]) or {}
        me = g["slug"] == f["slug"]
        aum = "–" if v.get("aumCr") is None else inr(v["aumCr"]) + ("" if v.get("month") == main_m else "<br><small>%s</small>" % esc(v.get("month") or ""))
        h += '<tr><td>%s%s</td><td class="n">%s</td>' % ("<b>%s</b>" % esc(g["name"]) if me else '<a href="/fund/%s/">%s</a>' % (g["slug"], esc(g["name"])), "" if r[4] == f["pl"]["Regular"][4] else "<br><small>NAV of %s</small>" % esc(r[4]), fmt_nav(num(r[5])))
        h += "".join('<td class="n %s">%s</td>' % (cls(num(r[i])), fmt_pct(num(r[i]))) for i in (9, 10, 11)) + '<td class="n">%s</td><td class="n">%s</td></tr>' % (aum, esc(v.get("er") or "–"))
    return h + '</tbody></table></div><p class="note">Regular plan. Listed by name, not by merit.%s Base expense ratio. –: not available yet.</p>' % (" AUM: %s, unless marked." % esc(main_m) if main_m else "")


def make_head(head, title, desc, url, ld):
    def sub(pat, rep):
        nonlocal head
        head, n = re.subn(pat, lambda m: rep, head, count=1, flags=re.S)
        if n != 1:
            raise SystemExit("shell head marker not found: " + pat)
    sub(r"<title>.*?</title>", "<title>%s</title>" % esc(title))
    sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % esc(desc))
    sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s">' % url)
    sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % esc(title))
    sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % esc(desc))
    sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s">' % url)
    return head + ld + "\n"


def put_in_shell(shl, title, desc, url, ld, inner):
    head, body = shl
    import shell as _sh
    body = _sh.one_h1(body)   # the fund or guide name is the one main heading
    body = _sh.only(body, "fund")
    marker = '<section class="view" id="v-fund" hidden></section>'
    if body.count(marker) != 1:
        raise SystemExit("v-fund container not found in index.html")
    section = '<section class="view" id="v-fund"><style>%s</style><div class="fp">%s</div></section>' % (CSS, inner)
    return make_head(head, title, desc, url, ld) + body.replace(marker, section)


def fund_inner(f, funds, asof):
    reg, dire = f["pl"]["Regular"], f["pl"]["Direct"]
    navr, navd = num(reg[5]), num(dire[5])
    navdate = reg[4]
    h = '<h1>%s</h1><p class="sub">%s · %s</p>' % (green(f["name"]), esc(f["house"] + (" by " + AMC[f["house"]] if f["house"] in AMC else "")), esc(short_cat(f["cat"])))
    h += '<nav class="crumb"><a href="/">SIF Radar</a> › <a href="/funds/">All funds</a> › %s</nav>' % esc(f["name"])
    h += ('<div class="cards"><div class="cd"><small>Regular Growth NAV</small><div class="v">%s</div></div>'
          '<div class="cd"><small>Direct Growth NAV</small><div class="v">%s</div></div>'
          '<div class="cd"><small>NAV date</small><div class="v">%s</div></div>'
          '<div class="cd"><small>First NAV</small><div class="v">%s</div></div></div>'
          % (fmt_nav(navr), fmt_nav(navd), esc(navdate), esc(reg[19] or "–")))
    h += '<h2>Returns</h2><div class="tw"><table><thead><tr><th>Period</th><th>Regular</th><th>Direct</th></tr></thead><tbody>'
    for i, lab in PERIODS:
        a, b = num(reg[i]), num(dire[i])
        if a is None and b is None:
            continue
        h += '<tr><td>%s</td><td class="n %s">%s</td><td class="n %s">%s</td></tr>' % (lab, cls(a), fmt_pct(a), cls(b), fmt_pct(b))
    sa, sb = num(reg[20]), num(dire[20])
    h += ('<tr><td>Since first NAV</td><td class="n %s">%s</td><td class="n %s">%s</td></tr></tbody></table></div>'
          % (cls(sa), fmt_pct(sa), cls(sb), fmt_pct(sb)))
    h += ('<p class="note">Up to 12 months: absolute. 2 years and longer: a year (CAGR). '
          'Past returns do not indicate future returns.</p>')
    h += facts_html(f)
    h += ('<div class="btns"><a class="btn btn-g" href="/compare/">Compare funds</a>'
          '<a class="btn btn-g" href="/performance/">Monthly ranking</a></div>')
    h += '<p class="note">New to SIFs? Read <a href="/learn/what-is-sif/">what a SIF is</a> and <a href="/learn/how-to-read-sif-nav/">how to read a SIF NAV</a>.</p>'
    qa = fund_qa(f, asof)
    h += '<div id="fpMore" data-p="/fund/%s/">' % f["slug"]
    h += '<h2>Questions about %s</h2><div class="faq fpq">' % esc(f["name"])
    h += "".join('<details%s><summary>%s</summary>%s</details>' % (" open" if i == 0 else "", esc(q), x) for i, (q, x) in enumerate(qa)) + '</div>'
    h += peer_table(f, funds)
    same_house = [g for g in funds if g["house"] == f["house"] and g["slug"] != f["slug"]]
    bn = brand_name(f["house"])
    h += '<h2>More from %s</h2><ul class="l">' % esc(bn)
    h += "".join('<li><a href="/fund/%s/">%s</a></li>' % (g["slug"], esc(g["name"])) for g in same_house)
    h += '<li><a href="/fund-houses/#%s">All about %s: AUM, strategies and official website</a></li></ul>' % (slugify(bn), esc(bn))
    h += ('<h2>Sources</h2><p>NAV: %s, through AMFI. Returns, ranks and risk: SIF Radar (<a href="/how-we-calculate/">how we calculate</a>). '
          'Other facts: fund house documents. Scheme IDs: %s (Regular) and %s (Direct).</p>' % (esc(AMC.get(f["house"], f["house"])), esc(reg[0]), esc(dire[0])))
    h += '<p class="note"><a href="/funds/">SIF NAV today: all SIF funds in one list</a> · <a href="/sif-expense-ratio/">SIF expense ratio list</a></p></div>'
    return h


HUBQ = [("How often is the SIF NAV updated?", "Every business day. Fund houses publish the NAV after the market closes, and SIF Radar shows it the next morning. The NAV date is given at the top. If a fund has published late, its own NAV date is shown under its name."),
        ("Where does this NAV come from?", "It is the NAV published by each fund house through AMFI. SIF Radar calculates the returns from those NAVs."),
        ("Why does a return show a dash?", "The fund has not completed that period yet. Most SIFs started in 2025 or 2026."),
        ("Is this list a ranking or a recommendation?", "No. Funds are listed by category and name. Past returns do not indicate future returns.")]


def hub_inner(funds, asof):
    h = '<h1><span class="hgr">SIF</span> NAV today: all SIF funds in India</h1><nav class="crumb"><a href="/">SIF Radar</a> › All funds</nav>'
    h += ('<p class="sub">Latest NAV and returns of all %d live Specialised Investment Funds (SIFs), grouped by category. NAV date: %s. '
          'Returns are for the Regular plan, Growth option. Tap a fund for its AUM, holdings, risk and full record.</p>' % (len(funds), esc(asof)))
    h += '<p class="note">New to SIFs? Start with <a href="/learn/what-is-sif/">what a SIF is</a>, or see the <a href="/performance/">monthly ranking</a>, <a href="/compare/">compare up to 3 SIFs</a> and check the <a href="/sif-expense-ratio/">expense ratio list</a>.</p>'
    h += '<p><a class="btn btn-p dl" href="/data/sif-list.csv" download>Download the SIF list (CSV)</a></p><p class="note">Free. Opens in Excel or Google Sheets. All %d funds, Regular and Direct: NAV, returns, base expense ratio, AUM and factsheet month.</p>' % len(funds)
    cats = []
    for f in funds:
        if f["cat"] not in cats:
            cats.append(f["cat"])
    for c in cats:
        h += '<h2>%s</h2><div class="tw hub" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table><thead><tr><th>Fund</th><th>NAV Regular</th><th>NAV Direct</th><th>1 month</th><th>3 months</th><th>6 months</th><th>1 year</th></tr></thead><tbody>' % esc(short_cat(c))
        for f in [x for x in funds if x["cat"] == c]:
            r, d = f["pl"]["Regular"], f["pl"]["Direct"]
            h += '<tr><td><a href="/fund/%s/">%s</a></td><td class="n">%s</td><td class="n">%s</td>' % (f["slug"], esc(f["name"]) + ("" if r[4] == asof else "<br><small>NAV of %s</small>" % esc(r[4])), fmt_nav(num(r[5])), fmt_nav(num(d[5])))
            h += "".join('<td class="n %s">%s</td>' % (cls(num(r[i])), fmt_pct(num(r[i]))) for i in (9, 10, 11, 12)) + '</tr>'
        h += '</tbody></table></div>'
    h += '<p class="note">Returns up to 1 year are absolute, not annualised.</p><h2>Using this data in an article, class or presentation?</h2><p>You may use the list free, with credit. Please link to this page and write:</p><p class="cite">Source: SIF Radar (www.sifradar.in), NAV date %s</p><p>For industry size and inflow, see <a href="/industry-aum/">Industry AUM</a> and credit AMFI too. For monthly returns and ranks, see <a href="/performance/">Performance</a>. Need another figure, or found a mistake? <a href="/feedback/">Write to us</a>.</p>' % esc(asof)
    h += '<h2>Questions about SIF NAV</h2>' + "".join('<h3>%s</h3><p>%s</p>' % (esc(q), esc(a)) for q, a in HUBQ)
    return h


# ---------- /sif-expense-ratio/ : base expense ratio of every fund, and why a fund charges it ----------
SEBI_REG = "https://www.sebi.gov.in/sebi_data/attachdocs/jul-2026/1783933012694.pdf"   # SEBI (Mutual Funds) Regulations, 2026: regulations 66 and 67, read on 22 Dec 2026
QSIF_NOTE = "https://www.qsif.com/Admin/Addendum/Change_in_Annual_Recurring_Expenses_of_qsif_Investment_Strategies.pdf"   # a fund house notice that applies the same rule to SIF strategies
ERQ = [("Do I pay the expense ratio separately?", "No. The fund takes it out of its own assets, a small part every day. The NAV and the returns you see are after this cost."),
       ("What is the difference between base and total expense ratio?", "The base expense ratio is the fund house's own charge, and SEBI limits it. The total expense ratio adds brokerage, trading costs and statutory levies such as GST, so it is a little higher."),
       ("Why is the Direct plan cheaper?", "Both plans hold the same portfolio. A Regular plan also pays the distributor's commission. A Direct plan does not, so its expense ratio is lower."),
       ("Does a lower expense ratio mean a better fund?", "Not by itself. Cost is one part. Risk, strategy, returns after cost and your own need matter too. Compare the cost of funds in the same category and the same plan."),
       ("Can the expense ratio change?", "Yes. A fund house can change it, and SEBI's limit falls as a fund grows. This page is updated when a new factsheet or disclosure is read."),
       ("Is exit load part of the expense ratio?", "No. Exit load is a separate charge that some funds take when you sell within a set period. See the fund's scheme document.")]
ER_CSS = """
.fp .er :is(td,th){padding:9px 8px}html body .fp .er :is(td,th):first-child{white-space:normal;width:auto;min-width:130px;max-width:none;line-height:1.35}html.mm body .fp .er :is(td,th):first-child{width:42%;min-width:120px;max-width:none}
.fp .ers th button{min-height:40px;margin:-9px 0;cursor:pointer;white-space:nowrap}.fp .ers th[aria-sort="none"] button::after{content:" ↕";opacity:.55}.fp .ertg{white-space:nowrap}@media(max-width:429px){.fp .ers :is(td,th){padding-left:5px;padding-right:5px}html.mm body .fp .ers :is(td,th):first-child{width:auto;min-width:104px;padding-left:8px}}.fp .ertg[hidden]{display:none}.fp .ertg .ct{padding:1px 5px}
.fp .er td small{color:var(--muted);font-size:11px}.fp .er.tx :is(td,th){text-align:left;white-space:normal;vertical-align:top}
.fp .ern{background:var(--soft);border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:10px;padding:12px 14px;margin:14px 0;line-height:1.6}
.fp p{line-height:1.6}.fp .rng{color:var(--muted);font-size:12px;margin:0 0 8px}
"""


def pct(x):
    m = re.match(r"^(\d+(?:\.\d+)?)\s*%$", (x or "").strip())
    return float(m.group(1)) if m else None


def er_when(v):
    """The month of the figure: factsheet month, or the date on which the fund house's page or disclosure was read."""
    a = v.get("asOn") or ""
    m = re.search(r"(?:TER|Fund page read) (\d{1,2} [A-Z][a-z]{2} \d{4})", a)
    return m.group(1) if m else v.get("month") or ""


def er_tags(sid):
    """Latest monthly quartile (Q) and consistency tag (C). Same rule as latestQ and cons in index.src.html: C needs 3 ranked months; a tie goes to the quartile closest to the average, then the lower one."""
    now = datetime.utcnow().strftime("%Y-%m")
    qs = [(r[3], int(r[8][1])) for r in RANK.get(sid, []) if r[3] < now and re.match(r"^Q[1-4]$", r[8] or "")]
    if not qs:
        return "", None
    q = qs[-1][1]
    h = '<span class="qb" data-q="%d" title="Return rank in its category, %s">Q%d</span>' % (q, mon(qs[-1][0]), q)
    if len(qs) >= 3:
        v = [x[1] for x in qs]
        mean, best = sum(v) / len(v), max(v.count(i) for i in (1, 2, 3, 4))
        c = sorted((i for i in (1, 2, 3, 4) if v.count(i) == best), key=lambda i: (abs(i - mean), -i))[0]
        h += ' <span class="ct" data-c="%d" title="Most months in Q%d (%d of %d ranked months)">C%d</span>' % (c, c, best, len(v), c)
    return h, qs[-1][0]


def er_inner(funds):
    rows = []
    for f in funds:
        a, b = FS.get(f["pl"]["Regular"][0]) or {}, FS.get(f["pl"]["Direct"][0]) or {}
        rows.append((f, pct(a.get("er")), pct(b.get("er")), er_when(a or b)))
    have = [r for r in rows if r[1] is not None or r[2] is not None]
    months = [r[3] for r in have if re.match(r"^[A-Z][a-z]{2} \d{4}$", r[3])]
    main_m = max(set(months), key=months.count) if months else ""
    h = '<h1><span class="hgr">SIF</span> expense ratio: all funds side by side</h1><nav class="crumb"><a href="/">SIF Radar</a> › Expense ratio</nav>'
    h += '<p class="sub">Yearly base expense ratio of %d live Specialised Investment Funds (SIFs) in India, Regular and Direct plans, as given by each fund house.%s</p>' % (len(have), " Figures are for %s unless another date is shown." % esc(main_m) if main_m else "")
    qm = max((er_tags(f["pl"][p][0])[1] or "" for f in funds for p in ("Regular", "Direct")), default="")
    h += '<p class="ern"><b>Please note:</b> these figures leave out statutory levies (GST, STT, stamp duty), brokerage, and SEBI and stock exchange charges. The fund pays those on top, so its total cost is a little higher.</p>'
    h += '<p class="note"><b>Sort:</b> tap Fund, Regular, Direct or Difference in the heading. Tap again to reverse the order. Sorting stays inside each category.</p>'
    if qm:
        h += '<p class="note"><b>Q1 to Q4:</b> the fund\'s rank by return in its category in %s (Q1 is the top 25%%, Q4 the bottom 25%%). <b>C1 to C4:</b> the quartile it has been in most often. It needs 3 ranked months. Both are about returns, not about cost, and follow the plan chosen at the top. <a href="/how-we-calculate/">How we calculate</a></p>' % esc(mon(qm))
    cats = []
    for f in funds:
        if f["cat"] not in cats:
            cats.append(f["cat"])
    rng = lambda v: "%.2f%%" % min(v) if min(v) == max(v) else "%.2f%% to %.2f%%" % (min(v), max(v))
    for c in cats:
        g = [r for r in rows if r[0]["cat"] == c]
        rv, dv = [r[1] for r in g if r[1] is not None], [r[2] for r in g if r[2] is not None]
        h += '<h2>%s</h2>' % esc(short_cat(c))
        if len(g) > 1 and rv and dv:
            h += '<p class="rng">Regular: %s. Direct: %s.</p>' % (rng(rv), rng(dv))
        h += '<div class="tw er ers"><table><thead><tr>' + "".join('<th data-ek="%d" aria-sort="%s"><button type="button">%s</button></th>' % (i, "none" if i else "ascending", x) for i, x in enumerate(("Fund", "Regular", "Direct", "Difference"))) + '</tr></thead><tbody>'
        for f, a, b, w in sorted(g, key=lambda r: r[0]["name"].lower()):
            note = "figure not available yet" if a is None and b is None else w if w and w != main_m else "" if w else "month not given"
            tags = "".join(' <span class="ertg" data-p="%s"%s>%s</span>' % (p, "" if p == "Regular" else " hidden", x) for p in ("Regular", "Direct") for x in (er_tags(f["pl"][p][0])[0],) if x)
            h += '<tr><td><a href="/fund/%s/">%s</a>%s</td>' % (f["slug"], esc(f["name"]), tags + ("<br><small>%s</small>" % esc(note) if note else ""))
            h += "".join('<td class="n">%s</td>' % ("–" if x is None else "%.2f%%" % x) for x in (a, b, a - b if a is not None and b is not None else None)) + '</tr>'
        h += '</tbody></table></div>'
    h += '<p class="note">Listed by name until you sort. The order is not a recommendation. Difference is Regular minus Direct, in percentage points.</p>'
    h += '<h2>Why does a fund charge an expense ratio?</h2><p>Running a fund costs money every day. Instead of sending you a bill, the fund takes a small yearly percentage of its assets. It pays for:</p>'
    h += '<ul class="l"><li><b>Managing the money:</b> the fund manager, research and trading team. In a SIF this includes managing short positions and derivatives.</li><li><b>Running the fund:</b> registrar and account statements, custody of the shares, audit, legal work and investor service.</li><li><b>Distribution:</b> the commission paid to the distributor. Only the Regular plan carries this.</li></ul>'
    h += '<h2>What it means in rupees</h2><p>On an investment that stays at ₹10 lakh for a year, a ratio of 2.00%% is about ₹20,000 a year, and 0.75%% is about ₹7,500. This is only an example to show the scale. The real amount moves with the value of your investment, and it is already inside the NAV.</p>'.replace("%%", "%")
    h += '<h2>What is inside the figure, and what is not</h2><div class="tw er tx"><table><thead><tr><th>Cost</th><th>In the figures above?</th></tr></thead><tbody>'
    h += "".join('<tr><td>%s</td><td>%s</td></tr>' % x for x in (("Fund management fee", "Yes"), ("Running costs of the fund", "Yes"), ("Distributor commission (Regular plan)", "Yes"),
        ("GST, STT, stamp duty and other statutory levies", "No, extra"), ("Brokerage on trades", "No, extra. SEBI allows up to 0.06% of the trade value for shares and 0.02% for derivatives; anything above that must fit inside the base limit"),
        ("SEBI, stock exchange and clearing charges", "No, extra"), ("Exit load", "No, charged only when you sell early, if the fund has one"))) + '</tbody></table></div>'
    h += '<h2>Why do many equity funds show 2.10%?</h2><p>SEBI sets the highest base expense ratio, and the limit falls as the fund grows. 2.10% is the limit on the first ₹500 crore of an open-ended equity-oriented fund. Many SIFs are still small, so their Regular plan is at or near the limit.</p>'
    h += '<div class="tw er"><table><thead><tr><th>Fund size, slab by slab</th><th>Equity-oriented</th><th>Other funds</th></tr></thead><tbody>'
    h += "".join('<tr><td>%s</td><td class="n">%s</td><td class="n">%s</td></tr>' % x for x in (("First ₹500 crore", "2.10%", "1.85%"), ("Next ₹250 crore", "1.90%", "1.65%"), ("Next ₹1,250 crore", "1.60%", "1.40%"), ("Next ₹3,000 crore", "1.50%", "1.25%"), ("Next ₹5,000 crore", "1.40%", "1.15%"), ("Balance above ₹50,000 crore", "0.95%", "0.70%"))) + '</tbody></table></div>'
    h += '<p class="note">Limits for open-ended schemes. Between ₹10,000 crore and ₹50,000 crore the limit falls by 0.05% for every ₹5,000 crore. Each rate applies only to its own slab, not to the whole fund.</p>'
    h += '<h2>Questions about SIF expense ratio</h2>' + "".join('<h3>%s</h3><p>%s</p>' % (esc(q), esc(a)) for q, a in ERQ)
    h += '<h2>Notes and sources</h2><ul class="l"><li>All figures are the base expense ratio per year, and exclude statutory levies and the other extra charges listed above.</li><li>They are copied from the fund house\'s factsheet or its own expense ratio disclosure. Where a fund house prints only one figure without saying whether it is base or total, that figure is shown.</li><li>A dash means that the fund house has not given the figure yet, or that we have not read it yet.</li>'
    h += '<li>Rule: <a href="%s" target="_blank" rel="noopener noreferrer">SEBI (Mutual Funds) Regulations, 2026</a>, regulations 66 and 67, in force from 1 April 2026. A fund house\'s <a href="%s" target="_blank" rel="noopener noreferrer">notice for its SIF strategies</a> shows the same limits.</li></ul>' % (SEBI_REG, QSIF_NOTE)
    h += '<p class="note">See also: <a href="/funds/">SIF NAV today</a>, <a href="/industry-aum/">AUM of all fund houses</a>, <a href="/compare/">compare up to 3 SIFs</a>.</p><p class="note">%s</p>' % esc(DISC)
    return h, len(have)


def build_er(shell, funds):
    global CSS
    inner, n = er_inner(funds)
    url = SITE + "/sif-expense-ratio/"
    title = "SIF expense ratio list: Regular and Direct plans | SIF Radar"
    desc = "Expense ratio of %d SIFs in India, Regular and Direct plan, fund by fund. Why a fund charges it, what is left out (GST, STT, brokerage) and SEBI's limits." % n
    ld = breadcrumb_ld([("SIF Radar", SITE + "/"), ("SIF expense ratio", url)])
    ld += '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in ERQ]}, ensure_ascii=False) + '</script>'
    keep = CSS
    CSS = CSS + ER_CSS
    write(os.path.join(ROOT, "sif-expense-ratio", "index.html"), put_in_shell(shell, title, desc, url, ld, inner))
    CSS = keep


# ---------- /sif-glossary/ : SIF words in plain language, with live examples from our own data ----------
GL_CSS = """
.fp .glz{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0}.fp .glz a{min-width:40px;min-height:40px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line);border-radius:8px;text-decoration:none;font-weight:600;background:var(--soft)}
.fp .glt{border-top:1px solid var(--line);padding:14px 0}.fp .glt h3{margin:0 0 4px}.fp .glt p{margin:0 0 6px;line-height:1.6}.fp .glt .gex{border-left:3px solid var(--accent);background:var(--soft);border-radius:8px;padding:9px 12px;margin:8px 0}
.fp .glt :is(h3,p){overflow-wrap:anywhere}.fp .glz a,.fp .glh{scroll-margin-top:150px}.fp .glh{margin-top:26px}
"""


def gl_terms(funds):
    """(word, meaning, example or "", link or None). An example built from data is left out when the data is missing."""
    n = len(funds)
    reg = [f["pl"]["Regular"] for f in funds]
    fs = [FS.get(p[0]) or {} for p in reg]
    cnt = lambda c: sum(1 for f in funds if short_cat(f["cat"]).lower().startswith(c.lower()))
    live = lambda c: "%d %s of this type." % (cnt(c), "fund" if cnt(c) == 1 else "funds") if cnt(c) else "No fund of this type yet."
    span = lambda v, s="%.2f%%": (s + " to " + s) % (min(v), max(v)) if v else ""
    er_r, er_d = ([x for x in (pct((FS.get(f["pl"][p][0]) or {}).get("er")) for f in funds) if x is not None] for p in ("Regular", "Direct"))
    band = [x.get("band") or "" for x in fs]
    b5, b1 = sum(b.startswith("Level 5") for b in band), sum(b.startswith("Level 1") for b in band)
    der = [x["der"] for x in fs if x.get("der") is not None]
    aum = [x["aumCr"] for x in fs if x.get("aumCr")]
    nav = [num(p[5]) for p in reg if num(p[5]) is not None]
    dd = [num(RISK[p[0]][8]) for p in reg if p[0] in RISK and num(RISK[p[0]][8]) is not None]
    qm = max((er_tags(p[0])[1] or "" for p in reg), default="")
    ms = sorted({x.get("month") for x in fs if x.get("month")}, key=lambda m: datetime.strptime(m, "%b %Y"))
    fm = "" if not ms else ms[-1] if len(ms) == 1 else "%s and earlier" % ms[-1]
    return [
        ("Accredited investor", "An investor who is certified under SEBI's separate accredited investor rules, based on income or net worth. The ₹10 lakh SIF minimum does not apply to this person.", "", ("The ₹10 lakh rule", "/learn/sif-minimum-investment-10-lakh/")),
        ("Active Asset Allocator Long-Short Fund", "A SIF type that moves money between shares, bonds and other assets as the fund manager sees fit, and can also take short positions.", live("Active Asset"), None),
        ("Active breach", "Your own sale takes your holding below ₹10 lakh. You get 30 calendar days to bring it back. If you do not, the fund house redeems the rest.", "You hold ₹11 lakh and sell ₹2 lakh. You now hold ₹9 lakh because of your own sale.", ("What happens next", "/learn/sif-minimum-investment-10-lakh/")),
        ("AUM (assets under management)", "The total money a fund manages. It changes when investors add or withdraw money and when prices move.", "SIF sizes run from ₹%s crore to ₹%s crore (factsheets of %s)." % (inr(min(aum)), inr(max(aum)), fm) if aum else "", ("Industry AUM", "/industry-aum/")),
        ("Base expense ratio", "The fund house's yearly charge for running the fund, taken out of the NAV every day. GST, STT, brokerage and similar charges are extra.", "Regular plans: %s. Direct plans: %s (factsheets of %s)." % (span(er_r), span(er_d), fm) if er_r and er_d else "", ("Expense ratio of all SIFs", "/sif-expense-ratio/")),
        ("Basis risk", "The risk that a hedge does not move exactly like the thing it is meant to protect, so some loss remains.", "A fund holds mid-size company shares and protects them with Nifty 50 futures. Its shares fall 5% but the Nifty falls only 2%. The hedge covers only part of the loss.", None),
        ("Benchmark", "The index a fund is measured against. It answers: did the fund do better or worse than its market?", "The fund rises 8% and its benchmark rises 10%. The fund made money, but less than its market.", ("How we use benchmarks", "/how-we-calculate/")),
        ("Consistency tag (C1 to C4)", "SIF Radar's own tag. It shows the quartile a fund has been in most often. C1 means mostly Q1. A fund needs 3 ranked months to get it.", "", ("Performance", "/performance/")),
        ("Derivatives", "Contracts whose value depends on something else, such as a share or an index. Futures and options are the common ones. A SIF uses them to protect the portfolio or to take a short position.", "", None),
        ("Direct plan and Regular plan", "Two ways to buy the same fund with the same portfolio. A Regular plan is bought through a distributor and includes the distributor's commission. A Direct plan does not, so its cost is lower.", "", ("Compare both costs", "/sif-expense-ratio/")),
        ("Equity Ex-Top 100 Long-Short Fund", "A SIF type with at least 65% in shares outside the 100 largest companies. It can take limited short positions.", live("Equity Ex-Top"), None),
        ("Equity Long-Short Fund", "A SIF type with at least 80% in shares and share-related instruments. It can take limited short positions.", live("Equity Long"), None),
        ("Exit load", "A charge some funds take if you sell before a set period. It is cut from the money you receive.", "With an exit load of 0.5%, selling units worth ₹10 lakh costs ₹5,000. The rate and period differ from fund to fund, so check the fund's document.", None),
        ("Hedging", "Taking a position to reduce a loss on something the fund already holds. It works like insurance: it lowers the damage but has a cost.", "", None),
        ("Hybrid Long-Short Fund", "A SIF type with at least 25% in shares and at least 25% in bonds and other debt. It can take limited short positions.", live("Hybrid"), None),
        ("Interval strategy", "A fund in which buying or selling is allowed only on set days or in set periods, not on every business day.", "", None),
        ("ISID (Investment Strategy Information Document)", "The official document of a SIF. It gives the strategy, limits, risks, exit load, selling days and notice period. Read it before investing.", "", None),
        ("Long position", "Buying something because you expect its price to rise. This is what most investors do.", "Buy at ₹100. If the price goes to ₹120, the gain is ₹20. If it goes to ₹80, the loss is ₹20.", None),
        ("Long-short", "A style in which a fund buys what it expects to rise and takes short positions in what it expects to fall. It can gain in both directions, and it can also be wrong in both.", "", ("What is a SIF?", "/learn/what-is-sif/")),
        ("Maximum drawdown (worst fall)", "The largest fall in NAV from a high point to a later low point. It shows how rough the ride has been.", "So far the smallest worst fall is %.2f%% and the largest is %.2f%%, each counted from the fund's first NAV. Newer funds have seen fewer bad days." % (-max(dd), -min(dd)) if dd else "", ("Fall Cushion", "/fall-cushion/")),
        ("Minimum investment", "₹10 lakh per PAN across all strategies of one SIF brand. Your regular mutual funds do not count towards it.", "₹6 lakh in one strategy and ₹5 lakh in another strategy of the same SIF is ₹11 lakh, which meets the rule.", ("The full rule", "/learn/sif-minimum-investment-10-lakh/")),
        ("NAV (net asset value)", "The price of one unit of the fund after costs. It is worked out daily. A low NAV does not mean a cheap fund.", "Regular plan NAVs now run from ₹%.2f to ₹%s. Most of the gap is because some funds started at about ₹10 a unit and others at about ₹1,000." % (min(nav), format(max(nav), ",.2f")) if nav else "", ("SIF NAV today", "/funds/")),
        ("Net derivative position", "The fund's derivatives added up as a share of its assets. A minus figure means the derivatives lean to the short side. It includes hedges, so it is not the same as unhedged short exposure.", "Where the factsheet prints it, the figure runs from −%.2f%% to +%.2f%% (%d funds, factsheets of %s)." % (-min(der), max(der), len(der), fm) if len(der) > 1 and min(der) < 0 < max(der) else "", None),
        ("NFO (new fund offer)", "The first period in which a new fund takes money, before it opens for regular buying.", "", ("SIF NFOs", "/nfo/")),
        ("Notice period", "The days you must wait after asking to sell. SEBI allows a SIF to ask for up to 15 working days.", "", None),
        ("Passive breach", "Your holding falls below ₹10 lakh only because the NAV fell. Nothing is sold by force, but you can then redeem only the full holding, not a part.", "", ("The ₹10 lakh rule", "/learn/sif-minimum-investment-10-lakh/")),
        ("Quartile (Q1 to Q4)", "A fund's rank by monthly return in its own category, split into four groups. Q1 is the top 25%, Q4 the bottom 25%. A Q1 fund can still have lost money that month.", "The latest ranking is for %s." % mon(qm) if qm else "", ("See the ranking", "/performance/")),
        ("Risk band", "SEBI's five-level risk scale for SIFs. Level 1 is the lowest risk and Level 5 the highest. The fund house reviews it every month.", "%d of %d SIFs are at Level 5 and %d are at Level 1 (latest fund documents we have read)." % (b5, n, b1) if b5 else "", ("Filter by risk", "/screener/")),
        ("Sector Rotation Long-Short Fund", "A SIF type that puts at least 80% in shares of not more than 4 sectors, and changes sectors over time. It can take limited short positions.", live("Sector Rotation"), None),
        ("Sharpe ratio", "Return earned above a safe rate, for each unit of ups and downs. A higher number means more return for the same bumpiness. It is less reliable for a fund with a short history.", "", ("How we calculate it", "/how-we-calculate/")),
        ("Short position", "A position that gains when a price falls and loses when it rises. A SIF takes it through derivatives.", "Short at ₹100. If the price falls to ₹90, the gain is ₹10. If it rises to ₹115, the loss is ₹15. A price can keep rising, so the loss has no fixed limit.", None),
        ("SIF (Specialised Investment Fund)", "A SEBI-regulated mutual fund product with a ₹10 lakh minimum. It can use more flexible strategies than a regular mutual fund, including limited unhedged short positions. SEBI spells it Specialized.", "%d SIFs are tracked." % n, ("What is a SIF?", "/learn/what-is-sif/")),
        ("TRI (total return index)", "An index that also counts dividends paid by its companies. It is the fair one to compare with a Growth plan's NAV.", "", None),
        ("Unhedged short exposure", "Short positions that are not there to protect something the fund already holds. They are a bet on a fall. SEBI limits them to 25% of the fund's net assets.", "In a fund of ₹100 crore, the limit is ₹25 crore.", None),
        ("Volatility", "How much the NAV jumps up and down, shown as a yearly percentage. Higher means a bumpier ride. It does not say whether the fund gained or lost.", "", ("How we calculate it", "/how-we-calculate/")),
    ]


def gl_id(t):
    return slugify(re.sub(r"\s*\(.*", "", t))


def gl_inner(funds):
    T = sorted(gl_terms(funds), key=lambda t: t[0].lower())
    L = []
    for t in T:
        if t[0][0].upper() not in L:
            L.append(t[0][0].upper())
    h = '<h1><span class="hgr">SIF</span> glossary: %d words made simple</h1><nav class="crumb"><a href="/">SIF Radar</a> › <a href="/learn/">Guides</a> › Glossary</nav>' % len(T)
    h += '<p class="sub">Words you will meet when you read about Specialised Investment Funds, in plain language. Where we can, the example uses today\'s figures from the SIFs we track.</p>'
    h += '<nav class="glz" aria-label="Jump to a letter">%s</nav>' % "".join('<a href="#gl-%s">%s</a>' % (x.lower(), x) for x in L)
    for x in L:
        h += '<h2 class="glh" id="gl-%s">%s</h2>' % (x.lower(), x)
        for w, d, e, k in (t for t in T if t[0][0].upper() == x):
            h += '<div class="glt" id="%s"><h3>%s</h3><p>%s</p>' % (gl_id(w), esc(w), esc(d))
            h += '<p class="gex"><b>Example:</b> %s</p>' % esc(e) if e and not re.match(r"\d+ (fund|SIFs are|of)|No fund|SIF sizes|Regular pl|So far|Where|The latest", e) else '<p class="gex"><b>On SIF Radar now:</b> %s</p>' % esc(e) if e else ""
            h += '<p><a href="%s">%s</a></p>' % (k[1], esc(k[0])) if k else ""
            h += '</div>'
    h += '<h2>Notes and sources</h2><ul class="l"><li>Rules: <a href="https://www.sebi.gov.in/sebi_data/attachdocs/feb-2025/1740659043547.pdf" target="_blank" rel="noopener noreferrer">SEBI circular on SIF, 27 Feb 2025</a> and <a href="https://www.sebi.gov.in/sebi_data/faqfiles/sep-2026/1790074512985.pdf" target="_blank" rel="noopener noreferrer">SEBI FAQs on SIF, 22 Sep 2026</a>.</li>'
    h += '<li>Figures marked "On SIF Radar now" come from published NAVs and fund house factsheets on SIF Radar. Consistency tag is our own term.</li><li>Examples in rupees are only to explain the word. They are not about any fund.</li></ul>'
    h += '<p class="note">%s</p>' % esc(DISC)
    return h, T


def build_gl(shell, funds):
    global CSS
    inner, T = gl_inner(funds)
    url = SITE + "/sif-glossary/"
    title = "SIF glossary: long-short, hedging, risk band and more | SIF Radar"
    desc = "%d SIF words in plain language: short position, unhedged exposure, hedging, risk band, interval strategy, notice period, with examples from live SIFs." % len(T)
    ld = breadcrumb_ld([("SIF Radar", SITE + "/"), ("Guides", SITE + "/learn/"), ("SIF glossary", url)])
    ld += '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "DefinedTermSet", "name": "SIF glossary", "url": url, "hasDefinedTerm": [{"@type": "DefinedTerm", "name": w, "description": d, "url": url + "#" + gl_id(w)} for w, d, e, k in T]}, ensure_ascii=False) + '</script>'
    keep = CSS
    CSS = CSS + GL_CSS
    write(os.path.join(ROOT, "sif-glossary", "index.html"), put_in_shell(shell, title, desc, url, ld, inner))
    CSS = keep


# ---------- the free SIF list on /funds/, and the month in the title of /industry-aum/ ----------
def ind_month():
    """Latest month with an AMFI AUM figure and the month before it: (key, aum, inflow, folios, change %) or None."""
    try:
        rows = [r for r in json.load(open(os.path.join(ROOT, "data", "slow.json"), encoding="utf-8"))["sheets"]["Industry"][1:] if num(r[1])]
        a, b = rows[-1], rows[-2]
        return a[0], num(a[1]), num(a[2]), num(a[5]), (num(a[1]) / num(b[1]) - 1) * 100, b[0]
    except (OSError, KeyError, ValueError, IndexError, TypeError, ZeroDivisionError):
        return None


def mon_long(k):
    return datetime.strptime(k, "%Y-%m").strftime("%B %Y")


def cr(v):
    return "₹%s crore" % inr(round(v))


def aum_head():
    """The month and the AMFI figure go in the title and description of /industry-aum/ by themselves every month. Without data the usual title stays."""
    m, path = ind_month(), os.path.join(ROOT, "industry-aum", "index.html")
    if not m or not os.path.exists(path):
        return
    title = "SIF AUM %s: %s | SIF Radar" % (mon_long(m[0]), cr(m[1]))
    flow = "net inflow %s" % cr(m[2]) if m[2] is not None and m[2] >= 0 else "net outflow %s" % cr(-m[2]) if m[2] is not None else ""
    desc = "SIF industry AUM was %s at the end of %s (AMFI), %s %.1f%% in the month%s. See the AUM of every fund house." % (cr(m[1]), mon_long(m[0]), "up" if m[4] >= 0 else "down", abs(m[4]), ", " + flow if flow else "")
    t = open(path, encoding="utf-8").read()
    for pat, v in ((r"(<title>).*?(</title>)", title), (r'(<meta property="og:title" content=")[^"]*(")', title), (r'(<meta name="description" content=")[^"]*(")', desc), (r'(<meta property="og:description" content=")[^"]*(")', desc)):
        t = re.sub(pat, lambda x: x.group(1) + esc(v) + x.group(2), t, count=1, flags=re.S)
    write(path, t)


# ---------- main text of five app pages, written into the page file (24 Dec 2026) ----------
# The app draws the same content again, with its filters and buttons, once the data has loaded. Same classes, so the look does not jump.
def fday(iso):
    try:
        x = datetime.strptime(str(iso)[:10], "%Y-%m-%d")
        return "%d %s" % (x.day, x.strftime("%b %Y"))
    except ValueError:
        return ""


def ist_today():
    from datetime import timedelta
    return (datetime.utcnow() + timedelta(hours=5, minutes=30)).strftime("%Y-%m-%d")


def crs(v):
    return "₹%s Cr" % inr(v)


def read_json(name):
    try:
        return json.load(open(os.path.join(ROOT, "data", name), encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def aum_of(f):
    v = FS.get(f["pl"]["Regular"][0]) or {}
    return (v.get("aumCr"), v.get("month") or "")


def fl(f):
    return '<a class="rwl" href="/fund/%s/">%s</a>' % (f["slug"], esc(f["name"]))


def months_txt(ms):
    return ", ".join(sorted(set(m for m in ms if m), key=lambda m: datetime.strptime(m, "%b %Y"), reverse=True))


def nfo_same(a, b):
    k = lambda s: re.sub(r"[^a-z0-9]", "", re.sub(r"(?i)\b(fund|sif)\b", "", s).lower())
    return k(a) == k(b)


def nfo_lists(funds):
    """(open, closed and waiting for the NAV, live) from our NFO list, as on today in India."""
    op, cl, lv, today = [], [], [], ist_today()
    for n in read_json("nfo.json").get("nfos", []):
        live = next((f for f in funds if nfo_same(f["name"], n["name"])), None)
        (lv if live else op if (n.get("closes") or "") >= today else cl).append((n, live))
    op.sort(key=lambda x: x[0]["closes"])
    cl.sort(key=lambda x: x[0].get("closes") or "", reverse=True)
    return op, cl, lv


def txt_houses(funds):
    by = defaultdict(list)
    for f in funds:
        by[f["house"]].append(f)
    op = nfo_lists(funds)[0]
    names = sorted(by, key=lambda h: brand_name(h).lower())
    h = '<p class="lead">Every SIF in India is sold under its own brand name. Find the brand, the mutual fund house behind it, its AUM, live strategies and official website.</p><nav class="brx" aria-label="Go to a SIF brand">'
    h += "".join('<a href="#%s">%s</a>' % (slugify(brand_name(b)), esc(brand_name(b))) for b in names) + '</nav><div class="brg">'
    for b in names:
        L = sorted(by[b], key=lambda f: f["name"].lower())
        A = [aum_of(f) for f in L]
        got = [a for a in A if a[0] is not None]
        house = AMC.get(b, "")
        nf = [n for n, _ in op if house and (n.get("house") or "").lower() == house.lower()]
        web = next((v["web"] for v in (FS.get(f["pl"]["Regular"][0]) or {} for f in L) if (v.get("web") or "").startswith("https://")), "")
        h += '<article class="brc" id="%s"><div class="brh"><div><h2>%s</h2><p>%s</p></div></div>' % (slugify(brand_name(b)), esc(brand_name(b)), esc(house))
        h += '<dl><div><dt>AUM</dt><dd>%s</dd><dd class="s">%s</dd></div>' % (crs(sum(a[0] for a in got)) if got else "Not printed yet", esc(months_txt(a[1] for a in got)) + " factsheet" + (", %d of %d strategies" % (len(got), len(L)) if len(got) < len(L) else "") if got else "")
        h += '<div><dt>Live strategies</dt><dd>%d</dd><dd class="s">%s</dd></div></dl>' % (len(L), "NFO: %s, closes %s" % (esc(nf[0]["name"]), fday(nf[0]["closes"])) if nf else "No open NFO in our list")
        h += '<table><thead><tr><th>Strategy</th><th>NAV</th><th>AUM</th></tr></thead><tbody>'
        h += "".join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % (fl(f), fmt_nav(num(f["pl"]["Regular"][5])), "–" if a[0] is None else crs(a[0])) for f, a in zip(L, A)) + '</tbody></table>'
        h += ('<a class="brw" href="%s" target="_blank" rel="noopener noreferrer">Official %s website ↗</a>' % (esc(web), esc(brand_name(b))) if web else "") + '</article>'
    return h + '</div><p class="gpnote">NAV is of the Regular Plan, Growth option. AUM adds up the fund AUM printed in the AMC factsheets of the month shown; a strategy with no printed AUM is not estimated. Brands are listed A to Z. This is not a ranking.</p>'


def house_short():
    return {r[0].strip(): r[2].strip() for r in tab_rows("slow.json", "SIF Houses")[1:] if len(r) > 2 and r[2].strip()}


def txt_strats(funds):
    sh = house_short()
    h = '<table class="gpt"><colgroup><col style="width:50%"><col style="width:19%"><col style="width:31%"></colgroup><thead><tr><th>Strategy</th><th>Fund house</th><th>Category</th></tr></thead><tbody>'
    for f in sorted(funds, key=lambda f: f["name"].lower()):
        h += '<tr><td><span class="gln">%s</span></td><td>%s</td><td>%s</td></tr>' % (fl(f), esc(sh.get(f["house"]) or AMC.get(f["house"], "–")), esc(short_cat(f["cat"])))
    return h + '</tbody></table><p class="gpnote">One row per strategy (Regular Plan, Growth Option). Tap a strategy to open it.</p>'


def txt_aum(funds):
    m = ind_month()
    if not m:
        return ""
    sh, by, cats = house_short(), defaultdict(list), defaultdict(list)
    for f in funds:
        a = aum_of(f)
        by[sh.get(f["house"]) or f["house"]].append(a)
        if a[0] is not None:
            cats[short_cat(f["cat"])].append(a[0])
    H = sorted(((k, sum(a[0] for a in v if a[0] is not None), sum(a[0] is not None for a in v), v) for k, v in by.items()), key=lambda x: (-x[1], x[0]))
    tot, n, lab = sum(x[1] for x in H), sum(x[2] for x in H), mon(m[0])
    cell = lambda a, b, c, k="": '<div><small>%s</small><b class="%s">%s</b><small>%s</small></div>' % (a, k, b, c)
    h = '<div class="aT">' + cell("Industry AUM", crs(m[1]), lab + ", AMFI") + cell("Change in the month", ("+" if m[4] > 0 else "−" if m[4] < 0 else "") + "%.1f%%" % abs(m[4]), "month-end AUM", cls(m[4]))
    h += cell("Net inflow", "–" if m[2] is None else crs(m[2]) if m[2] >= 0 else "−" + crs(-m[2]), "in " + lab) + cell("Folios", "–" if m[3] is None else inr(m[3]), "AMFI count") + '</div>'
    ind = [r for r in tab_rows("slow.json", "Industry")[1:] if num(r[1])][-12:]
    h += '<div class="aB"><h3>Month by month</h3><table class="gpt"><thead><tr><th>Month</th><th>Month-end AUM</th><th>Net inflow</th></tr></thead><tbody>'
    h += "".join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % (mon(r[0]), crs(num(r[1])), "–" if num(r[2]) is None else crs(num(r[2])) if num(r[2]) >= 0 else "−" + crs(-num(r[2]))) for r in reversed(ind)) + '</tbody></table></div>'
    h += '<div class="aB"><h3>AUM by fund house</h3><p class="lead">From each fund house\'s own factsheet.</p><table class="gpt"><thead><tr><th>Fund house</th><th>AUM</th><th>Share</th></tr></thead><tbody>'
    h += "".join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % (esc(k), crs(a) if c else "Not printed", "%.1f%%" % (a / tot * 100) if c else "–") for k, a, c, _ in H) + '</tbody></table></div>'
    h += '<div class="aB"><h3>AUM by category</h3><table class="gpt"><thead><tr><th>Category</th><th>AUM</th><th>Strategies</th></tr></thead><tbody>'
    h += "".join('<tr><td>%s</td><td>%s</td><td>%d</td></tr>' % (esc(k), crs(sum(v)), len(v)) for k, v in sorted(cats.items(), key=lambda x: -sum(x[1]))) + '</tbody></table></div>'
    return h + '<p class="note" style="margin-top:18px">Industry AUM, net inflow and folios come from the AMFI SIF Monthly Report. The fund house split adds up the AUM printed in the AMC factsheets: %s from %d of %d strategies. It will not match the AMFI total, because some factsheets are of an earlier month and some print no AUM.</p>' % (crs(tot), n, len(funds))


def txt_news(funds):
    rows, seen = [], set()
    for r in read_json("news.json").get("values", [])[1:]:
        r = [str(x or "") for x in r] + [""] * 8
        d = r[7][:10] if re.match(r"^\d{4}-\d{2}-\d{2}$", r[7][:10]) else r[0][:10]
        if fday(d) and r[2] and r[2] not in seen:
            seen.add(r[2])
            rows.append((d, r))
    rows.sort(key=lambda x: x[0], reverse=True)
    if not rows:
        return ""
    h = '<h3 class="nwd" style="margin-top:0">Latest news</h3><div class="nbox"><div class="nwl">'
    for d, r in rows[:10]:
        u = r[6] if r[6].startswith("https://") else ""
        h += '<div class="nwrow"><details class="nws"><summary><div class="nwt"><h3>%s</h3> <span class="nwdt">%s</span></div></summary><div class="nwb"><div class="nwh"><span class="pt">%s</span></div><p>%s</p><div class="nwf"><span class="muted">%s</span>%s</div></div></details></div>' % (
            esc(r[2]), fday(d), esc(r[3] or "News"), esc(r[4]), esc(r[5]), '<a href="%s" target="_blank" rel="noopener noreferrer">Open the reference ↗</a>' % esc(u) if u else "")
    return h + '</div></div>'


def txt_nfo(funds):
    op, cl, lv = nfo_lists(funds)
    chip = {"o": '<span class="nfob">NFO</span>', "c": '<span class="nfoc2">NFO closed</span>', "l": '<span class="nfoc2 lv">Now live</span>'}

    def card(n, f, st):
        when = ("Opens %s · " % fday(n["opens"]) if n.get("opens") else "") + (("Closes " if st == "o" else "Closed ") + fday(n["closes"]) if n.get("closes") else "Dates not announced yet")
        b = '<div class="nfo1">%s<b>%s</b></div><div class="nfo2">%s</div><div class="nfo3">%s</div><div class="nfo4">%s%s%s</div>' % (chip[st], esc(n["name"]), esc(" · ".join(x for x in (n.get("house"), n.get("cat")) if x)), when,
            "Dates: %s. " % esc(n["source"]) if n.get("source") else "", "Scheme name may change. " if n.get("provisional") else "", "NAV is awaited, so there are no returns yet. " if st == "c" else "")
        return '<a class="nfoc" href="/fund/%s/">%s</a>' % (f["slug"], b) if f else '<div class="nfoc">%s</div>' % b
    h = "".join('<h3 class="nfoh3">%s (%d)</h3><div class="nfog">%s</div>' % (t, len(L), "".join(card(n, f, st) for n, f in L)) for t, L, st in (("Open now", op, "o"), ("Closed, NAV awaited", cl, "c"), ("Recently launched, now live", lv, "l")) if L)
    return (h + ("" if op else '<div class="note">No NFO is open at the moment.</div>')) if h else ""


def page_text(funds):
    """Puts the main text between fixed marks in the page file. A page whose data is missing keeps its usual "Loading" line."""
    heads = {"live-strategies": ('id="gpT-strat"', '%d live <span class="hgr">SIF</span> strategies' % len(funds)), "fund-houses": ('id="gpT-house"', '<span class="hgr">SIF</span> brands and fund houses')}
    for route, box, fn in (("fund-houses", "gpB-house", txt_houses), ("live-strategies", "gpB-strat", txt_strats), ("industry-aum", "aumBox", txt_aum), ("sif-news", "newsAll", txt_news), ("nfo", "nfoList", txt_nfo)):
        path = os.path.join(ROOT, route, "index.html")
        try:
            t, x = open(path, encoding="utf-8").read(), fn(funds)
            if not x:
                continue
            t = re.sub(r"<!--pt-->.*?<!--/pt-->", "", t, flags=re.S)
            pat = r'(<div (?:class="gpb" )?id="%s">)(?:<div class="empty">Loading…</div>)?(</div>)' % box
            t, n = re.subn(pat, lambda m: m.group(1) + "<!--pt-->" + x + "<!--/pt-->" + m.group(2), t, count=1)
            if n != 1:
                print("page text: place not found on", route)
                continue
            if route in heads:
                t = re.sub(r'(<h1 [^>]*%s[^>]*>).*?(</h1>)' % heads[route][0], lambda m: m.group(1) + heads[route][1] + m.group(2), t, count=1, flags=re.S)
            write(path, t)
        except Exception as e:   # a problem on one page never stops the fund pages
            print("page text not written on", route, repr(e))


DL_CSS = ".fp .dl{display:inline-flex;align-items:center;min-height:44px;justify-content:center;text-align:center;text-decoration:none}.fp .cite{border-left:3px solid var(--accent);background:var(--soft);border-radius:8px;padding:12px;user-select:all;-webkit-user-select:all}"


def build_list(funds):
    """data/sif-list.csv: the free download on /funds/. Same figures as the site."""
    import csv, io
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["Fund", "SIF brand", "Fund house", "Category", "Plan", "NAV date", "NAV (Rs)", "1 month %", "3 months %", "6 months %", "1 year %", "First NAV date", "Since first NAV %", "Base expense ratio %", "AUM (Rs crore)", "Factsheet month", "Source"])
    for f in funds:
        for plan in ("Regular", "Direct"):
            r, x = f["pl"][plan], FS.get(f["pl"][plan][0]) or {}
            er, au = pct(x.get("er")), num(x.get("aumCr"))
            w.writerow([f["name"], brand_name(f["house"]), AMC.get(f["house"], ""), short_cat(f["cat"]), plan, r[4], r[5], r[9], r[10], r[11], r[12], r[19], r[20], "" if er is None else "%.2f" % er, "" if au is None else "%.2f" % au, x.get("month") or "", "SIF Radar, www.sifradar.in"])
    write(os.path.join(ROOT, "data", "sif-list.csv"), "\ufeff" + buf.getvalue())


def list_ld(asof):
    ds = {"@context": "https://schema.org", "@type": "Dataset", "name": "List of Specialised Investment Funds (SIFs) in India: NAV, returns, expense ratio and AUM", "description": "Every live SIF in India, Regular and Direct plans, with NAV, NAV date, returns, base expense ratio, AUM and factsheet month. NAV from AMFI, fund facts from each fund house, returns calculated by SIF Radar.",
          "url": SITE + "/funds/", "isAccessibleForFree": True, "keywords": ["SIF", "Specialised Investment Fund", "SIF NAV", "SIF returns", "SIF AUM", "India"], "creator": {"@type": "Organization", "name": "SIF Radar", "url": SITE + "/"}, "spatialCoverage": "India", "distribution": [{"@type": "DataDownload", "encodingFormat": "text/csv", "contentUrl": SITE + "/data/sif-list.csv"}]}
    try:
        ds["dateModified"] = datetime.strptime(asof, "%d-%b-%Y").strftime("%Y-%m-%d")
    except ValueError:
        pass
    return '<script type="application/ld+json">' + json.dumps(ds, ensure_ascii=False) + '</script>'


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(text)


def main():
    meta, funds = load()
    asof = meta.get("navDate", "")
    try:
        lastmod = datetime.strptime(asof, "%d-%b-%Y").strftime("%Y-%m-%d")
    except ValueError:
        lastmod = None
    shell = split_shell()
    for f in funds:
        reg, dire = f["pl"]["Regular"], f["pl"]["Direct"]
        url = "%s/fund/%s/" % (SITE, f["slug"])
        title = fund_title(f["name"])
        desc = ("%s NAV on %s: %s (Regular), %s (Direct). See returns, AUM, risk band, expense ratio and top holdings."
                % (f["name"], reg[4], fmt_nav(num(reg[5])), fmt_nav(num(dire[5]))))
        ld = breadcrumb_ld([("SIF Radar", SITE + "/"), ("All funds", SITE + "/funds/"), (f["name"], url)])
        write(os.path.join(ROOT, "fund", f["slug"], "index.html"),
              put_in_shell(shell, title, desc, url, ld, fund_inner(f, funds, asof)))
    url = SITE + "/funds/"
    title = "SIF NAV today: list of all SIF funds in India with returns | SIF Radar"
    desc = ("SIF NAV today for all %d Specialised Investment Funds in India, Regular and Direct, with 1 month, 3 month, 6 month and 1 year returns by category." % len(funds))
    ld = breadcrumb_ld([("SIF Radar", SITE + "/"), ("All funds", url)])
    ld += '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "ItemList", "name": "SIF funds in India", "numberOfItems": len(funds),
        "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": f["name"], "url": "%s/fund/%s/" % (SITE, f["slug"])} for i, f in enumerate(funds)]}, ensure_ascii=False) + '</script>'
    global CSS
    keep, CSS = CSS, CSS + DL_CSS
    write(os.path.join(ROOT, "funds", "index.html"), put_in_shell(shell, title, desc, url, ld + list_ld(asof), hub_inner(funds, asof)))
    CSS = keep
    build_er(shell, funds)
    build_gl(shell, funds)
    build_list(funds)
    aum_head()
    page_text(funds)
    lm = "<lastmod>%s</lastmod>" % lastmod if lastmod else ""
    urls = [SITE + "/"] + ["%s/%s/" % (SITE, r) for r in APP_ROUTES if r != "home"]   # the home page is /, not /home/
    urls += [SITE + "/funds/", SITE + "/sif-expense-ratio/", SITE + "/sif-glossary/"] + ["%s/fund/%s/" % (SITE, f["slug"]) for f in funds]
    try:
        import build_learn_pages
        urls += build_learn_pages.urls()
    except ImportError:
        pass
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    xml += "".join("<url><loc>%s</loc>%s</url>\n" % (u, lm if "/fund" in u or u in (SITE + "/", SITE + "/performance/", SITE + "/screener/", SITE + "/compare/") else "") for u in urls) + "</urlset>\n"
    write(os.path.join(ROOT, "sitemap.xml"), xml)
    print("built %d fund pages + hub; sitemap has %d URLs; NAV date %s" % (len(funds), len(urls), asof))


if __name__ == "__main__":
    main()
    try:  # link picture of /industry-aum/; a problem here never stops the fund pages
        import build_aum_card
        build_aum_card.main()
    except Exception as e:
        print("industry AUM link picture not rebuilt:", e)
