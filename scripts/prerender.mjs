// Writes the app's own first screen into the page files, so a visitor sees the final page at once and nothing is replaced later.
// Runs the site's own script (assets/app.<hash>.js) in Node with the data files of this repo and an empty stand-in for the browser page.
// It changes: fund/<name>/index.html (whole fund view), fund-houses/, performance/, screener/, sif-news/, nfo/, compare/, sif-labs/ and industry-aum/ (their lists), and on every page the ticker, NAV date, scheme count and pressed button.
// The app compares data-h (a hash of the HTML) with what it would draw and leaves equal parts untouched. If anything fails, the page files stay as they were.
// Run after build_fund_pages.py / sync_routes.py:  node scripts/prerender.mjs
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const man=JSON.parse(fs.readFileSync(path.join(ROOT,'assets/manifest.json'),'utf8'));
let js=fs.readFileSync(path.join(ROOT,'assets',man.history[0].js),'utf8');
const HOOK='\n;globalThis.__app={S:S,renderFund:renderFund,renderAll:renderAll,fundPath:fundPath,put:put,hs36:hs36,peers:peers,$:$};\n';
const at=js.lastIndexOf('})();');if(at<0)throw new Error('end of the app script not found');
js=js.slice(0,at)+HOOK+js.slice(at);

const els=new Map(),noop=()=>{};
function mk(id){           // a stand-in element: remembers what is written to it, ignores everything else
  const own={id,innerHTML:'',textContent:'',hidden:false,value:'',dataset:{},style:{setProperty:noop},attrs:{},firstChild:null,options:[],selectedOptions:[],add:noop,children:[],childNodes:[],offsetWidth:900,offsetHeight:0,scrollWidth:0,clientWidth:0,scrollHeight:0,
    classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=String(v)},removeAttribute(k){delete this.attrs[k]},hasAttribute(k){return k in this.attrs},
    addEventListener:noop,removeEventListener:noop,appendChild:x=>x,insertBefore:x=>x,removeChild:x=>x,remove:noop,focus:noop,blur:noop,click:noop,scrollIntoView:noop,scrollTo:noop,
    querySelector:q=>sel(id+' '+q),querySelectorAll:()=>[],closest:()=>null,contains:()=>false,matches:()=>false,getBoundingClientRect:()=>({top:0,left:0,width:900,height:20,right:900,bottom:20}),
    getContext:()=>new Proxy({},{get:(_,k)=>k==='measureText'?()=>({width:10}):noop,set:()=>true}),cloneNode:()=>mk('')};
  const par={configurable:true,get(){return get('parent')}};if(id!=='parent')for(const k of ['parentNode','parentElement','firstElementChild','lastElementChild'])Object.defineProperty(own,k,par);
  return own}
const get=id=>{if(!els.has(id))els.set(id,mk(id));return els.get(id)};
const sel=q=>get('q:'+q);
const doc=Object.assign(mk('document'),{documentElement:Object.assign(mk('html'),{classList:{add:noop,remove:noop,toggle:noop,contains:c=>c==='mm'}}),body:mk('body'),head:mk('head'),
  getElementById:id=>/^(instCard|blip|alBox|staleBar|gpop|fpMore|offBar)$/.test(id)?null:get(id),querySelector:q=>sel(q),querySelectorAll:()=>[],createElement:t=>Object.assign(mk(''),{content:Object.assign(mk(''),{getElementById:()=>null})}),
  createComment:()=>mk(''),createTextNode:()=>mk(''),createElementNS:()=>mk(''),createDocumentFragment:()=>mk(''),visibilityState:'visible',hidden:false,referrer:'',title:'',activeElement:null,fonts:{ready:Promise.resolve(),load:()=>Promise.resolve([]),add:noop},cookie:''});
const store=()=>{const m={};return {getItem:k=>m[k]??null,setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]}}};
const loc={pathname:'/',search:'',hash:'',hostname:'www.sifradar.in',host:'www.sifradar.in',origin:'https://www.sifradar.in',protocol:'https:',href:'https://www.sifradar.in/',reload:noop,replace:noop};
const timers=new Set();
const later=(f,ms,...a)=>{const t=setTimeout(()=>{timers.delete(t);try{f(...a)}catch{}},ms);timers.add(t);return t};
async function fileFetch(u,o){
  const f=path.join(ROOT,String(u).split('?')[0].replace(/^https?:\/\/[^/]+/,''));
  if(!f.startsWith(path.join(ROOT,'data')+path.sep)||!fs.existsSync(f))return {ok:false,status:404,json:async()=>({}),text:async()=>''};   // only the repo's own data files, never the network
  const b=(o&&o.method==='HEAD')?'':fs.readFileSync(f,'utf8');return {ok:true,status:200,json:async()=>JSON.parse(b),text:async()=>b,headers:{get:()=>null}}}
