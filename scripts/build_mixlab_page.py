#!/usr/bin/env python3
"""Build mixlab/index.html: the MIXLAB tool (source: scripts/mixlab.src.html) placed inside the shared page shell.
The tool lives in a shadow root, so its own styles and the site's styles never touch each other. Called by sync_routes.py."""
import os, re
import build_fund_pages as B

SRC = os.path.join(B.ROOT, "scripts", "mixlab.src.html")


def main():
    t = open(SRC, encoding="utf-8").read()
    css = re.search(r"\n<style>\n(.*?)</style>", t, re.S).group(1)
    body = t[t.index("<body>") + 6:t.index("<script>\n(function(){\nvar BASE")]
    js = re.search(r"<script>\n(\(function\(\)\{\nvar BASE.*?)</script>", t, re.S).group(1)
    css = css.replace(':root:not([data-theme="light"])', ':host(:not([data-theme]))').replace(':root[data-theme="dark"]', ':host([data-theme="dark"])').replace(":root{", ":host{")
    css = re.sub(r"(^|\n)body\{", r"\1.mxb{", css)
    css += "\n.mxb{background:transparent!important}.wrap{padding-inline:0!important}.mxh{font-family:var(--font-editorial);font-weight:500;font-size:clamp(30px,25.6px + 1.12vw,40px);line-height:1.2;letter-spacing:-.012em;margin:18px 0 8px}.hgr{color:var(--accent)}.lead{margin-top:0;color:var(--muted)}.sheet{z-index:60}#builder{min-height:565px}@media(max-width:1000px){#builder{min-height:640px}}\n"
    inner = ('<noscript><h1>MIXLAB: mix SIFs and test the result</h1></noscript><div id="mxHost"></div><template id="mxT"><style>%s</style><div class="mxb">%s</div></template>'
             '<script>(function(){var h=document.getElementById("mxHost"),r=h.attachShadow({mode:"open"}),d=document.documentElement,f=function(){h.setAttribute("data-theme",d.getAttribute("data-theme")||"dark")};'
             'f();new MutationObserver(f).observe(d,{attributes:true,attributeFilter:["data-theme"]});r.appendChild(document.getElementById("mxT").content.cloneNode(true));window.__mx=r})()</script>'
             '<script>%s</script>') % (css, body, js)
    url = B.SITE + "/mixlab/"
    title = "MIXLAB: mix 2 or 3 SIFs and test the result | SIF Radar"
    desc = "Choose two or three Specialised Investment Funds, set the split and see how the combined portfolio would have behaved on past data. Hypothetical, for education only."
    ld = B.breadcrumb_ld([("SIF Radar", B.SITE + "/home/"), ("MIXLAB", url)])
    page = B.put_in_shell(B.split_shell(), title, desc, url, ld, "@@MX@@")
    page = page.replace('<div class="fp">@@MX@@</div>', '<div class="mxp">' + inner.replace("\\", "\\") + "</div>")
    B.write(os.path.join(B.ROOT, "mixlab", "index.html"), page)
    print("built MIXLAB page")


if __name__ == "__main__":
    main()
