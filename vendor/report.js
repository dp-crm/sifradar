/* SIF Radar report kit (22 Dec 2026). Draws the fund report (PDF), the comparison picture and the Screener picture.
   One set of drawing functions, two back ends: a canvas (pictures) and jsPDF (PDF). Page space is 1240 x 1754 in both. Loaded only when somebody asks for a report. */
(function(){
"use strict";
var W=1240,H=1754,NAVY="#0c2747",DEEP="#081c33",TEAL="#0b6e6e",TD="#0b5558",MINT="#46c9bd",INK="#14282a",MUT="#566362",LINE="#dde4e8",SOFT="#f4f8f9",HEAD="#dfeaf0",GOLD="#d9a63a",GOLDT="#fbf3dd",GOLDI="#8a5a00",GOOD="#0f7a49",BAD="#b3382c";
var QT={1:"#ddf0e5",2:"#dcefee",3:"#f7ecd2",4:"#f7dedb"},QC={1:GOOD,2:TEAL,3:GOLDI,4:BAD};
var FC=["#0b8f86","#17335f","#c98a12","#7a4bb5"],FT=["#e3f4f1","#e8eef7","#fbf3dd","#f1eaf9"];
var RISK="Investments in Specialized Investment Fund involves relatively higher risk including potential loss of capital, liquidity risk and market volatility. Please read all investment strategy related documents carefully before making the investment decision.";
var PFP="Consult your Personal Finance Professional (PFP) before taking a decision.";
var NUM=/^(\u20b9\s?|Rs\.? ?)?[+\-\u2212]?\d[\d,]*(\.\d+)?(%| Cr)?$/;
function rgb(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function pct(v,d){return v==null||isNaN(v)?"\u2013":(v>0?"+":"")+v.toFixed(d==null?2:d)+"%"}
function sg(v){return v==null||isNaN(v)?MUT:v>0?GOOD:v<0?BAD:INK}
function ticks(lo,hi,n){var span=(hi-lo)||1,raw=span/n,mag=Math.pow(10,Math.floor(Math.log(raw)/Math.LN10)),f=raw/mag,st=(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*mag,o=[];for(var v=Math.floor(lo/st+1e-9)*st;v<hi+st*.999;v+=st)o.push(Math.abs(v)<st/1e6?0:v);return o}
/* decimals an axis needs, so 2.5% is never printed as 3% */
function dc(s){s=Math.abs(s);return Math.abs(s-Math.round(s))<1e-6?0:Math.abs(s*10-Math.round(s*10))<1e-6?1:2}
function rrPath(x,y,w,h,r){var a=Array.isArray(r)?r:[r,r,r,r],k=.5523,o=[["M",x+a[0],y],["L",x+w-a[1],y]];
  if(a[1])o.push(["C",x+w-a[1]*(1-k),y,x+w,y+a[1]*(1-k),x+w,y+a[1]]);o.push(["L",x+w,y+h-a[2]]);if(a[2])o.push(["C",x+w,y+h-a[2]*(1-k),x+w-a[2]*(1-k),y+h,x+w-a[2],y+h]);
  o.push(["L",x+a[3],y+h]);if(a[3])o.push(["C",x+a[3]*(1-k),y+h,x,y+h-a[3]*(1-k),x,y+h-a[3]]);o.push(["L",x,y+a[0]]);if(a[0])o.push(["C",x,y+a[0]*(1-k),x+a[0]*(1-k),y,x+a[0],y]);return o}
function poly(p){return p.map(function(q,i){return [i?"L":"M",q[0],q[1]]})}
/* ---- back end 1: canvas ---- */
function canvasG(c){
  var G={pdf:false};
  G.path=function(cm,o){c.save();if(o.op!=null)c.globalAlpha=o.op;c.beginPath();cm.forEach(function(q){q[0]==="M"?c.moveTo(q[1],q[2]):q[0]==="L"?c.lineTo(q[1],q[2]):c.bezierCurveTo(q[1],q[2],q[3],q[4],q[5],q[6])});if(o.close!==false&&o.f)c.closePath();if(o.f){c.fillStyle=o.f;c.fill()}if(o.s){c.strokeStyle=o.s;c.lineWidth=o.lw||2;c.lineJoin=c.lineCap="round";if(o.close)c.closePath();c.stroke()}c.restore()};
  G.circ=function(x,y,r,o){c.save();if(o.op!=null)c.globalAlpha=o.op;c.beginPath();c.arc(x,y,r,0,7);if(o.f){c.fillStyle=o.f;c.fill()}if(o.s){c.strokeStyle=o.s;c.lineWidth=o.lw||2;c.stroke()}c.restore()};
  function font(t,px,o){return o.sr?"600 "+px+"px 'Source Serif 4',Georgia,serif":(o.m||NUM.test(t))?"500 "+px+"px 'IBM Plex Mono',ui-monospace,monospace":(o.b?700:500)+" "+px+"px Inter,system-ui,sans-serif"}
  G.wd=function(t,px,o){c.font=font(t,px,o||{});return c.measureText(t).width};
  G.t=function(t,x,y,px,o){o=o||{};t=String(t);c.save();if(o.op!=null)c.globalAlpha=o.op;c.font=font(t,px,o);c.fillStyle=o.c||INK;c.textAlign=o.al==="r"?"right":o.al==="c"?"center":"left";c.textBaseline="alphabetic";if(o.rot){c.translate(x,y);c.rotate(-o.rot*Math.PI/180);c.fillText(t,0,0)}else c.fillText(t,x,y+px*.76);c.restore()};
  G.link=function(){};return G}
/* ---- back end 2: jsPDF, millimetres, vector ---- */
function pdfG(doc){
  var K=210/W,PT=K*72/25.4,G={pdf:true};
  function A(t){return String(t==null?"":t).replace(/[\u2013\u2014\u2212]/g,"-").replace(/\u20b9\s?/g,"Rs ").replace(/\u2265/g,">=").replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\u2026/g,"..").replace(/[^\x20-\x7e\xa0-\xff]/g,"")}
  function st(o,f){var g=o.op!=null;if(g){doc.saveGraphicsState();doc.setGState(new doc.GState({opacity:o.op,"stroke-opacity":o.op}))}if(o.f){var a=rgb(o.f);doc.setFillColor(a[0],a[1],a[2])}if(o.s){var b=rgb(o.s);doc.setDrawColor(b[0],b[1],b[2]);doc.setLineWidth((o.lw||2)*K);doc.setLineJoin("round");doc.setLineCap("round")}f(o.f&&o.s?"FD":o.f?"F":"S");if(g)doc.restoreGraphicsState()}
  G.path=function(cm,o){st(o,function(m){var x=cm[0][1],y=cm[0][2],px=x,py=y,d=[];cm.slice(1).forEach(function(q){if(q[0]==="L"){d.push([(q[1]-px)*K,(q[2]-py)*K]);px=q[1];py=q[2]}else{d.push([(q[1]-px)*K,(q[2]-py)*K,(q[3]-px)*K,(q[4]-py)*K,(q[5]-px)*K,(q[6]-py)*K]);px=q[5];py=q[6]}});doc.lines(d,x*K,y*K,[1,1],m,!!(o.close||o.f))})};
  G.circ=function(x,y,r,o){st(o,function(m){doc.circle(x*K,y*K,r*K,m)})};
  function font(t,px,o){if(o.sr)doc.setFont("serif","bold");else if(o.m||NUM.test(t))doc.setFont("courier","normal");else doc.setFont("helvetica",o.b?"bold":"normal");doc.setFontSize(px*PT)}
  G.wd=function(t,px,o){t=A(t);font(t,px,o||{});return doc.getTextWidth(t)/K};
  G.t=function(t,x,y,px,o){o=o||{};t=A(t);if(!t)return;if(o.op!=null){doc.saveGraphicsState();doc.setGState(new doc.GState({opacity:o.op}))}font(t,px,o);var a=rgb(o.c||INK);doc.setTextColor(a[0],a[1],a[2]);var p={align:o.al==="r"?"right":o.al==="c"?"center":"left"};if(o.rot){p.angle=o.rot;doc.text(t,x*K,y*K,p)}else doc.text(t,x*K,(y+px*.76)*K,p);if(o.op!=null)doc.restoreGraphicsState()};
  G.link=function(x,y,w,h,u){doc.link(x*K,y*K,w*K,h*K,{url:u})};return G}
/* ---- shared parts ---- */
function kit(G){
  G.rect=function(x,y,w,h,f,op){G.path(poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),{f:f,op:op})};
  G.rr=function(x,y,w,h,r,f,s,lw){G.path(rrPath(x,y,w,h,r),{f:f,s:s,lw:lw,close:true})};
  G.ln=function(x1,y1,x2,y2,c,lw){G.path([["M",x1,y1],["L",x2,y2]],{s:c||LINE,lw:lw||2})};
  G.wrap=function(t,w,px,o){var L=[],cur="";String(t).split(/\s+/).forEach(function(q){var n=cur?cur+" "+q:q;if(cur&&G.wd(n,px,o)>w){L.push(cur);cur=q}else cur=n});if(cur)L.push(cur);return L};
  G.para=function(t,x,y,w,px,lh,o,max){var L=G.wrap(t,w,px,o);if(max&&L.length>max){L=L.slice(0,max);L[max-1]+="\u2026"}L.forEach(function(l,i){G.t(l,x,y+i*lh,px,o)});return L.length*lh};
  G.fit=function(t,w,px,mn,o){while(px>mn&&G.wd(t,px,o)>w)px--;return px};
  G.cut=function(t,w,px,o){t=String(t);if(G.wd(t,px,o)<=w)return t;while(t.length>4&&G.wd(t+"\u2026",px,o)>w)t=t.slice(0,-1);return t.replace(/\s+$/,"")+"\u2026"};
  return G}
var ICO={bars:[["r",3,13,4,8],["r",10,8,4,13],["r",17,3,4,18]],trend:[["p",3,18,9,11,13,15,21,6],["p",15,6,21,6,21,12]],layers:[["z",12,3,21,8,12,13,3,8],["p",3,12,12,17,21,12],["p",3,16,12,21,21,16]],shield:[["z",12,3,20,6,20,12,17,18,12,21,7,18,4,12,4,6]],target:[["c",11,13,8],["c",11,13,4],["p",11,13,20,4],["p",16,4,20,4,20,8]],scale:[["p",12,3,12,21],["p",7,21,17,21],["p",4,7,20,7],["z",4,7,7,14,1,14],["z",20,7,23,14,17,14]],cal:[["r",3,5,18,16],["p",3,10,21,10],["p",8,3,8,7],["p",16,3,16,7],["p",8,15,10,15],["p",14,15,16,15]],coins:[["c",9,9,6],["p",14,6,17,6,20,9,21,13,19,17,15,20,11,20,8,18],["p",7,8,11,8],["p",9,8,9,12]],funnel:[["z",3,4,21,4,14,12,14,19,10,21,10,12]],bulb:[["c",12,10,6],["p",9,17,15,17],["p",10,20,14,20]],medal:[["c",12,9,6],["p",8,14,7,21,12,18,17,21,16,14]],info:[["c",12,12,9],["p",12,11,12,17],["p",12,7,12,8]],grid:[["r",3,3,7,7],["r",14,3,7,7],["r",3,14,7,7],["r",14,14,7,7]],alert:[["z",12,3,22,20,2,20],["p",12,9,12,14],["p",12,17,12,17]]};
function icon(G,n,x,y,s,c,lw){var k=s/24,o={s:c,lw:lw||s/12};(ICO[n]||[]).forEach(function(q){if(q[0]==="r")G.rr(x+q[1]*k,y+q[2]*k,q[3]*k,q[4]*k,1.5*k,null,c,o.lw);else if(q[0]==="c")G.circ(x+q[1]*k,y+q[2]*k,q[3]*k,o);else{var p=[];for(var i=1;i<q.length;i+=2)p.push([x+q[i]*k,y+q[i+1]*k]);if(q[0]==="z")p.push(p[0]);G.path(poly(p),o)}})}
function logo(G,x,y,s){G.circ(x+s/2,y+s/2,s*.47,{s:MINT,lw:s*.075});G.circ(x+s/2,y+s/2,s*.26,{s:MINT,lw:s*.065});G.ln(x+s/2,y+s/2,x+s*.84,y+s*.24,MINT,s*.065);G.circ(x+s/2,y+s/2,s*.07,{f:MINT});
  G.t("SIF",x+s+20,y+s*.02,s*.62,{b:1,c:"#ffffff"});G.t("Radar",x+s+20+G.wd("SIF ",s*.62,{b:1}),y+s*.02,s*.62,{b:1,c:MINT});G.t("Learn. Analyse. Invest.",x+s+21,y+s*.72,s*.255,{c:"#dcebee"})}
function wm(G,y){G.t("sifradar.in",W/2-370,(y||H/2)+290,150,{b:1,c:NAVY,op:.06,rot:35})}
/* panel with a slanted heading tab; returns the y where content starts */
function panel(G,x,y,w,h,t,o){o=o||{};var hh=o.hh||46,bg=o.gold?GOLDT:o.col||NAVY,fc=o.gold?INK:"#ffffff",ix=x+18;
  G.rr(x,y,w,h,14,"#ffffff",LINE,2);
  var pxT=o.px||23,tw=G.wd(t,pxT,{b:1})+(o.sub?G.wd(o.sub,17,{})+12:0)+(o.ic?42:0)+36;
  if(o.gold)G.rr(x,y,w,hh,[14,14,0,0],GOLDT);else if(o.full||tw+60>w)G.rr(x,y,w,hh,[14,14,0,0],bg);else{G.rr(x,y,w,hh,[14,14,0,0],"#e6edf2");var e=x+tw;G.path([["M",x+14,y],["L",e+34,y],["L",e,y+hh],["L",x,y+hh],["L",x,y+14],["C",x,y+6,x+6,y,x+14,y]],{f:bg})}
  if(o.ic){icon(G,o.ic,ix,y+hh/2-14,28,o.gold?GOLDI:fc);ix+=42}
  G.t(t,ix,y+hh/2-pxT*.38,pxT,{b:1,c:fc});if(o.sub)G.t(o.sub,ix+G.wd(t,pxT,{b:1})+12,y+hh/2-6,17,{c:fc});return y+hh}
/* line graph in percent; s: [{p:[[time,pct]],c,area}] */
function graph(G,x,y,w,h,s,o){o=o||{};var lo=0,hi=0,t0=1/0,t1=-1/0;s.forEach(function(q){q.p.forEach(function(p){if(p[1]<lo)lo=p[1];if(p[1]>hi)hi=p[1];if(p[0]<t0)t0=p[0];if(p[0]>t1)t1=p[0]})});
  var tk=ticks(lo,hi,o.n||5);lo=tk[0];hi=tk[tk.length-1];var L=70,R=10,B=30,x0=x+L,x1=x+w-R,y1=y+h-B,X=function(t){return x0+(t-t0)/((t1-t0)||1)*(x1-x0)},Y=function(v){return y1-(v-lo)/((hi-lo)||1)*(y1-y)},d=dc((tk[1]||1)-(tk[0]||0));
  s.forEach(function(q){q.d=[];var n=q.p.length,st=Math.max(1,Math.floor(n/260));q.p.forEach(function(p,i){if(i%st&&i!==n-1)return;q.d.push([X(p[0]),Y(p[1])])});if(q.area&&q.d.length>1)G.path(poly([[q.d[0][0],Y(lo)]].concat(q.d,[[q.d[q.d.length-1][0],Y(lo)]])),{f:q.area,op:.55})});
  tk.forEach(function(v){G.ln(x0,Y(v),x1,Y(v),v===0?"#9fb0b8":"#e2e8ec",v===0?2:1.5);G.t((v>0?"+":"")+v.toFixed(d)+"%",x0-10,Y(v)-7,16,{c:MUT,al:"r"})});
  var nd=o.nd||4;for(var i=0;i<=nd;i++){var t=t0+(t1-t0)*i/nd;G.t(new Date(t).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"UTC"}),X(t),y1+12,16,{c:MUT,al:i===0?"l":i===nd?"r":"c"})}
  s.slice().reverse().forEach(function(q){if(q.d.length>1)G.path(poly(q.d),{s:q.c,lw:q.lw||3.6})})}