const g={console:{log:noop,warn:noop,error:noop,info:noop},document:doc,location:loc,localStorage:store(),sessionStorage:store(),navigator:{userAgent:'prerender',onLine:true,language:'en-IN',platform:'',maxTouchPoints:0},
  history:{pushState:noop,replaceState:noop,state:null,scrollRestoration:'auto'},screen:{width:390,height:844},innerWidth:390,innerHeight:844,scrollY:0,devicePixelRatio:1,fetch:fileFetch,
  setTimeout:later,clearTimeout:t=>{clearTimeout(t);timers.delete(t)},setInterval:()=>0,clearInterval:noop,requestAnimationFrame:f=>later(f,0),cancelAnimationFrame:noop,
  matchMedia:()=>({matches:false,addEventListener:noop,addListener:noop}),getComputedStyle:()=>({fontSize:'14px',overflow:'',visibility:'',getPropertyValue:()=>''}),addEventListener:noop,removeEventListener:noop,dispatchEvent:noop,scrollTo:noop,
  CustomEvent:class{},Event:class{},Image:class{},Option:class{},Path2D:class{},FontFace:class{load(){return Promise.resolve(this)}},IntersectionObserver:class{observe(){}unobserve(){}disconnect(){}},ResizeObserver:class{observe(){}disconnect(){}},MutationObserver:class{observe(){}disconnect(){}},
  URL,URLSearchParams,Blob,TextEncoder,TextDecoder,btoa,atob,performance:{now:()=>Date.now(),getEntriesByType:()=>[]},crypto:globalThis.crypto,open:noop};
g.window=g;g.self=g;g.top=g;g.globalThis=g;
process.on('unhandledRejection',()=>{});
const ctx=vm.createContext(g);
async function until(f,what,ms=15000){const t=Date.now();while(!f()){if(Date.now()-t>ms)throw new Error('timed out: '+what);await new Promise(r=>setTimeout(r,10))}}

const START='<!--pre-->',END='<!--/pre-->';
const read=f=>fs.readFileSync(f,'utf8');
function fill(html,id,inner,h){      // puts HTML inside the element with this id; the element holds no nested tag of its own kind before the marker END
  const m=new RegExp('<([a-z0-9]+)([^>]*\\sid="'+id+'"[^>]*)>').exec(html);if(!m)throw new Error('no #'+id);
  const tag=m[1],attrs=m[2].replace(/ data-h="[^"]*"/,''),from=m.index+m[0].length;let to;
  if(html.startsWith(START,from))to=html.indexOf(END,from)+END.length;
  else{const re=new RegExp('<(/?)'+tag+'\\b[^>]*>','g');re.lastIndex=from;let d=1,x;while((x=re.exec(html))){d+=x[1]?-1:1;if(!d){to=x.index;break}}}
  if(to==null)throw new Error('no end of #'+id);
  return html.slice(0,m.index)+'<'+tag+attrs+(h?' data-h="'+h+'"':'')+'>'+START+inner+END+html.slice(to)}
export {fill};

