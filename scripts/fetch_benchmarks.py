"""Downloads Total Returns Index values of 7 Nifty indices from niftyindices.com and merges them into
data/benchmarks.json  ({"updated": "...", "series": {"NIFTY 100": {"2026-12-14": 37196.35, ...}, ...}}).
Fetches the last 20 days each run and overwrites those days; older history in the file is kept.
Exit code 1 if any index failed (the Actions run turns red and GitHub emails the repo owner)."""
import json, re, sys, datetime as dt
import requests

INDICES = ["NIFTY 100", "NIFTY 500", "NIFTY TOTAL MARKET", "NIFTY MIDCAP 150", "NIFTY SMALLCAP 250",
           "NIFTY MIDSMALLCAP400 50:50", "NIFTY500 MULTICAP 50:25:25"]
URL = "https://www.niftyindices.com/Backpage.aspx/getTotalReturnIndexString"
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
    try: s.get(PAGE, timeout=30)
    except Exception as e: print("warning: page visit failed:", e)
    end = dt.date.today(); start = end - dt.timedelta(days=20)
    f = lambda d: d.strftime("%d-%b-%Y")
    failed = []
    for name in INDICES:
        cinfo = "{'name':'%s','startDate':'%s','endDate':'%s','indexName':'%s'}" % (name, f(start), f(end), name)
        try:
            r = s.post(URL, data=json.dumps({"cinfo": cinfo}), timeout=60, headers={
                "Content-Type": "application/json; charset=UTF-8", "X-Requested-With": "XMLHttpRequest",
                "Referer": PAGE, "Accept": "application/json, text/javascript, */*; q=0.01"})
            if r.status_code != 200:
                raise RuntimeError("HTTP %s: %s" % (r.status_code, r.text[:200].replace("\n", " ")))
            print("BODY", r.status_code, r.headers.get("content-type"), r.text[:300].replace("\n", " ")); rows = json.loads(json.loads(r.text).get("d") or "[]")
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