/* dots: pts [{x,y,c,l,r}] */
function scatter(G,x,y,w,h,pts,o){var xs=pts.map(function(p){return p.x}),ys=pts.map(function(p){return p.y}),a=Math.min.apply(null,xs),b=Math.max.apply(null,xs),e=Math.min.apply(null,ys),f=Math.max.apply(null,ys),px=(b-a)*.12||1,py=(f-e)*.14||1,xt=ticks(Math.max(0,a-px),b+px,5),yt=ticks(e-py,f+py,4);
  a=xt[0];b=xt[xt.length-1];e=yt[0];f=yt[yt.length-1];var L=96,R=22,B=62,x0=x+L,x1=x+w-R,y1=y+h-B,X=function(v){return x0+(v-a)/(b-a)*(x1-x0)},Y=function(v){return y1-(v-e)/(f-e)*(y1-y)},dx=dc(xt[1]-xt[0]),dy=dc(yt[1]-yt[0]);
  xt.forEach(function(v){G.ln(X(v),y,X(v),y1,"#e2e8ec",1.5);G.t(v.toFixed(dx)+"%",X(v),y1+10,16,{c:MUT,al:"c"})});yt.forEach(function(v){G.ln(x0,Y(v),x1,Y(v),v===0?"#9fb0b8":"#e2e8ec",v===0?2:1.5);G.t((v>0?"+":"")+v.toFixed(dy)+"%",x0-10,Y(v)-7,16,{c:MUT,al:"r"})});
  G.t(o.xl,(x0+x1)/2,y1+38,17,{b:1,al:"c"});G.t(o.yl,x+18,(y+y1)/2+G.wd(o.yl,17,{b:1})/2,17,{b:1,rot:90});
  pts.slice().reverse().forEach(function(p){var r=p.r||14;G.circ(X(p.x),Y(p.y),r,{f:p.c,op:p.l?1:.8});if(p.l)G.t(p.l,X(p.x),Y(p.y)-r*.42,r*1.12,{b:1,c:"#ffffff",al:"c"})})}