async function main(){
  loc.pathname='/performance/';loc.href=loc.origin+loc.pathname;
  vm.runInContext(js,ctx,{timeout:20000});
  await until(()=>g.__app&&g.__app.S.ready&&g.__app.S.monthly&&g.__app.S.risk,'data');
  const A=g.__app,S=A.S,H=A.hs36;await until(()=>els.get('tk1')&&els.get('tk1').innerHTML,'ticker');
  const tick=els.get('tk1').innerHTML;
  const out={};
  const pick=(id)=>{const h=els.get(id)&&els.get(id).innerHTML;if(!h)throw new Error('nothing drawn in #'+id);return h};
  // parts that every page shows: ticker, scheme count, NAV date, the pressed button of the bottom bar
  const top=['stN','stD','stU'].map(id=>[id,els.get(id).textContent]);if(top.some(t=>!t[1]||t[1]==='–'))throw new Error('header numbers missing');
  const NAV={'index.html':'boards','home/index.html':'boards','performance/index.html':'quart','screener/index.html':'screen','compare/index.html':'short'};
  for(const d of ['sif-labs','find-my-sif','what-if','fall-cushion','pain-meter','fund-personality','mixlab'])NAV[d+'/index.html']='labs';
  const withTick=(x,f)=>{x=fill(x,'tk1',tick,H(tick));x=fill(x,'tk2',tick,H(tick));x=x.replace(/(<div[^>]*id="tick") hidden/,'$1');for(const [id,t] of top)x=x.replace(new RegExp('(<b id="'+id+'">)[^<]*'),'$1'+t);
    if(NAV[f]){const i=x.indexOf('id="bnav"');x=x.slice(0,i)+x.slice(i).replace(new RegExp('(data-t="'+NAV[f]+'" aria-pressed=)"false"'),'$1"true"')}return x};
  const show=(x,ids)=>{for(const q of ids)x=x.replace(new RegExp('(<button[^>]*'+q+'"[^>]*?) hidden'),'$1');return x},PP=['data-pt="pic','data-pt="pdf'];
  // on phones each heading folds its intro text; the page file already has that shape, so nothing moves
  const O='<script>if(innerWidth>=1100&&!document.documentElement.classList.contains("mm"))[].forEach.call(document.querySelectorAll("details.hd"),function(d){d.open=true})</script>';
  const fold=(x,id)=>{const i=x.indexOf('id="'+id+'"'),e=x.indexOf('</main>',i);
    x=x.slice(0,i)+x.slice(i,e).replace(/(<(h[12]) class="t"[^>]*>(?:(?!<\/\2>).)*<\/\2>)\s*(<p class="lead">[\s\S]*?<\/p>)/g,(m,a,_,b,o,all)=>/<summary>$/.test(all.slice(0,o))?m:'<details class="hd"><summary>'+a+'</summary>'+b+'</details>')+x.slice(e);
    return x.includes(O)?x:x.replace('</main>',()=>O+'</main>')};
  // screener
  S.tab='screen';try{A.renderAll()}catch{}
  {let x=read(path.join(ROOT,'screener/index.html'));const h=pick('tbl'),c=els.get('sfCount').textContent;if(!/^\d+ results/.test(c))throw new Error('screener count');x=fill(x,'tbl',h,H(h)).replace('id="tbl"','id="tbl" data-tab="s2"').replace(/( data-tab="s2")+/,'$1').replace(/(id="sfCount"[^>]*>)[^<]*/,'$1'+c);x=x.replace(/(data-st="all"[^>]*>)All funds[^<]*/,'$1All funds ('+parseInt(c)+')');x=fold(x,'v-screen');out['screener/index.html']=show(x,PP)}
  // SIF Lab
  S.tab='labs';A.renderAll();{let x=read(path.join(ROOT,'sif-labs/index.html'));const h=pick('labsBox');out['sif-labs/index.html']=fill(x,'labsBox',h,H(h))}
  // performance
  {let x=read(path.join(ROOT,'performance/index.html'));for(const id of ['pfSum','pfList','lead']){const h=pick(id);x=fill(x,id,h,H(h))}for(const id of ['pfPer','pfDir'])x=fill(x,id,pick(id));
x=fold(x,'v-quart');
    out['performance/index.html']=show(x,PP)}
  // fund houses
  await S.fs||0;S.tab='houses';A.renderAll();await until(()=>S.fs&&S.nfo,'factsheets and NFO list');A.renderAll();
  {let x=read(path.join(ROOT,'fund-houses/index.html'));for(const id of ['gpT-house','gpB-house']){const h=pick(id);x=fill(x,id,h,H(h))}out['fund-houses/index.html']=show(x,PP)}
  // industry AUM
  S.tab='aum';A.renderAll();{let x=read(path.join(ROOT,'industry-aum/index.html'));const h=pick('aumBox');x=fill(x,'aumBox',h,H(h));out['industry-aum/index.html']=show(x,PP)}
  // NFO list, news, compare (nothing chosen yet)
  S.tab='news';await until(()=>S.news&&S.news.length,'news');A.renderAll();{let x=read(path.join(ROOT,'sif-news/index.html'));const h=pick('newsAll');x=fold(fill(x,'newsAll',h,H(h)),'v-news');out['sif-news/index.html']=x}
  S.tab='nfo';A.renderAll();{let x=read(path.join(ROOT,'nfo/index.html'));const h=pick('nfoList');x=fill(fill(x,'nfoList',h,H(h)),'nfoNote',els.get('nfoNote').textContent);out['nfo/index.html']=show(x,PP)}
  S.tab='short';S.short=[];try{A.renderAll()}catch{}{let x=read(path.join(ROOT,'compare/index.html'));const h=pick('shortBox');out['compare/index.html']=fill(x,'shortBox',h,H(h))}
  // funds
  let n=0;const bad=[];
  S.tab='fund';
  for(const r of S.rows.filter(r=>r.growth&&r.plan==='Regular')){
    const p=A.fundPath(r),f=path.join(ROOT,p,'index.html');if(!fs.existsSync(f)){bad.push(p);continue}
    loc.pathname=p;const v=get('v-fund');v.innerHTML='';v._h=null;
    try{await A.renderFund(r.id)}catch{}          // the part after the HTML is written (charts) needs a real page
    const h=v.innerHTML;if(!h||!h.includes('class="fpg"')){bad.push(p);continue}
    let x=read(f);const more=/<div id="fpMore"[\s\S]*?(?=<\/div>\s*<\/section>|<!--\/more-->)/.exec(x);
    out[p.slice(1)+'index.html']={x,h,more:more?more[0]:null};n++}
  // every other page: only the shared parts
  const add=d=>{for(const e of fs.readdirSync(path.join(ROOT,d),{withFileTypes:true})){const f=(d?d+'/':'')+e.name;if(e.isDirectory()){if(!/^(\.|node_modules|data|assets|vendor|admin|manager|scripts|fonts|img|icons)/.test(e.name)&&f.split('/').length<3)add(f)}
    else if(e.name==='index.html'&&!out[f]){const x=read(path.join(ROOT,f));if(x.includes('id="tk1"'))out[f]=x}}};
  add('');const cmp=els.get('addShort').innerHTML||'';
  return {out,n,bad,withTick,show,PP,cmp,H}}
