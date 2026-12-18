Nightly.gs (Apps Script) writes these files into this folder every night. Only files whose content changed are committed, all in one commit.

data.json        meta + the daily tabs: Returns, Risk Metrics, Benchmark NAV, Derived Indices
slow.json        monthly or rarely edited tabs: Ranking, Fund Tags, Industry, SIF Houses, Scheme Benchmarks
nav/YYYY-MM.json one file per NAV month ({tab, values}). A closed month never changes, so it is not committed again.
news.json        the SIF News sheet (and news/YYYY-MM.json for older months)

The website joins them in the browser (makeShim in index.html). scripts/compute_parameters.py joins them with load_data().
Old single-file format (every tab inside data.json) still loads: a tab found in data.json wins over slow.json and nav/.