function qr(G,url,x,y,s){var q=window.qrcode(0,"M");q.addData(url);q.make();var n=q.getModuleCount(),k=s/(n+4);G.rr(x,y,s,s,6,"#ffffff");for(var a=0;a<n;a++)for(var b=0;b<n;b++)if(q.isDark(a,b))G.rect(x+(b+2)*k,y+(a+2)*k,k+.3,k+.3,NAVY)}
/* ---------------- fund report ---------------- */
function fundHead(G,d){G.rect(0,0,W,150,NAVY);
  for(var i=0;i<9;i++)G.path([["M",500+i*15,150],["C",600+i*10,70+i*7,690,150-i*13,800+i*9,0]],{s:"#1f8f97",lw:1.6,op:.5});
  G.path(poly([[860,150],[884,132],[W,132],[W,150]]),{f:GOLD});logo(G,70,26,92);
  G.t("Research Report",W-44,24,34,{sr:1,c:"#ffffff",al:"r"});G.t("Specialised Investment Fund (SIF)",W-44,66,20,{c:"#ffffff",al:"r"});G.t("Fact Sheet: "+(d.fsMonth||"not available")+"   |   NAV Date: "+d.navDate,W-44,98,18,{b:1,c:"#f2d48c",al:"r"})}
function fundFoot(G,i,n){G.rect(0,H-86,W,9,GOLD);G.rect(0,H-78,W,78,NAVY);G.circ(74,H-39,15,{s:"#ffffff",lw:2.5});G.ln(59,H-39,89,H-39,"#ffffff",2);G.path([["M",74,H-54],["C",62,H-46,62,H-32,74,H-24],["C",86,H-32,86,H-46,74,H-54]],{s:"#ffffff",lw:2});
  G.t("sifradar.in",102,H-50,26,{b:1,c:"#ffffff"});G.link(56,H-66,220,54,"https://www.sifradar.in");G.t("India's Platform for SIF Research & Analysis",W/2+40,H-49,22,{sr:1,c:"#ffffff",al:"c"});G.t("Page "+i+" of "+n,W-44,H-48,20,{c:"#ffffff",al:"r"})}
