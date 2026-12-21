"""Rows of the five rebuilt (derived) composites, newest data first.
data/derived.json is not refreshed every day (on 21 Dec 2026 it stopped at 16 Dec), while the nightly data.json
carries the live "Derived Indices" tab (columns I to M = composites A to E). Rows from the tab win; derived.json
fills any date the tab lacks. Returns (columns, rows) in derived.json's layout: ["Date", name A, ..., name E]."""
import json, os, re

NAMES = ["Equity-debt-gold-silver composite (derived)", "Altiva asset allocator composite (derived)",
         "Equity-debt-commodity composite (derived)", "Nifty 50 Hybrid Composite Debt 15:85 (derived)",
         "Nifty 50 Hybrid Composite Debt 50:50 (derived)"]

def _num(x):
    try: return float(str(x).replace(",", ""))
    except (TypeError, ValueError): return None

def load(root, data=None):
    byday = {}
    try:
        dv = json.load(open(os.path.join(root, "data", "derived.json")))
        idx = [dv["columns"].index(n) if n in dv["columns"] else None for n in NAMES]
        for r in dv["rows"]:
            byday[str(r[0])] = [(_num(r[i]) if i is not None and i < len(r) else None) for i in idx]
    except Exception:
        pass
    try:
        if data is None:
            data = json.load(open(os.path.join(root, "data", "data.json")))
        tab = data["sheets"].get("Derived Indices") or []
        for r in tab[1:]:
            d = str(r[0] if r else "")
            if not re.match(r"^\d{4}-\d{2}-\d{2}$", d):
                continue
            vals = [_num(r[8 + k]) if len(r) > 8 + k else None for k in range(5)]
            if any(v is not None for v in vals):
                old = byday.get(d, [None] * 5)
                byday[d] = [v if v is not None else o for v, o in zip(vals, old)]
    except Exception:
        pass
    rows = [[d] + byday[d] for d in sorted(byday)]
    return ["Date"] + NAMES, rows
