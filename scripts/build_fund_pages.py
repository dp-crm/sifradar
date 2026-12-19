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
APP_ROUTES = ["home", "ranking", "screener", "find-my-sif", "is-sif-for-me", "sif-news", "nfo", "live-strategies",
              "fund-houses", "what-if", "compare", "feedback", "sif-labs", "fall-cushion", "pain-meter",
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
@font-face{font-family:'Manrope';font-weight:200 800;font-display:swap;src:url(/fonts/manrope-latin-wght-normal.woff2) format('woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:400;font-display:swap;src:url(/fonts/ibm-plex-mono-latin-400-normal.woff2) format('woff2')}
:root{--bg:#fff;--card:#fff;--soft:#f5f7f7;--line:#e5e8ea;--ink:#14282a;--muted:#566362;--accent:#0b6e6e;--accent-d:#084f4f;--tint:#eef6f5;--good:#0f7a49;--bad:#b3382c}
:root[data-theme=dark]{--bg:#071014;--card:#0d1b20;--soft:#132a30;--line:#1d373e;--ink:#e8f1f0;--muted:#94abae;--accent:#46c9bd;--accent-d:#8ee0d8;--tint:#112f30;--good:#44d69a;--bad:#ff7d73;color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.55 'Manrope',"Segoe UI",system-ui,"Helvetica Neue",Arial,sans-serif}
a{color:var(--accent)}a:hover{color:var(--accent-d)}
.wrap{max-width:860px;margin:0 auto;padding:0 14px}
header.top{border-bottom:1px solid var(--line);background:var(--card)}
header.top .wrap{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;padding-top:10px;padding-bottom:10px}
header.top b{font-size:17px;margin-right:auto}
header.top a{font-size:14px;text-decoration:none;font-weight:600}
nav.crumb{font-size:12px;color:var(--muted);margin:14px 0 4px}
nav.crumb a{color:var(--muted)}
h1{font-size:26px;line-height:1.25;margin:6px 0 4px}
h2{font-size:17px;margin:26px 0 8px}
.sub{color:var(--muted);margin:0 0 14px}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.card{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:10px 12px}
.card small{display:block;font-size:11px;color:var(--muted)}
.card .v{font:400 17px 'IBM Plex Mono',ui-monospace,monospace;font-variant-numeric:tabular-nums}
.tw{overflow-x:auto;border:1px solid var(--line);border-radius:10px}
table{border-collapse:collapse;width:100%;font-size:12px}
th,td{padding:8px 10px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}
th:first-child,td:first-child{text-align:left}
th{background:var(--soft);font-weight:700}
tr:last-child td{border-bottom:0}
td.n{font-family:'IBM Plex Mono',ui-monospace,monospace;font-variant-numeric:tabular-nums}
.pos{color:var(--good)}.neg{color:var(--bad)}
.btns{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.btn{display:inline-block;padding:10px 14px;border-radius:10px;background:var(--accent);color:#fff;text-decoration:none;font-weight:700;font-size:14px}
.btn.alt{background:var(--tint);color:var(--accent-d);border:1px solid var(--line)}
:root[data-theme=dark] .btn:not(.alt){color:#031a1a}
ul.l{margin:6px 0 0;padding-left:18px}ul.l li{margin:3px 0}
.note{font-size:11px;color:var(--muted);margin:8px 0}
footer{margin-top:34px;border-top:1px solid var(--line);padding:14px 0 26px;font-size:11px;color:var(--muted)}
@media(min-width:600px){.cards{grid-template-columns:repeat(4,1fr)}}
"""

THEME_JS = ('<script>try{var t=localStorage.getItem("sifTheme");document.documentElement.setAttribute("data-theme",'
            't==="light"?"light":"dark")}catch(e){}</script>')

NAV = ('<header class="top"><div class="wrap"><b>SIF Radar</b><a href="/home/">Home</a><a href="/funds/">All funds</a>'
       '<a href="/ranking/">Ranking</a><a href="/screener/">Screener</a><a href="/compare/">Compare</a>'
       '<a href="/is-sif-for-me/">Is a SIF for me?</a></div></header>')


def head(title, desc, url, extra=""):
    return ('<!doctype html>\n<html lang="en"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>%s</title><meta name="description" content="%s">'
            '<link rel="canonical" href="%s">'
            '<meta property="og:title" content="%s"><meta property="og:description" content="%s">'
            '<meta property="og:type" content="website"><meta property="og:site_name" content="SIF Radar">'
            '<meta property="og:url" content="%s"><meta property="og:image" content="%s/img/og.jpg">'
            '<meta name="theme-color" content="#0b6e6e">'
            '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\' \'unsafe-inline\'; '
            'style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; font-src \'self\'; base-uri \'self\'; form-action \'self\'">'
            '<meta name="referrer" content="strict-origin-when-cross-origin">'
            '<link rel="icon" href="/icons/apple-touch-icon.png">%s'
            '<style>%s</style>%s</head><body>' % (esc(title), esc(desc), url, esc(title), esc(desc), url, SITE, extra, CSS, THEME_JS))


def foot(asof):
    return ('<footer><div class="wrap"><div>%s  |  %s</div>'
            '<div style="margin-top:6px">NAV as published by the fund house. Returns calculated by SIF Radar from published NAVs. '
            'Latest NAV on this page: %s.</div></div></footer></body></html>' % (esc(OWNER), esc(DISC), esc(asof)))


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


def fund_page(f, funds, asof):
    reg, dire = f["pl"]["Regular"], f["pl"]["Direct"]
    url = "%s/fund/%s/" % (SITE, f["slug"])
    house = f["house"].replace(" SIF", "") if f["house"].endswith(" SIF") else f["house"]
    navr, navd = num(reg[5]), num(dire[5])
    navdate = reg[4]
    title = "%s: NAV and returns | SIF Radar" % f["name"]
    desc = ("%s by %s. Latest NAV %s (Regular) and %s (Direct) on %s, with returns and plan details. Tracked daily on SIF Radar."
            % (f["name"], f["house"], fmt_nav(navr), fmt_nav(navd), navdate))
    ld = breadcrumb_ld([("SIF Radar", SITE + "/home/"), ("All funds", SITE + "/funds/"), (f["name"], url)])
    h = head(title, desc, url, ld) + NAV + '<main class="wrap">'
    h += ('<nav class="crumb"><a href="/home/">SIF Radar</a> › <a href="/funds/">All funds</a> › %s</nav>' % esc(f["name"]))
    h += '<h1>%s</h1><p class="sub">%s · %s</p>' % (esc(f["name"]), esc(f["house"]), esc(short_cat(f["cat"])))
    h += ('<div class="cards"><div class="card"><small>Regular Growth NAV</small><div class="v">%s</div></div>'
          '<div class="card"><small>Direct Growth NAV</small><div class="v">%s</div></div>'
          '<div class="card"><small>NAV date</small><div class="v">%s</div></div>'
          '<div class="card"><small>First NAV</small><div class="v">%s</div></div></div>'
          % (fmt_nav(navr), fmt_nav(navd), esc(navdate), esc(reg[19] or "–")))
    h += '<h2>Returns</h2><div class="tw"><table><thead><tr><th>Period</th><th>Regular</th><th>Direct</th></tr></thead><tbody>'
    shown = 0
    for i, lab in PERIODS:
        a, b = num(reg[i]), num(dire[i])
        if a is None and b is None:
            continue
        shown += 1
        h += '<tr><td>%s</td><td class="n %s">%s</td><td class="n %s">%s</td></tr>' % (lab, cls(a), fmt_pct(a), cls(b), fmt_pct(b))
    sa, sb = num(reg[20]), num(dire[20])
    h += ('<tr><td>Since first NAV</td><td class="n %s">%s</td><td class="n %s">%s</td></tr></tbody></table></div>'
          % (cls(sa), fmt_pct(sa), cls(sb), fmt_pct(sb)))
    h += ('<p class="note">Returns up to 12 months are absolute; 2 years and longer are annualised (CAGR). A period appears only once '
          'the fund has NAV from the start of that period. Past returns do not indicate future returns.</p>')
    h += ('<div class="btns"><a class="btn" href="/home/?f=%s&amp;plan=Regular">Open interactive view</a>'
          '<a class="btn alt" href="/compare/">Compare funds</a><a class="btn alt" href="/ranking/">Monthly ranking</a></div>'
          % esc(reg[0]))
    h += '<h2>About this page</h2>'
    h += ('<p>%s is offered by %s under SEBI\'s Specialised Investment Fund framework. Category: %s. SIF Radar lists the Regular and '
          'Direct plans (Growth option) and updates the NAV when the fund house publishes it. Scheme IDs on SIF Radar: %s (Regular) and %s (Direct).</p>'
          % (esc(f["name"]), esc(f["house"]), esc(f["cat"]), esc(reg[0]), esc(dire[0])))
    same_house = [g for g in funds if g["house"] == f["house"] and g["slug"] != f["slug"]]
    same_cat = [g for g in funds if g["cat"] == f["cat"] and g["slug"] != f["slug"]]
    if same_house:
        h += '<h2>More from %s</h2><ul class="l">' % esc(f["house"])
        h += "".join('<li><a href="/fund/%s/">%s</a></li>' % (g["slug"], esc(g["name"])) for g in same_house) + '</ul>'
    if same_cat:
        h += '<h2>Other funds in %s</h2><ul class="l">' % esc(short_cat(f["cat"]))
        h += "".join('<li><a href="/fund/%s/">%s</a></li>' % (g["slug"], esc(g["name"])) for g in same_cat) + '</ul>'
    h += '</main>' + foot(asof)
    return h


def hub_page(funds, asof):
    url = SITE + "/funds/"
    title = "All SIFs in India: NAV and returns, %d funds | SIF Radar" % len(funds)
    desc = ("Every Specialised Investment Fund (SIF) tracked on SIF Radar, grouped by category, with latest NAV and NAV date. "
            "Open any fund for returns in Regular and Direct plans.")
    ld = breadcrumb_ld([("SIF Radar", SITE + "/home/"), ("All funds", url)])
    h = head(title, desc, url, ld) + NAV + '<main class="wrap">'
    h += '<nav class="crumb"><a href="/home/">SIF Radar</a> › All funds</nav>'
    h += '<h1>All SIFs in India</h1>'
    h += ('<p class="sub">%d Specialised Investment Funds tracked daily. NAV shown is the Regular Growth plan, as on the date given. '
          'Tap a fund for Regular and Direct NAV and returns.</p>' % len(funds))
    cats = []
    for f in funds:
        if f["cat"] not in cats:
            cats.append(f["cat"])
    for c in cats:
        h += '<h2>%s</h2><div class="tw"><table><thead><tr><th>Fund</th><th>NAV (Regular)</th><th>NAV date</th></tr></thead><tbody>' % esc(c)
        for f in [x for x in funds if x["cat"] == c]:
            r = f["pl"]["Regular"]
            h += ('<tr><td><a href="/fund/%s/">%s</a></td><td class="n">%s</td><td>%s</td></tr>'
                  % (f["slug"], esc(f["name"]), fmt_nav(num(r[5])), esc(r[4])))
        h += '</tbody></table></div>'
    h += '</main>' + foot(asof)
    return h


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
    for f in funds:
        write(os.path.join(ROOT, "fund", f["slug"], "index.html"), fund_page(f, funds, asof))
    write(os.path.join(ROOT, "funds", "index.html"), hub_page(funds, asof))
    lm = "<lastmod>%s</lastmod>" % lastmod if lastmod else ""
    urls = ["%s/%s/" % (SITE, r) for r in APP_ROUTES]
    urls += [SITE + "/funds/"] + ["%s/fund/%s/" % (SITE, f["slug"]) for f in funds]
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    xml += "".join("<url><loc>%s</loc>%s</url>\n" % (u, lm if "/fund" in u else "") for u in urls) + "</urlset>\n"
    write(os.path.join(ROOT, "sitemap.xml"), xml)
    print("built %d fund pages + hub; sitemap has %d URLs; NAV date %s" % (len(funds), len(urls), asof))


if __name__ == "__main__":
    main()
