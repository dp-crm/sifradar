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
    rows += [("Risk band", v.get("band")), ("Start date", v.get("start")), ("Minimum investment", "₹10 lakh per PAN across the strategies of one SIF (SEBI rule)")]
    return ('<h2>Key facts</h2><div class="tw tx"><table><tbody>' + "".join('<tr><td>%s</td><td style="white-space:normal;text-align:left">%s</td></tr>' % (k, esc(x)) for k, x in rows if x)
            + '</tbody></table></div><p class="note">From the AMC factsheet and scheme documents. A line is left out when the document does not give it.</p>')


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
    h += ('<p class="note">Returns up to 12 months are absolute; 2 years and longer are annualised (CAGR). A period appears only once '
          'the fund has NAV from the start of that period. Past returns do not indicate future returns.</p>')
    h += facts_html(f)
    h += ('<div class="btns"><a class="btn btn-g" href="/compare/">Compare funds</a>'
          '<a class="btn btn-g" href="/performance/">Monthly ranking</a></div>')
    h += '<p class="note">New to SIFs? Read <a href="/learn/what-is-sif/">what a SIF is</a> and <a href="/learn/how-to-read-sif-nav/">how to read a SIF NAV</a>.</p>'
    h += '<div id="fpMore" data-p="/fund/%s/"><h2>About this page</h2>' % f["slug"]
    h += ('<p>%s is offered by %s under SEBI\'s Specialised Investment Fund framework. Category: %s. SIF Radar lists the Regular and '
          'Direct plans (Growth option) and updates the NAV when the fund house publishes it. Scheme IDs on SIF Radar: %s (Regular) and %s (Direct). '
          'NAV is as published by the fund house; returns are calculated by SIF Radar from published NAVs. Latest NAV on this page: %s.</p>'
          % (esc(f["name"]), esc(f["house"]), esc(f["cat"]), esc(reg[0]), esc(dire[0]), esc(asof)))
    same_house = [g for g in funds if g["house"] == f["house"] and g["slug"] != f["slug"]]
    same_cat = [g for g in funds if g["cat"] == f["cat"] and g["slug"] != f["slug"]]
    bn = brand_name(f["house"])
    h += '<h2>More from %s</h2><ul class="l">' % esc(bn)
    h += "".join('<li><a href="/fund/%s/">%s</a></li>' % (g["slug"], esc(g["name"])) for g in same_house)
    h += '<li><a href="/fund-houses/#%s">All about %s: AUM, strategies and official website</a></li></ul>' % (slugify(bn), esc(bn))
    if same_cat:
        h += '<h2>Other funds in %s</h2><ul class="l">' % esc(short_cat(f["cat"]))
        h += "".join('<li><a href="/fund/%s/">%s</a></li>' % (g["slug"], esc(g["name"])) for g in same_cat) + '</ul>'
    h += '<p class="note"><a href="/funds/">SIF NAV today: all SIF funds in one list</a></p></div>'
    return h


HUBQ = [("How often is the SIF NAV updated?", "Every business day. Fund houses publish the NAV after the market closes, and SIF Radar shows it the next morning. The NAV date is given at the top. If a fund has published late, its own NAV date is shown under its name."),
        ("Where does this NAV come from?", "It is the NAV published by each fund house through AMFI. SIF Radar calculates the returns from those NAVs."),
        ("Why does a return show a dash?", "The fund has not completed that period yet. Most SIFs started in 2025 or 2026."),
        ("Is this list a ranking or a recommendation?", "No. Funds are listed by category and name. Past returns do not indicate future returns.")]


def hub_inner(funds, asof):
    h = '<h1><span class="hgr">SIF</span> NAV today: all SIF funds in India</h1><nav class="crumb"><a href="/">SIF Radar</a> › All funds</nav>'
    h += ('<p class="sub">Latest NAV and returns of all %d live Specialised Investment Funds (SIFs), grouped by category. NAV date: %s. '
          'Returns are for the Regular plan, Growth option. Tap a fund for its AUM, holdings, risk and full record.</p>' % (len(funds), esc(asof)))
    h += '<p class="note">New to SIFs? Start with <a href="/learn/what-is-sif/">what a SIF is</a>, or see the <a href="/performance/">monthly ranking</a> and <a href="/compare/">compare up to 3 SIFs</a>.</p>'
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
    h += '<p class="note">Returns up to 1 year are absolute, not annualised.</p><h2>Questions about SIF NAV</h2>' + "".join('<h3>%s</h3><p>%s</p>' % (esc(q), esc(a)) for q, a in HUBQ)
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
    write(os.path.join(ROOT, "funds", "index.html"), put_in_shell(shell, title, desc, url, ld, hub_inner(funds, asof)))
    lm = "<lastmod>%s</lastmod>" % lastmod if lastmod else ""
    urls = [SITE + "/"] + ["%s/%s/" % (SITE, r) for r in APP_ROUTES if r != "home"]   # the home page is /, not /home/
    urls += [SITE + "/funds/"] + ["%s/fund/%s/" % (SITE, f["slug"]) for f in funds]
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