function rows2(G,x,y,w,rs,o){var rh=o.rh||34;rs.forEach(function(q,i){if(i%2===0)G.rect(x+2,y+i*rh,w-4,rh,SOFT);G.t(q[0],x+20,y+i*rh+rh/2-7,18,{b:o.lb,c:INK});var t=String(q[1]),mw=w-(o.vx||w*.5)-22;if(o.right)G.t(t,x+w-22,y+i*rh+rh/2-8,19,{b:1,c:q[2]||INK,al:"r"});else G.t(G.cut(t,mw,18,{}),x+(o.vx||w*.5),y+i*rh+rh/2-7,18,{c:q[2]||INK})})}
function bullets(G,x,y,w,L,col,max){var n=0;L.forEach(function(t){if(n>=max)return;var k=G.wrap(t,w-26,18,{}).length;if(n+k>max)return;G.rect(x,y+n*27+n*0+3,11,11,col);G.para(t,x+26,y+n*27,w-26,18,25,{});n+=k;y+=9});return y+n*27}
function fund(G,d,newPage){
  var X=60,TW=W-120,GP=18,pages=1,y=0,ON=d.on;
  fundHead(G,d);wm(G);
  /* title */
  var px=54,L=G.wrap(d.name,660,px,{sr:1});while(L.length>2&&px>40){px-=2;L=G.wrap(d.name,660,px,{sr:1})}y=186;L.forEach(function(l){G.t(l,X+18,y,px,{sr:1,c:DEEP});y+=px*1.08});
  var sub=[d.house,d.cat,d.plan].filter(Boolean),sx=X+18,sy=Math.max(y+10,300);sub.forEach(function(s,i){if(i){G.ln(sx+13,sy-1,sx+13,sy+19,"#8a979c",2);sx+=26}G.t(s,sx,sy,20,{});sx+=G.wd(s,20,{})});
  G.path(poly([[826,196],[W-44,196],[W-44,306],[W-62,322],[790,322]]),{f:GOLD});G.path(poly([[826,192],[W-44,192],[W-44,298],[W-62,314],[792,314]]),{f:GOLDT});icon(G,"bars",846,226,56,GOLDI,4);G.t("RESEARCH VIEW",924,224,19,{});var rv=d.view,rp=G.fit(rv,W-60-924,26,18,{b:1});G.t(rv,924,256,rp,{b:1});
  /* four figures */
  y=350;G.ln(X,y,W-X,y);var k4=[["layers","NAV",d.nav,"("+d.navDate+")",INK],["coins","Fund AUM",d.aum||"\u2013",d.aum?"("+d.aumOn+")":"(not printed yet)",INK],["trend","Since first NAV",pct(d.since),"("+(d.sinceCagr?"yearly":"absolute")+")",sg(d.since)],["shield","Max drawdown",d.dd==null?"\u2013":d.dd.toFixed(2)+"%","(since first NAV)",d.dd==null?MUT:BAD]],cw=TW/4;
  k4.forEach(function(q,i){var x=X+i*cw;if(i)G.ln(x,y+14,x,y+124,LINE,2);G.circ(x+50,y+68,37,{f:GOLDT});icon(G,q[0],x+30,y+48,40,GOLDI,3);G.t(q[1],x+102,y+26,18,{});G.t(q[2],x+102,y+54,G.fit(q[2],cw-112,28,18,{b:1}),{b:1,c:q[4]});G.t(q[3],x+102,y+94,17,{c:MUT})});y+=138;G.ln(X,y,W-X,y);y+=20;
  /* blocks: a row holds one or two panels, a missing panel gives its room to the other */
  var R=[],half=(TW-GP)/2,add=function(h,a){a=a.filter(Boolean);if(a.length)R.push([h,a])};
  add(300,[{w:half+30,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Fund at a Glance",{full:1});var g=d.glance,rh=Math.min(36,(h-50)/g.length);rows2(G,x,c+2,w,g,{rh:rh,lb:1,vx:210})}},{w:half-30,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Key Takeaway",{gold:1,ic:"target"});bullets(G,x+24,c+18,w-46,d.take,GOLD,8)}}]);
  if(ON.perf&&d.lines.length)add(404,[{w:TW,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Performance: Fund vs Benchmark",{sub:"(since first NAV)"}),lx=x+w/2-300;G.ln(lx,c+24,lx+36,c+24,NAVY,5);G.t("Fund",lx+46,c+16,17,{b:1});if(d.lines[1]){G.ln(lx+130,c+24,lx+166,c+24,GOLD,5);G.t("Benchmark ("+d.bm+")",lx+176,c+16,17,{b:1})}graph(G,x+14,c+48,w-34,h-108,[{p:d.lines[0],c:NAVY,area:"#dceaf4"}].concat(d.lines[1]?[{p:d.lines[1],c:GOLD}]:[]),{})}}]);
  add(360,[ON.perf&&{w:half,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Returns",{ic:"bars",full:1}),a=w*.42,b=w*.29;G.rect(x+2,c,a-2,32,HEAD);G.rect(x+a,c,b,32,TEAL);G.rect(x+a+b,c,b-2,32,"#f3dd9f");G.t("Period",x+20,c+9,18,{b:1});G.t("Fund",x+a+b/2,c+9,18,{b:1,c:"#ffffff",al:"c"});G.t("Benchmark",x+a+b*1.5,c+9,18,{b:1,al:"c"});var n=d.rets.length,rh=(h-46-34)/n;d.rets.forEach(function(q,i){var yy=c+32+i*rh;if(i%2)G.rect(x+2,yy,w-4,rh,SOFT);G.t(q[0],x+20,yy+rh/2-7,18,{});G.t(pct(q[1]),x+a+b/2,yy+rh/2-8,19,{b:1,c:sg(q[1]),al:"c"});G.t(pct(q[2]),x+a+b*1.5,yy+rh/2-8,19,{c:q[2]==null?MUT:INK,al:"c"})})}},
    ON.risk&&{w:half,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Risk & Reward",{ic:"scale",sub:"(6 months, yearly)",full:1});rows2(G,x,c+1,w,d.risk,{rh:(h-50)/d.risk.length,right:1})}}]);
  if(ON.facts&&d.fs)add(d.top.length||d.cap.length?390:310,[d.mix.length&&{w:half+36,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Portfolio Composition",{sub:"(AMC factsheet)"}),cx=x+162,cy=c+(h-46)/2-4,ro=122,ri=72,pos=d.mix.filter(function(q){return q[1]>0}).sort(function(a,b){return (b[2]?-1:b[1])-(a[2]?-1:a[1])}),sum=pos.reduce(function(a,q){return a+q[1]},0),a0=-Math.PI/2,DC=[NAVY,"#5cc7bf",GOLD,"#7fb2dc","#a78bca","#c3cdd1"];
      pos.forEach(function(q,i){var a1=a0+q[1]/sum*Math.PI*2,P=[],n=Math.max(2,Math.ceil((a1-a0)/.05));for(var j=0;j<=n;j++){var t=a0+(a1-a0)*j/n;P.push([cx+ro*Math.cos(t),cy+ro*Math.sin(t)])}for(j=n;j>=0;j--){t=a0+(a1-a0)*j/n;P.push([cx+ri*Math.cos(t),cy+ri*Math.sin(t)])}G.path(poly(P),{f:DC[pos[i]&&pos[i][2]?5:i%5],s:"#ffffff",lw:2});a0=a1});
      G.t(pos[0][0],cx,cy-26,19,{b:1,al:"c"});G.t(pos[0][1]+"%",cx,cy+3,25,{b:1,al:"c"});var lx=x+322,lw=w-346,ly=c+22,it=d.mix.map(function(q){var i=pos.indexOf(q);return [q[0],q[1],i<0?"#b9c4c9":DC[pos[i]&&pos[i][2]?5:i%5]]}),rh=Math.min(40,(h-46-40-(d.cap.length?34:0))/(it.length+d.cap.length));
      it.forEach(function(q){G.rr(lx,ly,20,20,4,q[2]);G.t(q[0],lx+34,ly+3,18,{});G.t(q[1]+"%",lx+lw,ly+2,18,{b:1,al:"r"});G.ln(lx,ly+rh-8,lx+lw,ly+rh-8,LINE,1.5);ly+=rh});
      if(d.cap.length){ly+=4;G.t("Equity by company size",lx,ly,16,{b:1,c:MUT});ly+=28;d.cap.forEach(function(q){G.t(q[0],lx,ly+3,18,{});G.rr(lx+92,ly+4,lw-152,13,6,HEAD);if(q[1]>3)G.rr(lx+92,ly+4,(lw-152)*Math.min(1,q[1]/100),13,6,TEAL);G.t(q[1]+"%",lx+lw,ly+2,18,{b:1,al:"r"});ly+=rh-2})}}},
    d.top.length&&{w:half-36,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Top "+d.top.length+" Holdings",{sub:"(% of NAV)",full:1});var rh=Math.min(33,(h-52)/d.top.length);d.top.forEach(function(q,i){var yy=c+3+i*rh;if(i%2===0)G.rect(x+2,yy,w-4,rh,SOFT);G.t((i+1)+".",x+18,yy+rh/2-7,17,{});G.t(G.cut(q[0],w-160,17,{}),x+54,yy+rh/2-7,17,{});G.t(q[1].toFixed(2)+"%",x+w-20,yy+rh/2-7,18,{b:1,al:"r"})})}}]);
  if(ON.perf&&d.roll)add(300,[{w:TW,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Rolling 3-Month Return",{}),r=d.roll,it=[["Latest",r.last],["Median",r.med],["Best",r.best],["Worst",r.worst],["Positive",null,r.pos+"%"]],cw=w/5;it.forEach(function(q,i){if(i)G.ln(x+i*cw,c+12,x+i*cw,c+62,LINE,2);G.t(q[0],x+i*cw+cw/2,c+14,17,{b:1,al:"c"});G.t(q[2]||pct(q[1]),x+i*cw+cw/2,c+39,21,{b:1,c:q[2]?INK:sg(q[1]),al:"c"})});G.ln(x+20,c+72,x+w-20,c+72,LINE,2);graph(G,x+14,c+88,w-34,h-46-98,[{p:r.p,c:GOOD,area:"#d9efe3"}],{n:3,nd:2})}}]);
  add(176,[ON.rank&&{w:half+110,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Monthly Category Rank",{}),n=d.ranks.length;if(!n){G.t("No completed month with a rank yet.",x+24,c+44,18,{c:MUT});return}var sl=Math.max(n,5),cw=(w-36-(sl-1)*8)/sl;d.ranks.forEach(function(q,i){var bx=x+18+i*(cw+8);G.rr(bx,c+14,cw,h-46-28,8,QT[q[1]]);G.t(q[0],bx+cw/2,c+26,16,{b:1,al:"c"});G.t("Q"+q[1],bx+cw/2,c+50,24,{b:1,c:QC[q[1]],al:"c"});if(q[2])G.t("("+q[2]+")",bx+cw/2,c+82,16,{al:"c"})})}},
    ON.cons&&{w:half-110,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Consistency",{ic:"medal"}),q=d.cons;if(!q||q.score==null){G.para(q&&q.n?"Needs 3 ranked months. This fund has "+q.n+".":"No ranked month yet.",x+24,c+40,w-48,18,26,{c:MUT});return}G.rr(x+w/2-128,c+18,62,38,8,GOLDT);G.t("C"+q.mode,x+w/2-97,c+28,22,{b:1,al:"c"});G.t("Score: "+q.score+" / 100",x+w/2-48,c+28,21,{b:1});G.t("Most months in Q"+q.mode+" ("+q.cnt[q.mode-1]+" of "+q.n+")",x+w/2,c+72,17,{al:"c"});var bx=x+30,bw=w-60;q.cnt.forEach(function(v,i){if(v){G.rect(bx,c+100,v/q.n*bw-2,12,QC[i+1]);bx+=v/q.n*bw}})}}]);
  if(ON.track&&d.lv>=0)add(128,[{w:TW,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Track Record",{sub:d.days?"("+d.days+" days of NAV)":""}),lv=[["Too early","under 3 months"],["Early","3 to 6 months"],["Building","6 to 12 months"],["A year or more","12 months or more"]],cw=(w-48)/4;lv.forEach(function(q,i){var on=i===d.lv,bx=x+24+i*cw;G.rr(bx,c+12,cw-5,58,6,on?TEAL:HEAD);G.t(q[0],bx+cw/2,c+22,18,{b:1,c:on?"#ffffff":INK,al:"c"});G.t(q[1],bx+cw/2,c+47,16,{c:on?"#ffffff":INK,al:"c"})})}}]);
  add(232,[ON.track&&d.checks.length&&{w:half+130,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Market & Diversification Checks",{}),a=w*.4,b=w*.15;G.rect(x+2,c,w-4,30,HEAD);G.t("Check",x+20,c+8,17,{b:1});G.t("Result",x+a+b/2,c+8,17,{b:1,al:"c"});G.t("What it says",x+a+b+16,c+8,17,{b:1});var rh=(h-46-34)/Math.max(3,d.checks.length);d.checks.forEach(function(q,i){var yy=c+32+i*rh;if(i)G.ln(x+16,yy,x+w-16,yy,LINE,1.5);var L=G.wrap(q[0],a-30,16,{}).slice(0,2);L.forEach(function(l,j){G.t(l,x+20,yy+rh/2-(L.length*21)/2+j*21+2,16,{})});G.t(q[1],x+a+b/2,yy+rh/2-8,18,{b:1,c:q[3]||INK,al:"c"});var M=G.wrap(q[2],w-a-b-36,16,{}).slice(0,2);M.forEach(function(l,j){G.t(l,x+a+b+16,yy+rh/2-(M.length*21)/2+j*21+2,16,{})})})}},
    {w:half-130,f:function(x,y,w,h){var c=panel(G,x,y,w,h,"Important Context",{gold:1,ic:"info"});var yy=c+16;d.ctx.forEach(function(t){var n=G.wrap(t,w-62,16,{}).length;if(yy+n*22>y+h-6)return;G.rect(x+20,yy+2,10,10,GOLD);G.para(t,x+40,yy,w-62,16,22,{});yy+=n*22+8})}}]);
  add(150,[{w:TW,f:function(x,y,w,h){G.rr(x,y,w,h,14,SOFT,LINE,2);G.t("Disclaimer",x+22,y+16,18,{b:1,c:NAVY});var o=y+40;o+=G.para(RISK+" Past performance may or may not be sustained in future. This report is for education and is not a recommendation. "+PFP,x+22,o,w-44,15,20,{c:INK});var t="Calculations and methods: www.sifradar.in/how-we-calculate";G.t(t,x+22,o+6,15,{b:1,c:TEAL});G.link(x+22,o,G.wd(t,15,{b:1}),22,"https://www.sifradar.in/how-we-calculate/");
    var dx=x+w-22;d.docs.slice().reverse().forEach(function(q){var ww=G.wd(q[0],15,{b:1});G.t(q[0],dx,o+6,15,{b:1,c:TEAL,al:"r"});G.link(dx-ww,o,ww,22,q[1]);dx-=ww+22});if(d.docs.length)G.t("AMC documents:",dx,o+6,15,{c:MUT,al:"r"});G.t("Deep Pocket Fintech Pvt Ltd  |  ARN-281808  |  Made on "+d.stamp,x+22,o+30,14,{c:MUT})}}]);
  R.forEach(function(r){if(y+r[0]>H-96){newPage();pages++;fundHead(G,d);wm(G);y=180}
    var tot=r[1].reduce(function(a,b){return a+b.w},0),av=TW-GP*(r[1].length-1),x=X;r[1].forEach(function(b){var w=b.w/tot*av;b.f(x,y,w,r[0]);x+=w+GP});y+=r[0]+GP});
  return pages}
/* ---------------- pictures ---------------- */
function picHead(G,t1,t2,qrUrl){G.rect(0,0,W,H,"#ffffff");G.rect(0,0,W,134,DEEP);G.path(poly([[1032,134],[1120,0],[1186,0],[1098,134]]),{f:"#16a394"});G.path(poly([[1060,134],[1098,134],[1186,0],[W,0],[W,134]]),{f:TEAL,op:.75});G.path(poly([[1140,134],[1228,0],[W,0],[W,134]]),{f:"#38c9b4",op:.55});
  var x=54;if(qrUrl){qr(G,qrUrl,36,14,106);G.ln(176,22,176,112,"#ffffff",2);x=214}logo(G,x,21,92);if(t1){G.ln(x+464,22,x+464,112,"#ffffff",2);G.t(t1,x+504,34,31,{b:1,c:"#ffffff"});G.t(t2,x+504,76,23,{c:"#ffffff"})}}
function picTitle(G,t,s,l1,l2,y){G.t(t,52,y,56,{sr:1,c:DEEP});G.t(s,54,y+68,26,{c:MUT});G.rect(54,y+110,108,6,"#16a394");
  var w=Math.max(G.wd(l1,20,{b:1}),G.wd(l2,18,{}))+92,x=W-44-w;G.rr(x,y+4,w,78,12,SOFT,LINE,2);icon(G,"cal",x+20,y+25,36,TEAL);G.t(l1,x+72,y+20,20,{b:1,c:TD});G.t(l2,x+72,y+48,18,{})}
function picFoot(G,verb,url,wq){var y=H-150;G.ln(44,y,W-44,y,"#c8d3d7",2);var x=54;if(wq){qr(G,url,44,y+14,118);x=184}
  G.t(verb,x,y+28,20,{});G.t("www.sifradar.in",x,y+56,38,{b:1,c:TEAL});G.t("Deep Pocket Fintech Pvt Ltd  |  ARN-281808",x,y+106,15,{c:MUT});var dx=wq?610:560;G.ln(dx,y+20,dx,y+124,"#8a979c",2);G.para("For education only, not a recommendation. "+RISK+" Past performance may or may not be sustained in future. "+PFP,dx+22,y+18,W-dx-66,14,18.5,{c:MUT});G.rect(0,H-14,W,14,DEEP);G.path(poly([[880,H],[896,H-14],[W,H-14],[W,H]]),{f:"#16a394"})}
function compare(G,d){
  var X=34,TW=W-68,n=d.f.length,ab="ABCD",mixd=!d.same,y=158;picHead(G,"Investment Research Report","Strategy Comparison & Analysis");
  picTitle(G,"SIF Strategy Comparison","Returns, risk and portfolio facts, side by side","Research Snapshot","NAV as on "+d.navDate,y);y=294;
  if(mixd){G.rr(X,y,TW,82,12,GOLDT,GOLD,2);icon(G,"alert",X+22,y+20,42,GOLDI,3.5);G.t("Different categories, so this is not a like for like comparison",X+84,y+15,22,{b:1,c:GOLDI});G.t(G.cut(d.catText+". They follow different rules and carry different risks, so naming a better one makes no sense.",TW-108,17,{}),X+84,y+48,17,{});y+=96}
  /* fund cards */
  var gp=16,cw=(TW-gp*(n-1))/n,ch=n<3?134:178;
  d.f.forEach(function(f,i){var x=X+i*(cw+gp);G.rr(x,y,cw,ch,12,FT[i],LINE,2);G.circ(x+44,y+(n<3?ch/2:42),26,{f:FC[i]});G.t(ab[i],x+44,y+(n<3?ch/2:42)-11,27,{b:1,c:"#ffffff",al:"c"});
    var nx=x+84,nw=n<3?cw-250:cw-98,px=22,L=G.wrap(f.name,nw,px,{b:1});while(L.length>2&&px>17){px--;L=G.wrap(f.name,nw,px,{b:1})}L.slice(0,2).forEach(function(l,k){G.t(l,nx,y+18+k*(px+5),px,{b:1,c:DEEP})});
    var ly=n<3?y+80:y+82;G.t(G.cut(f.cat,nw+(n<3?0:0),17,{b:1}),n<3?nx:x+18,ly,17,{b:1,c:TD});G.t(G.cut("Style: "+f.style,n<3?nw:cw-36,17,{}),n<3?nx:x+18,ly+24,17,{});
    if(n<3){G.ln(x+cw-152,y+18,x+cw-152,y+ch-18,"#b9c8cd",2);G.t("NAV",x+cw-136,y+20,16,{c:MUT});G.t(f.nav,x+cw-136,y+40,20,{b:1});G.t("First NAV",x+cw-136,y+76,16,{c:MUT});G.t(f.first,x+cw-136,y+97,17,{b:1})}
    else{G.ln(x+18,y+134,x+cw-18,y+134,"#b9c8cd",1.5);G.t("NAV "+f.nav,x+18,y+147,16,{b:1});G.t("From "+f.first,x+cw-18,y+147,16,{al:"r"})}});y+=ch+16;
  /* returns strip */
  var rk=[["1M return",2],["3M return",3],["6M return",4],["12M return",5],["Since first NAV",-1]],rw=TW/5,rhh=44+n*30+8;G.rr(X,y,TW,rhh,12,SOFT,LINE,2);rk.forEach(function(q,i){var x=X+i*rw;if(i)G.ln(x,y+14,x,y+rhh-14,"#b9c8cd",2);G.t(q[0],x+22,y+14,18,{b:1,c:TD});d.f.forEach(function(f,j){var v=q[1]<0?f.since:f.ret[q[1]];G.circ(x+33,y+52+j*30,11,{f:FC[j]});G.t(ab[j],x+33,y+47+j*30,13,{b:1,c:"#ffffff",al:"c"});G.t(pct(v),x+58,y+42+j*30,23,{b:1,c:sg(v)})})});y+=rhh+16;
  /* what is left is shared by graphs, table and conclusion */
  var foot=H-150-14,tr=d.rows.length,ch3=204,avail=foot-y-ch3-32,trh=Math.min(36,Math.max(27,Math.floor((avail-300)/(tr+2.4)))),th=46+10+34+tr*trh+12,gh=avail-th;if(gh>420)gh=420;
  var gw=TW*.56,c=panel(G,X,y,gw,gh,"Cumulative Performance",{ic:"bars",col:TD,sub:"(from "+d.from+")"});
  if(d.f.some(function(f){return f.line.length>1})){graph(G,X+10,c+20,gw-30,gh-46-62,d.f.map(function(f,i){return {p:f.line,c:FC[i],area:i===0?"#e3f4f1":null}}),{nd:3});var lx=X+90;d.f.forEach(function(f,i){G.ln(lx,y+gh-22,lx+34,y+gh-22,FC[i],6);G.t("Fund "+ab[i],lx+44,y+gh-29,17,{b:1});lx+=150})}else G.t("Not enough common NAV history for a graph.",X+30,c+60,18,{c:MUT});
  var sx=X+gw+16,sw=TW-gw-16;c=panel(G,sx,y,sw,gh,"Risk and Return",{ic:"target",col:TD,sub:d.sc?"("+d.scPer+")":""});if(d.sc)scatter(G,sx+6,c+22,sw-16,gh-46-34,d.sc.map(function(p){return {x:p.y,y:p.x,c:FC[p.i],l:ab[p.i],r:17}}),{xl:"Ups and downs, yearly (std deviation)",yl:"Return"});else G.para("Needs at least 3 months of NAV for two or more of these funds.",sx+30,c+60,sw-60,18,26,{c:MUT});y+=gh+16;
  /* key comparison */
  c=panel(G,X,y,TW,th,"Key Comparison",{ic:"scale",col:TD})+10;var mw=236,iw=n<3?330:n===3?276:0,fw=(TW-32-mw-iw)/n,tx=X+16;G.rect(tx,c,TW-32,34,HEAD);G.t("Measure",tx+14,c+9,18,{b:1});d.f.forEach(function(f,i){G.rect(tx+mw+i*fw,c,fw-2,34,FC[i]);G.t("Fund "+ab[i],tx+mw+i*fw+fw/2,c+9,18,{b:1,c:"#ffffff",al:"c"})});if(iw)G.t("What the numbers say",tx+mw+n*fw+16,c+9,18,{b:1});c+=34;
  d.rows.forEach(function(q,k){var yy=c+k*trh;if(k%2)G.rect(tx,yy,TW-32,trh,SOFT);G.t(q.l,tx+14,yy+trh/2-7,17,{b:1});q.v.forEach(function(v,i){var t=G.cut(v[0],fw-16,18,{b:1});G.t(t,tx+mw+i*fw+fw/2,yy+trh/2-8,18,{b:1,c:v[1]||INK,al:"c"})});if(iw)G.t(G.cut(q.s,iw-24,16,{}),tx+mw+n*fw+16,yy+trh/2-7,16,{c:MUT})});y+=th+16;
  /* conclusion and holdings */
  var qh=foot-y,qw=TW*.52;c=panel(G,X,y,qw,qh,"Conclusion",{ic:"bulb",col:TD});G.rr(X+2,c,qw-4,qh-48,[0,0,12,12],"#eef7f5");var cy=c+16;d.end.forEach(function(t){var L=G.wrap(t,qw-48,18,{});if(cy+L.length*24>y+qh-6)return;L.forEach(function(l){G.t(l,X+24,cy,18,{});cy+=24});cy+=6});
  var hx=X+qw+16,hw=TW-qw-16;c=panel(G,hx,y,hw,qh,"What They Hold",{ic:"grid",col:TD,sub:"(AMC factsheet)"});var MC={Equity:NAVY,Debt:"#7fb2dc",Commodity:GOLD,Cash:"#5cc7bf",Derivatives:"#a78bca","Not listed":"#c3cdd1"},used={},hr=Math.min(30,(qh-46-40)/n);
  d.f.forEach(function(f,i){var yy=c+12+i*hr;G.circ(hx+32,yy+10,10,{f:FC[i]});G.t(ab[i],hx+32,yy+5,12,{b:1,c:"#ffffff",al:"c"});var ps=f.mix.filter(function(q){return q[1]>0}),s=ps.reduce(function(a,q){return a+q[1]},0),bx=hx+54,bw=hw-76-92;if(!ps.length)G.t("Not printed yet",bx,yy+2,16,{c:MUT});else ps.forEach(function(q){used[q[0]]=1;var w=q[1]/s*bw;G.rect(bx,yy+1,Math.max(1,w-1.5),19,MC[q[0]]||MUT);if(w>62)G.t(Math.round(q[1])+"%",bx+w/2,yy+5,14,{b:1,c:q[0]==="Equity"?"#ffffff":INK,al:"c"});bx+=w});G.t(f.fsm||"\u2013",hx+hw-18,yy+4,14,{c:MUT,al:"r"})});
  var kx=hx+22,ky=y+qh-24;Object.keys(used).forEach(function(k){G.rect(kx,ky,13,13,MC[k]);G.t(k,kx+20,ky-1,15,{});kx+=G.wd(k,15,{})+42});
  wm(G,980);picFoot(G,"Explore, compare and analyse SIFs at","https://www.sifradar.in/compare",true)}
function screener(G,d){
  var X=36,TW=W-72,y=160;picHead(G,"","","https://www.sifradar.in/screener");picTitle(G,"SIF Screener Report",d.sub,"Screening run",d.stamp,y);y=300;
  /* criteria and summary */
  var a=TW*.44,h1=62+d.crit.length*34+12;h1=Math.max(h1,212);G.rr(X,y,a,h1,14,"#ffffff",LINE,2);G.rr(X,y,a,56,[14,14,0,0],"#e3f4f1");icon(G,"funnel",X+24,y+12,32,TEAL);G.t("Screening Criteria",X+74,y+19,23,{b:1,c:DEEP});d.crit.forEach(function(q,i){var yy=y+66+i*34;if(i)G.ln(X+24,yy-2,X+a-24,yy-2,LINE,1.5);G.t(q[0],X+26,yy+9,18,{});G.t(G.cut(q[1],a-236,18,{b:1}),X+210,yy+9,18,{b:1})});
  var bx=X+a+16,bw=TW-a-16;G.rr(bx,y,bw,h1,14,"#f3f7fc",LINE,2);G.rr(bx,y,bw,56,[14,14,0,0],"#e4ecf7");icon(G,"bars",bx+24,y+12,32,TEAL);G.t("Results Summary",bx+74,y+19,23,{b:1,c:DEEP});d.sum.forEach(function(q,i){var cw=bw/3,x=bx+i*cw,my=y+56+(h1-56)/2;if(i)G.ln(x,my-46,x,my+46,"#c3cfd9",2);var p=G.fit(q[0],cw-26,36,22,{b:1});G.t(q[0],x+cw/2,my-38,p,{b:1,c:q[3]||DEEP,al:"c"});G.t(q[1],x+cw/2,my+8,18,{al:"c"});if(q[2])G.t(q[2],x+cw/2,my+32,G.fit(q[2],cw-14,15,11,{}),{c:MUT,al:"c"})});y+=h1+18;
  /* table */
  var foot=H-150-16,endH=118,rh=40,gh=Math.min(430,foot-y-endH-18-18-(48+62+d.rows.length*rh)-14);while(gh<330&&rh>30){rh--;gh=Math.min(430,foot-y-endH-36-(48+62+d.rows.length*rh)-14)}
  var tt="Top Screened Funds",ts="(ranked by "+d.perL+" return)",tw=74+G.wd(tt,24,{b:1})+12+G.wd(ts,18,{})+24;G.path(poly([[X,y],[X+tw+30,y],[X+tw,y+48],[X,y+48]]),{f:TD});icon(G,"medal",X+20,y+9,30,"#ffffff");G.t(tt,X+68,y+15,24,{b:1,c:"#ffffff"});G.t(ts,X+80+G.wd(tt,24,{b:1}),y+18,18,{c:"#ffffff"});y+=56;
  var C=[["#",44],["Fund",0],["Category",184],["AUM (\u20b9 Cr)",118]].concat(d.pers.map(function(p){return [p,86]}),[["Bumpiness",112],["Worst fall",108]]),sum=C.reduce(function(s,q){return s+q[1]},0);C[1][1]=TW-sum;var xs=[X];C.forEach(function(q,i){xs.push(xs[i]+q[1])});
  G.rect(X,y,TW,62,HEAD);var np=d.pers.length;G.t("Returns",(xs[4]+xs[4+np])/2,y+8,17,{b:1,al:"c"});G.t("Risk, since first NAV",(xs[4+np]+xs[6+np])/2,y+8,17,{b:1,al:"c"});C.forEach(function(q,i){var hi=i-4===d.hi&&i>=4&&i<4+np;if(hi)G.rect(xs[i],y+30,q[1],32,TEAL);var two=i>=4;G.t(q[0],i===1?xs[1]+12:(xs[i]+xs[i+1])/2,two?y+38:y+24,17,{b:1,c:hi?"#ffffff":INK,al:i===1?"l":"c"})});y+=62;
  var npx=19;d.rows.forEach(function(r){npx=Math.min(npx,G.fit(r.n,C[1][1]-22,19,16,{b:1}))});
  d.rows.forEach(function(r,k){var yy=y+k*rh;if(k%2)G.rect(X,yy,TW,rh,SOFT);if(d.hi>=0)G.rect(xs[4+d.hi],yy,C[4+d.hi][1],rh,"#e0f2ee");G.t(String(k+1),(xs[0]+xs[1])/2,yy+rh/2-8,17,{al:"c"});G.t(G.cut(r.n,C[1][1]-22,npx,{b:1}),xs[1]+12,yy+rh/2-npx*.42,npx,{b:1,c:DEEP});G.t(r.cat,(xs[2]+xs[3])/2,yy+rh/2-7,16,{al:"c"});G.t(r.aum,xs[4]-16,yy+rh/2-8,18,{al:"r"});r.v.forEach(function(v,i){G.t(pct(v),(xs[4+i]+xs[5+i])/2,yy+rh/2-8,18,{c:sg(v),al:"c"})});G.t(r.vol==null?"\u2013":r.vol.toFixed(1)+"%",(xs[4+np]+xs[5+np])/2,yy+rh/2-8,18,{al:"c"});G.t(r.dd==null?"\u2013":r.dd.toFixed(1)+"%",(xs[5+np]+xs[6+np])/2,yy+rh/2-8,18,{c:r.dd==null?MUT:BAD,al:"c"})});
  y+=d.rows.length*rh;G.ln(X,y,X+TW,y,LINE,2);xs.slice(1,-1).forEach(function(x){G.ln(x,y-d.rows.length*rh,x,y,LINE,1.5)});y+=20;
  /* scatter and category bars */
  var w1=TW*.52,c=panel(G,X,y,w1,gh,"Risk and Return",{ic:"target",col:TD,sub:"("+d.perL+")"});if(d.pts.length>1){scatter(G,X+6,c+18,w1-18,gh-46-58,d.pts.map(function(p){return {x:p.x,y:p.y,c:p.k?TEAL:"#a9b6bb",l:p.k?String(p.k):"",r:p.k?14:8}}),{xl:"How bumpy, yearly",yl:d.perS+" return"});var ly=y+gh-26;G.circ(X+110,ly+6,9,{f:TEAL});G.t("Funds in the table",X+126,ly-1,16,{});var ot=d.pts.filter(function(p){return !p.k}).length;if(ot){G.circ(X+330,ly+6,8,{f:"#a9b6bb"});G.t("Other matching funds ("+ot+")",X+346,ly-1,16,{})}}else G.t("Not enough data for a graph.",X+30,c+50,18,{c:MUT});
  var x2=X+w1+16,w2=TW-w1-16;c=panel(G,x2,y,w2,gh,d.catT,{ic:"bars",col:TD,sub:"("+d.perS+" average)",px:22});var mx=Math.max.apply(null,d.cats.map(function(q){return Math.abs(q[1])}).concat([.1])),neg=d.cats.some(function(q){return q[1]<0}),bh=Math.min(62,(gh-46-30)/Math.max(1,d.cats.length)),lx=x2+206,bw2=w2-206-104;d.cats.forEach(function(q,i){var yy=c+16+i*bh,w=Math.abs(q[1])/mx*bw2;G.t(q[0],lx-12,yy+bh/2-16,17,{al:"r",b:1});G.t(q[2]+(q[2]===1?" fund":" funds"),lx-12,yy+bh/2+6,14,{al:"r",c:MUT});G.rect(lx,yy+bh/2-16,Math.max(3,w),32,q[1]<0?"#e5a49c":i===0?TD:"#63c7bb");G.t(pct(q[1],1),lx+Math.max(3,w)+10,yy+bh/2-9,20,{b:1,c:sg(q[1])})});G.ln(lx,c+12,lx,c+16+d.cats.length*bh,"#8a979c",2);y+=gh+18;
  /* conclusion */
  var eh=foot-y;G.rr(X,y,TW,eh,14,"#e9f5f3",LINE,2);icon(G,"bulb",X+22,y+eh/2-28,54,TEAL,3.5);G.t("Conclusion",X+96,y+eh/2-13,30,{b:1,c:TD});G.ln(X+292,y+18,X+292,y+eh-18,"#b9d2ce",2);var L=G.wrap(d.end,TW-292-46,18,{}),lh=Math.min(26,(eh-16)/L.length);L.forEach(function(l,i){G.t(l,X+314,y+eh/2-L.length*lh/2+i*lh+4,18,{})});
  wm(G,1000);picFoot(G,"Explore, screen and analyse SIFs at","https://www.sifradar.in/screener",false)}
window.SIFREP={foot:fundFoot,canvas:function(c){return kit(canvasG(c))},pdf:function(d){return kit(pdfG(d))},fund:fund,compare:compare,screener:screener};
})();
