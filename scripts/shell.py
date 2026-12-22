#!/usr/bin/env python3
"""Shared page shell for every route, the fund pages and the root page.

Source of truth: index.src.html (the full single-file app, CSS and JS inline, edited as before).
If index.html still holds the full inline app (someone edited it the old way), it is promoted to index.src.html first.
get_shell() moves the big <style> and the big <script> into content-hashed files in assets/ and returns
(head, slim_body). Every generated page links the same two files, so a phone downloads them once.
The last 5 versions of the assets are kept so a page cached a few days ago still finds its files.
"""
import os, re, json, hashlib
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
KEEP = 5
BIG = 100000  # a style or script bigger than this is moved out


def _read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def _write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(s)


def has_big_inline(t):
    return any(len(m.group(1)) > BIG for m in re.finditer(r"<script[^>]*>(.*?)</script>", t, re.S))


def load_source():
    idx, src = os.path.join(ROOT, "index.html"), os.path.join(ROOT, "index.src.html")
    if os.path.exists(idx) and has_big_inline(_read(idx)):
        _write(src, _read(idx))  # index.html was edited as the full app: it becomes the source
    if not os.path.exists(src):
        raise SystemExit("index.src.html is missing and index.html is not the full app")
    return _read(src)


def _hash(s):
    return hashlib.sha1(s.encode("utf-8")).hexdigest()[:10]


def spans(m):
    """[(name, start, end)] of each app section in the text of <main>. Sections may hold inner <section> tags."""
    out, depth, at = [], 0, None
    for x in re.finditer(r"<section\b[^>]*>|</section>", m):
        if x.group(0)[1] == "/":
            depth -= 1
            if depth == 0:
                out.append((at[0], at[1], x.end()))
        else:
            if depth == 0:
                n = re.search(r'class="view[^"]*" id="v-(\w+)"', x.group(0))
                if not n:
                    raise SystemExit("unexpected section directly inside <main>: " + x.group(0))
                at = (n.group(1), x.start())
            depth += 1
    if depth:
        raise SystemExit("unbalanced <section> tags inside <main>")
    return out


def views(t):
    m = t[t.index("<main>"):t.index("</main>")]
    return {n: m[i:j] for n, i, j in spans(m)}


def waiting(t):
    """The sections the app keeps in memory until they are opened. All start hidden; the home headline is not an <h1> here."""
    v = views(t)
    v.pop("fund")
    v = {k: (x if re.match(r"<section[^>]* hidden", x) else x.replace("<section ", "<section hidden ", 1)) for k, x in v.items()}
    v["boards"] = re.sub(r'<h1 class="hero-h">(.*?)</h1>', r'<div class="hero-h">\1</div>', v["boards"], count=1, flags=re.S)
    return v


def only(body, tab):
    """Leaves one section (plus the empty fund section) in a page, so that Google does not read the same hidden text on every page."""
    i, j = body.index("<main>"), body.index("</main>")
    m = body[i:j]
    for n, a, b in reversed(spans(m)):
        if n not in (tab, "fund"):
            m = m[:a] + m[b:].lstrip()
    return body[:i] + m + body[j:]


def get_shell():
    t = load_source()
    st = [m for m in re.finditer(r"<style[^>]*>(.*?)</style>", t, re.S) if len(m.group(1)) > BIG]
    sc = [m for m in re.finditer(r"<script[^>]*>(.*?)</script>", t, re.S) if len(m.group(1)) > BIG]
    if len(st) != 1 or len(sc) != 1:
        raise SystemExit("expected exactly one big <style> and one big <script> in index.src.html, found %d and %d" % (len(st), len(sc)))
    st, sc = st[0], sc[0]
    css, js = st.group(1), sc.group(1)
    js = js.replace("var VH={},", "var VH=%s," % json.dumps(waiting(t), ensure_ascii=False, sort_keys=True).replace("</", "<\\/"), 1)
    cn, jn = "app.%s.css" % _hash(css), "app.%s.js" % _hash(js)
    for name, body in ((cn, css), (jn, js)):
        p = os.path.join(ASSETS, name)
        if not os.path.exists(p):
            _write(p, body)
    mp = os.path.join(ASSETS, "manifest.json")
    man = json.load(open(mp)) if os.path.exists(mp) else {"history": []}
    if not man["history"] or man["history"][0].get("css") != cn or man["history"][0].get("js") != jn:
        man["history"].insert(0, {"css": cn, "js": jn, "at": datetime.utcnow().strftime("%Y-%m-%d %H:%M")})
    man["history"] = man["history"][:KEEP]
    keep = {"manifest.json"}
    for h in man["history"]:
        keep.add(h["css"]); keep.add(h["js"])
    for f in os.listdir(ASSETS):
        if f not in keep:
            os.remove(os.path.join(ASSETS, f))
    _write(mp, json.dumps(man, indent=1) + "\n")
    # replace later one first so the earlier offsets stay valid
    parts = sorted([(st, '<link rel="preload" href="/assets/%s" as="script"><link rel="stylesheet" href="/assets/%s">' % (jn, cn)), (sc, '<script src="/assets/%s"></script>' % jn)],
                   key=lambda x: x[0].start(), reverse=True)
    slim = t
    for m, rep in parts:
        slim = slim[:m.start()] + rep + slim[m.end():]
    i = slim.index('<meta name="theme-color"')
    i = slim.index("\n", i) + 1
    return slim[:i], slim[i:]


def one_h1(body, tab=None):
    """Google reads one main heading per page. The hidden home headline stops being an <h1> on every other page,
    and the page's own headline becomes the <h1>."""
    body = re.sub(r'<h1 class="hero-h">(.*?)</h1>', r'<div class="hero-h">\1</div>', body, count=1, flags=re.S)
    if tab:
        i = body.index('id="v-%s"' % tab)
        j = body.index("</section>", i)
        sec = re.sub(r'<h2 class="t([^"]*)"([^>]*)>(.*?)</h2>', r'<h1 class="t\1"\2>\3</h1>', body[i:j], count=1, flags=re.S)
        body = body[:i] + sec + body[j:]
    return body
