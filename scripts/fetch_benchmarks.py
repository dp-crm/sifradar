"""Downloads Total Returns Index values of 7 Nifty indices from niftyindices.com and merges them into
data/benchmarks.json  ({"updated": "...", "series": {"NIFTY 100": {"2026-12-14": 37196.35, ...}, ...}}).
Fetches the last 20 days each run and overwrites those days; older history in the file is kept.
Exit code 1 if any index failed (the Actions run turns red and GitHub emails the repo owner)."""
import json, re, sys, datetime as dt
import requests

INDICES = ["NIFTY 100", "NIFTY 500", "NIFTY TOTAL MARKET", "NIFTY MIDCAP 150", "NIFTY SMALLCAP 250",
           "NIFTY MIDSMALLCAP400 50:50", "NIFTY500 MULTICAP 50:25:25",
           "NIFTY 50", "NIFTY MIDSMALLCAP 400",
           "NIFTY 50 Hybrid Composite Debt 50:50 Index"]
ALIASES = {"NIFTY 50 Hybrid Composite Debt 50:50 Index": ["NIFTY 50 HYBRID COMPOSITE DEBT 50:50 INDEX", "Nifty 50 Hybrid Composite Debt 50:50 Index", "NIFTY 50 Hybrid Composite debt 50:50 Index", "NIFTY 50 HYBRID COMPOSITE DEBT 50:50 Index"]}
URL = "https://www.niftyindices.com/BackPage/getTotalReturnIndexString"
PRICE_URLS = ["https://www.niftyindices.com/Backpage.aspx/getHistoricaldatatabletoString", "https://www.niftyindices.com/BackPage.aspx/getHistoricaldatatabletoString", "https://www.niftyindices.com/BackPage/getHistoricaldatatabletoString", "https://www.niftyindices.com/Backpage/getHistoricaldatatabletoString"]
PAGE = "https://www.niftyindices.com/reports/historical-data"
UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) "
      "Chrome/124.0 Safari/537.36")
MON = {m: i + 1 for i, m in enumerate("jan feb mar apr may jun jul aug sep oct nov dec".split())}
FILE = "data/benchmarks.json"

def iso(txt):
    m = re.match(r"^(\d{1,2})[ -]([A-Za-z]{3})[a-z]*[ -](\d{4})$", str(txt).strip())
    return "%s-%02d-%02d" % (m.group(3), MON[m.group(2).lower()], int(m.group(1))) if m and m.group(2).lower() in MON else None

def pick_value(row):
    for k, v in row.items():
        kl = k.lower()
        if "total" in kl and "return" in kl and "net" not in kl:
            try: return float(str(v).replace(",", ""))
            except ValueError: return None
    return None

