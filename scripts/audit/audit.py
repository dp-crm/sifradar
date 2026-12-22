import sys,json,time
from playwright.sync_api import sync_playwright
ROUTES=["home","screener","compare","performance","sif-labs","fund-personality","find-my-sif","what-if","fall-cushion","pain-meter","sif-news","nfo","feedback","is-sif-for-me","mixlab","live-strategies","fund-houses","industry-aum","funds","how-we-calculate","sif-expense-ratio","sif-glossary","about","learn/what-is-sif","fund/altiva-hybrid-long-short-fund"]
import os
BASE=os.environ.get("AUDIT_BASE","http://localhost:8765/")
OUT=os.environ.get("AUDIT_OUT","/tmp/sifradar_audit")
os.makedirs(OUT+"/shots",exist_ok=True)
JS=r"""
(()=>{
const vw=innerWidth,vh=innerHeight,touch=matchMedia('(pointer:coarse)').matches;
const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&s.opacity!=='0'};
const sel=e=>{let s=e.tagName.toLowerCase();if(e.id)s+='#'+e.id;else if(e.className&&typeof e.className==='string')s+='.'+e.className.trim().split(/\s+/).slice(0,2).join('.');return s};
const inScroller=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const o=getComputedStyle(p).overflowX;if((o==='auto'||o==='scroll'||o==='hidden')&&p.scrollWidth>p.clientWidth+1)return true}return false};
const out={vw,vh,touch,docOverflow:document.documentElement.scrollWidth-vw,bodyOverflow:document.body.scrollWidth-vw};
const over=[],clip=[],tap=[],small=[];
for(const e of document.querySelectorAll('body *')){
 if(!vis(e))continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e);
 if(s.position==='fixed'&&(r.left<0||r.right>vw+1)){over.push(sel(e)+' fixed '+Math.round(r.left)+'..'+Math.round(r.right))}
 else if(r.right>vw+2&&!inScroller(e)&&e.tagName!=='svg'&&!e.closest('svg')&&!e.closest('.tick')&&!e.closest('.scroll')&&!e.closest('.labnav')&&!e.closest('.sheet')){over.push(sel(e)+' '+Math.round(r.left)+'..'+Math.round(r.right))}
 if(e.children.length===0&&e.textContent.trim()&&!e.closest('svg')){
   const fs=parseFloat(s.fontSize);if(fs<10&&!e.closest('.tick')&&!e.closest('footer'))small.push(sel(e)+' '+fs+'px "'+e.textContent.trim().slice(0,24)+'"');
   if((s.overflow==='hidden'||s.overflowX==='hidden')&&s.textOverflow!=='ellipsis'&&e.scrollWidth>e.clientWidth+2&&!e.closest('.tick'))clip.push(sel(e)+' '+e.scrollWidth+'>'+e.clientWidth+' "'+e.textContent.trim().slice(0,24)+'"');
 }
 if(touch&&['BUTTON','A','INPUT','SELECT','SUMMARY'].includes(e.tagName)&&r.top<vh*3&&(r.height<32||(r.width<32&&r.height<36))&&!e.closest('svg')&&!e.disabled&&e.type!=='hidden')tap.push(sel(e)+' '+Math.round(r.width)+'x'+Math.round(r.height)+' "'+(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,18)+'"');
}
// fixed element overlaps
const fx=[...document.querySelectorAll('#bnav,#chatDock,.totop,#offBar,#chatFab')].filter(vis).map(e=>({n:sel(e),r:e.getBoundingClientRect()}));
const ov=[];for(let i=0;i<fx.length;i++)for(let j=i+1;j<fx.length;j++){const a=fx[i].r,b=fx[j].r;if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom)ov.push(fx[i].n+' x '+fx[j].n)}
out.fixedOverlap=ov;
const hb=document.querySelector('.brand,.logo,#logo');if(hb)out.brandClip=hb.scrollWidth-hb.clientWidth;
out.brokenImg=[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src.slice(-40));
out.over=[...new Set(over)].slice(0,6);out.clip=[...new Set(clip)].slice(0,6);out.tap=[...new Set(tap)];out.small=[...new Set(small)].slice(0,6);
out.ntap=out.tap.length;out.tap=out.tap.slice(0,6);
return out})()
"""
def run(engine,profiles,outf,theme="dark",shots=()):
    res=[]
    with sync_playwright() as p:
        b=getattr(p,engine).launch()
        for name,spec in profiles:
            kw=dict(p.devices[spec]) if isinstance(spec,str) else dict(viewport={"width":spec[0],"height":spec[1]},device_scale_factor=spec[2] if len(spec)>2 else 1,is_mobile=spec[3] if len(spec)>3 else False,has_touch=spec[3] if len(spec)>3 else False)
            if engine=="firefox":kw.pop("is_mobile",None)
            c=b.new_context(**kw)
            c.add_init_script("try{localStorage.setItem('sifHint',1);localStorage.setItem('sifTheme','%s');localStorage.setItem('sifSaved',JSON.stringify(['SIF-122','SIF-150','SIF-154']));localStorage.setItem('sifshort',JSON.stringify(['SIF-122','SIF-150','SIF-154']))}catch(e){}"%theme)
            pg=c.new_page();errs=[];bad=[]
            pg.on("pageerror",lambda e:errs.append(str(e)[:120]))
            pg.on("console",lambda m:errs.append("console:"+m.text[:100]) if m.type=="error" and "favicon" not in m.text and "Failed to load resource" not in m.text else None)
            pg.on("response",lambda r:bad.append(str(r.status)+" "+r.url[-50:]) if r.status>=400 and "accounts.google" not in r.url else None)
            for rt in ROUTES:
                try:
                    if rt=="fundwin":
                        pg.goto(BASE+"screener/");pg.wait_for_timeout(2500)
                        el=pg.query_selector("[data-open]")
                        if not el: continue
                        el.click();pg.wait_for_timeout(1800)
                    else:
                        pg.goto(BASE+rt+"/");pg.wait_for_timeout(5500 if rt in("fund-personality",) else 2600)
                    o=pg.evaluate(JS);o.update(dict(profile=name,engine=engine,route=rt,theme=theme));res.append(o)
                    if (name,rt) in shots:pg.screenshot(path=OUT+"/shots/%s_%s_%s.png"%(name.replace(' ','_'),rt,theme))
                except Exception as e:
                    res.append(dict(profile=name,engine=engine,route=rt,error=str(e)[:120]))
            res.append(dict(profile=name,engine=engine,route="_errors",errs=sorted(set(errs))[:8],bad=sorted(set(bad))[:8]))
            c.close()
        b.close()
    json.dump(res,open(outf,"w"))