const r=await main();
let wrote=0;
for(const [f,v] of Object.entries(r.out)){
  let x;
  if(typeof v==='string')x=r.withTick(v,f);
  else{                       // fund page: keep the page's own <style> and its links to related funds, replace the simple first view
    const i=v.x.indexOf('id="v-fund"'),a=v.x.indexOf('>',i)+1,open=v.x.lastIndexOf('<section',i);
    const st=/<style>[\s\S]*?<\/style>/.exec(v.x.slice(a)),m=v.x.indexOf('<div id="fpMore"',a);
    let d=0,re=/<(\/?)section\b[^>]*>/g,e,q;re.lastIndex=open;while((q=re.exec(v.x))){d+=q[1]?-1:1;if(!d){e=q.index;break}}
    let more='';if(m>0&&m<e){let k=0,rd=/<(\/?)div\b[^>]*>/g,y;rd.lastIndex=m;while((y=rd.exec(v.x))){k+=y[1]?-1:1;if(!k){more=v.x.slice(m,y.index+6);break}}}
    if(e==null)throw new Error('section end '+f);
    x=r.withTick(v.x.slice(0,open)+'<section class="view" id="v-fund" data-h="'+r.H(v.h)+'">'+v.h+(more?'<div class="fp fpm">'+more+'</div>':'')+(st?st[0]:'')+v.x.slice(e),f);
    x=r.show(x,[...r.PP,'id="pgBack','id="saveFund','id="addShort']).replace('class="pgt" id="pgt"','class="pgt fd" id="pgt"');if(r.cmp)x=x.replace(/(id="addShort"[^>]*>)[\s\S]*?<\/button>/,(m,a)=>a+r.cmp+'</button>');
  }
  if(x!==read(path.join(ROOT,f))){fs.writeFileSync(path.join(ROOT,f),x);wrote++}}
console.log('prerendered',r.n,'fund pages, fund houses, performance, screener, news, NFO, compare, industry AUM; files written',wrote,r.bad.length?'; skipped '+r.bad.join(' '):'');
process.exit(0);