def main():
    try: store = json.load(open(FILE))
    except Exception: store = {"series": {}}
    store.setdefault("series", {})
    s = requests.Session(); s.headers["User-Agent"] = UA
    try:
        pg = s.get(PAGE, timeout=30).text
        print("PROBE html:", [pg[max(0,m.start()-160):m.end()+60].replace("\n"," ") for m in re.finditer(r"Composite Debt 50:50", pg)][:2])
        print("index names with HYBRID on the page:", sorted(set(re.findall(r">([^<>]*HYBRID[^<>]*)<", pg, re.I)))[:20])
    except Exception as e: pg = ""
    try: pass
    except Exception as e: print("warning: page visit failed:", e)
    try:
        for pu in ("https://www.niftyindices.com/BackPage/getHistoricaldatatabletoString",):
            for nm in ("NIFTY 50", "NIFTY 50 Hybrid Composite Debt 50:50 Index"):
                ci = "{'name':'%s','startDate':'01-Dec-2026','endDate':'15-Dec-2026','indexName':'%s'}" % (nm, nm)
                rr = s.post(pu, data=json.dumps({"cinfo": ci}), timeout=60, headers={"Content-Type": "application/json; charset=UTF-8", "X-Requested-With": "XMLHttpRequest", "Referer": PAGE})
                print("PROBE", nm, rr.status_code, rr.text[:300].replace("\n", " "))
        for nm in ("NIFTY 50 Hybrid Composite Debt 50:50 Index",):
            ci = "{'name':'%s','startDate':'01-Dec-2026','endDate':'15-Dec-2026','indexName':'%s'}" % (nm, nm)
            rr = s.post(URL, data=json.dumps({"cinfo": ci}), timeout=60, headers={"Content-Type": "application/json; charset=UTF-8", "X-Requested-With": "XMLHttpRequest", "Referer": PAGE})
            print("PROBE TRI", nm, rr.status_code, rr.text[:300].replace("\n", " "))
    except Exception as e: print("PROBE error", e)
    end = dt.date.today(); f = lambda d: d.strftime("%d-%b-%Y")
    FIRST = dt.date(2025, 10, 1)   # a new index (or one with a short history) is loaded from here, in 150-day pieces
    failed = []
    for name in INDICES:
        have = store["series"].get(name, {})
        full = (not have) or min(have) > "2025-10-10"
        wins, a = [], (FIRST if full else end - dt.timedelta(days=20))
        while a <= end:
            b = min(a + dt.timedelta(days=150), end); wins.append((a, b)); a = b + dt.timedelta(days=1)
        try:
            rows = []
            for start, stop in wins:
                part = []
                for nm in [name] + ALIASES.get(name, []):
                    cinfo = "{'name':'%s','startDate':'%s','endDate':'%s','indexName':'%s'}" % (nm, f(start), f(stop), nm)
                    r = s.post(URL, data=json.dumps({"cinfo": cinfo}), timeout=60, headers={
                        "Content-Type": "application/json; charset=UTF-8", "X-Requested-With": "XMLHttpRequest",
                        "Referer": PAGE, "Accept": "application/json, text/javascript, */*; q=0.01"})
                    if r.status_code != 200:
                        raise RuntimeError("HTTP %s: %s" % (r.status_code, r.text[:200].replace("\n", " ")))
                    part = json.loads(r.text); part = json.loads(part["d"] or "[]") if isinstance(part, dict) else part
                    if part:
                        print("  name accepted by niftyindices:", nm); break
                if not part and name in ALIASES:   # TRI not published for this index: use the price index (no dividends) and say so
                    for pu in PRICE_URLS:
                        for nm in [name] + ALIASES[name][:2]:
                            cinfo = "{'name':'%s','startDate':'%s','endDate':'%s','indexName':'%s'}" % (nm, f(start), f(stop), nm)
                            r = s.post(pu, data=json.dumps({"cinfo": cinfo}), timeout=60, headers={
                                "Content-Type": "application/json; charset=UTF-8", "X-Requested-With": "XMLHttpRequest",
                                "Referer": PAGE, "Accept": "application/json, text/javascript, */*; q=0.01"})
                            print("  price endpoint", pu.split("niftyindices.com")[1], nm, "HTTP", r.status_code, r.text[:60].replace("\n", " "))
                            try:
                                pp = json.loads(r.text); pp = json.loads(pp["d"] or "[]") if isinstance(pp, dict) else pp
                            except Exception:
                                pp = []
                            if pp:
                                print("  columns:", list(pp[0].keys()))
                                part = [{"Date": x.get("HistoricalDate") or x.get("Date"), "Total Returns Index": x.get("CLOSE") or x.get("Close")} for x in pp]
                                print("  price index used (no dividends):", nm); break
                        if part: break
                rows += part
            got = 0
            for row in rows:
                d = iso(next((row[k] for k in row if k.lower() in ("date", "historicaldate")), ""))
                v = pick_value(row)
                if d and v is not None:
                    store["series"].setdefault(name, {})[d] = v; got += 1
            if not got:
                raise RuntimeError("no usable rows. First row seen: %s" % (rows[0] if rows else "none"))
            print("%-30s %d value(s), latest %s" % (name, got, max(store["series"][name])))
        except Exception as e:
            failed.append(name); print("FAILED %-24s %s" % (name, e))
    store["updated"] = dt.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    for k in store["series"]: store["series"][k] = dict(sorted(store["series"][k].items()))
    json.dump(store, open(FILE, "w"), separators=(",", ":"))
    if failed: print("Failed:", ", ".join(failed)); sys.exit(1)

if __name__ == "__main__": main()
