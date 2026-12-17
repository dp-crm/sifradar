Nightly.gs writes data.json and news.json into this folder every night.

Index values (written by the Benchmark Daily GitHub job, twice each weekday)
  benchmarks.json   what the website reads: {"series": {"NIFTY 50": {"2026-12-16": 39032.39, ...}}}
  index_master.csv  one row per index: index_code (permanent id), display_name, feed_key, source,
                    series_type, first_date, last_date, rows
  index_values.csv  one row per index per day: date (YYYY-MM-DD), index_code, value
                    (Total Return Index, as published by NSE). Loads as-is into any database.
Moving to a database later: create the two tables from these columns, load the two CSVs once, then point
the daily job's last step at the database instead of the repo. index_code stays the same.
