"""Turns data/benchmarks.json into two plain, database-ready files and checks the data.

  data/index_master.csv  one row per index: index_code, display_name, feed_key, source, series_type,
                         first_date, last_date, rows
  data/index_values.csv  one row per index per day: date, index_code, value   (sorted, no blanks)

These two files load straight into any database (Postgres, MySQL, BigQuery, Sheets) with no change.
index_code never changes, even if the display name does.

Checks (exit code 1 = the Actions run turns red and GitHub emails the repo owner):
  - every index is present and has data
  - the newest value is not older than 5 days (a weekend plus a holiday is fine)
  - no index is missing a day that the other indices have (the newest 3 days are only warned about,
    because NSE publishes indices at slightly different times)
Spikes (a daily move above 10%) are printed as warnings only, so a real crash is not hidden."""
import csv, datetime as dt, json, sys

SRC = "data/benchmarks.json"
MASTER = [  # (index_code, display_name, feed_key)
    ("NIFTY50_TRI", "Nifty 50 TRI", "NIFTY 50"),
    ("NIFTY100_TRI", "Nifty 100 TRI", "NIFTY 100"),
    ("NIFTY200_TRI", "Nifty 200 TRI", "NIFTY 200"),
    ("NIFTY500_TRI", "Nifty 500 TRI", "NIFTY 500"),
    ("NIFTYTOTALMARKET_TRI", "Nifty Total Market TRI", "NIFTY TOTAL MARKET"),
    ("NIFTYMIDCAP150_TRI", "Nifty Midcap 150 TRI", "NIFTY MIDCAP 150"),
    ("NIFTYSMALLCAP250_TRI", "Nifty Smallcap 250 TRI", "NIFTY SMALLCAP 250"),
    ("NIFTYMIDSMALLCAP400_TRI", "Nifty MidSmallcap 400 TRI", "NIFTY MIDSMALLCAP 400"),
    ("NIFTYMIDSMALLCAP400_5050_TRI", "Nifty MidSmallcap400 50:50 TRI", "NIFTY MIDSMALLCAP400 50:50"),
    ("NIFTYMULTICAP_502525_TRI", "Nifty500 Multicap 50:25:25 TRI", "NIFTY500 MULTICAP 50:25:25"),
]

def main():
    store = json.load(open(SRC)); series = store["series"]
    errors, warns = [], []
    all_dates = sorted(set(d for _, _, k in MASTER for d in series.get(k, {})))
    recent = set(all_dates[-3:])
    today = dt.datetime.now(dt.timezone.utc).date()
    with open("data/index_values.csv", "w", newline="") as fv, open("data/index_master.csv", "w", newline="") as fm:
        wv, wm = csv.writer(fv, lineterminator="\n"), csv.writer(fm, lineterminator="\n")
        wv.writerow(["date", "index_code", "value"])
        wm.writerow(["index_code", "display_name", "feed_key", "source", "series_type", "first_date", "last_date", "rows"])
        for code, disp, key in MASTER:
            s = series.get(key) or {}
            if not s:
                errors.append("%s: no data" % code); continue
            ds = sorted(s)
            for d in ds: wv.writerow([d, code, s[d]])
            wm.writerow([code, disp, key, "niftyindices.com (NSE)", "total_return_index", ds[0], ds[-1], len(ds)])
            age = (today - dt.date.fromisoformat(ds[-1])).days
            if age > 5: errors.append("%s: newest value is %s (%d days old)" % (code, ds[-1], age))
            miss = [d for d in all_dates if d not in s and d >= ds[0]]
            hard = [d for d in miss if d not in recent]
            if hard: errors.append("%s: missing %d day(s), first %s" % (code, len(hard), hard[0]))
            soft = [d for d in miss if d in recent]
            if soft: warns.append("%s: not yet published for %s" % (code, ", ".join(soft)))
            for a, b in zip(ds, ds[1:]):
                if abs(s[b] / s[a] - 1) > 0.10: warns.append("%s: %.1f%% move %s to %s" % (code, (s[b] / s[a] - 1) * 100, a, b))
    for w in warns: print("WARN ", w)
    for e in errors: print("ERROR", e)
    print("index_master.csv / index_values.csv written: %d indices, %d dates, newest %s" % (len(MASTER), len(all_dates), all_dates[-1] if all_dates else "-"))
    if errors: sys.exit(1)

if __name__ == "__main__": main()