if __name__=="__main__":
    cfg=sys.argv[1]
    P={
     "ios":("webkit",[("iPhone SE","iPhone SE"),("iPhone 12","iPhone 12"),("iPhone 15 Pro","iPhone 15 Pro"),("iPhone 14 Pro Max","iPhone 14 Pro Max"),("iPad Mini","iPad Mini"),("iPad Pro 11","iPad Pro 11")]),
     "android":("chromium",[("Galaxy S9+ 320","Galaxy S9+"),("Galaxy S8 360","Galaxy S8"),("Pixel 5","Pixel 5"),("Pixel 7","Pixel 7"),("Fold cover 280",(280,653,3,True)),("Galaxy Tab S4","Galaxy Tab S4")]),
     "winpc":("chromium",[("Win 1366x768",(1366,768)),("Win 1536x864",(1536,864)),("Win 1920x1080",(1920,1080)),("QHD 2560x1440",(2560,1440)),("Laptop 1280x720",(1280,720)),("Tablet land 1024x768",(1024,768,2,True))]),
     "mac":("webkit",[("Mac 1440x900",(1440,900,2)),("Mac 1280x800",(1280,800,2)),("Mac 1728x1117",(1728,1117,2))]),
     "ff":("firefox",[("FF 1366x768",(1366,768)),("FF 1920x1080",(1920,1080)),("FF mobile 390",(390,844,3,True))]),
    }
    P["light"]=("webkit",[("iPhone 12","iPhone 12"),("iPhone SE","iPhone SE"),("Mac 1440x900",(1440,900,2))])
    P["lightc"]=("chromium",[("Pixel 7","Pixel 7"),("Win 1366x768",(1366,768))])
    eng,prof=P[cfg]
    shots={(n,r) for n in ("iPhone 12","Pixel 7","Galaxy S8 360","Win 1366x768","Mac 1440x900","iPhone SE","Galaxy S9+ 320") for r in ("home","screener","compare","sif-labs","fund-personality","fundwin")}
    run(eng,prof,OUT+"/%s.json"%cfg,theme=("light" if cfg.startswith("light") else "dark"),shots=shots)
