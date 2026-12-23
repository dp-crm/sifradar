#!/usr/bin/env python3
"""Link-preview picture of the Industry AUM page: funds/industry-aum.png (1200 x 630).
Called by build_fund_pages.py, so the nightly job refreshes it. It lives in funds/ because that is a folder the job saves.
Numbers: Industry tab (AMFI) in data/slow.json, fund AUM in data/factsheet.json. If Pillow is missing it is installed; if that fails the old picture stays."""
import collections, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "funds", "industry-aum.png")
MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


def inr(v):
    s = str(int(round(v)))
    if len(s) <= 3:
        return s
    h, t = s[:-3], s[-3:]
    p = []
    while h:
        p.insert(0, h[-2:]); h = h[:-2]
    return ",".join(p) + "," + t


def load(n):
    with open(os.path.join(ROOT, "data", n), encoding="utf-8") as f:
        return json.load(f)


def main():
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        subprocess.run([sys.executable, "-m", "pip", "install", "-q", "pillow"], check=True)
        from PIL import Image, ImageDraw, ImageFont
    slow = load("slow.json")["sheets"]
    ind = [(r[0][:7], float(r[1]), float(r[2] or 0)) for r in slow["Industry"][1:] if len(r) > 2 and r[1]]
    ind.sort()
    last, prev = ind[-1], ind[-2]
    houses = {r[0].strip(): (r[2] or r[1]).strip() for r in slow["SIF Houses"][1:] if len(r) > 2 and r[0]}
    fs, by, seen = load("factsheet.json")["funds"], collections.Counter(), set()
    for r in load("data.json")["sheets"]["Returns"][1:]:
        x = fs.get(r[0])
        if "direct" in r[1].lower() or not x or x.get("aumCr") is None or r[1] in seen:
            continue
        seen.add(r[1]); by[houses.get(r[2].strip(), r[2])] += x["aumCr"]
    k = 2
    im = Image.new("RGB", (1200 * k, 630 * k), "#ffffff"); d = ImageDraw.Draw(im)
    F = lambda n, s: ImageFont.truetype(os.path.join(ROOT, "fonts", n), int(s * k))
    B, N, S, M = "pdf-inter-700.ttf", "pdf-inter-400.ttf", "pdf-serif-600.ttf", "pdf-mono-500.ttf"
    T = lambda x, y, s, f, c, a="la": d.text((x * k, y * k), s, font=f, fill=c, anchor=a)
    R = lambda x, y, w, h, c, r=0: d.rounded_rectangle((x * k, y * k, (x + w) * k, (y + h) * k), r * k, fill=c)
    R(0, 0, 1200, 96, "#081c33")
    for r, w in ((26, 4), (14, 4)):
        d.ellipse(((66 - r) * k, (48 - r) * k, (66 + r) * k, (48 + r) * k), outline="#46c9bd", width=w * k)
    d.line((66 * k, 48 * k, 85 * k, 33 * k), fill="#46c9bd", width=4 * k)
    T(108, 26, "SIF", F(B, 34), "#ffffff"); T(172, 26, "Radar", F(B, 34), "#46c9bd")
    T(1156, 48, "www.sifradar.in", F(B, 24), "#ffffff", "rm")
    lab = MON[int(last[0][5:]) - 1] + " " + last[0][:4]
    T(44, 122, "SIF industry AUM", F(S, 46), "#0c2747"); T(44, 184, "Month-end " + lab + ", AMFI", F(N, 22), "#566362")
    T(44, 224, "Rs " + inr(last[1]) + " Cr", F(M, 58), "#0b6e6e")
    ch = (last[1] / prev[1] - 1) * 100
    T(44, 300, ("+" if ch >= 0 else "") + "%.1f%% in the month" % ch, F(B, 24), "#0f7a49" if ch >= 0 else "#b3382c")
    T(330, 300, "Net inflow Rs " + inr(last[2]) + " Cr", F(B, 24), "#14282a")
    bars = ind[-12:]; mx = max(b[1] for b in bars); w = 600 / len(bars)
    for i, b in enumerate(bars):
        h = 180 * b[1] / mx
        R(44 + i * w, 562 - h, w * .7, h, "#0b6e6e" if i == len(bars) - 1 else "#86bfbb", 4)
        T(44 + i * w + w * .35, 584, MON[int(b[0][5:]) - 1], F(N, 16), "#566362", "mm")
    R(690, 122, 466, 440, "#f4f8f9", 16); T(714, 142, "Largest fund houses", F(B, 24), "#0c2747"); T(714, 174, "AUM from AMC factsheets", F(N, 17), "#566362")
    top = by.most_common(6); mh = top[0][1] if top else 1
    for i, (n, a) in enumerate(top):
        y = 212 + i * 57
        T(714, y, n, F(B, 20), "#14282a"); T(1132, y, "Rs " + inr(a) + " Cr", F(M, 20), "#14282a", "ra")
        R(714, y + 30, 418, 10, "#dfeaf0", 5); R(714, y + 30, max(10, 418 * a / mh), 10, "#0b6e6e", 5)
    T(690, 580, "For education only, not a recommendation.", F(N, 15), "#566362", "lm")
    R(0, 596, 1200, 34, "#081c33", 0); T(44, 613, "AMFI Registered Mutual Fund Distributor & SIF Distributor", F(B, 21), "#ffffff", "lm"); T(1156, 613, "Deep Pocket Fintech Pvt Ltd | ARN-281808", F(N, 17), "#ffffff", "rm")
    im = im.resize((1200, 630), Image.LANCZOS).quantize(128)
    os.makedirs(os.path.dirname(OUT), exist_ok=True); im.save(OUT)
    print("built industry AUM link picture for", lab)


if __name__ == "__main__":
    main()
