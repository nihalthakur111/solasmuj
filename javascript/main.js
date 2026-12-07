var F=[
{n:"Uttarayan",r:"Gujarat and Makar Sankranti",m:"14 January",c1:"#2aa6a0",c2:"#1b5a9c",t:"The kite festival. A rooftop full of colour, string and friendly rivalry, with the whole campus looking up."},
{n:"Baisakhi",r:"Punjab and North India",m:"Mid-April",c1:"#f6a53a",c2:"#d9501d",t:"The harvest festival and Punjabi new year. Bhangra, dhol and langar, with the whole floor on its feet."},
{n:"Ambubachi Mela",r:"Assam and the North East",m:"June",c1:"#1b86c9",c2:"#0d3b66",t:"The annual gathering at the Kamakhya temple in Guwahati, brought to campus for students from the North East."},
{n:"Thrissur Pooram",r:"Kerala and the South",m:"April or May",c1:"#d9501d",c2:"#7a1f2e",t:"Decorated elephants, chenda drums and the kudamattam parasol show, the pageant Kerala waits for all year."}];
var tabs=document.getElementById("tabs"),panel=document.getElementById("panel");
function show(i){
 [].forEach.call(tabs.children,function(b,j){b.setAttribute("aria-selected",j===i)});
 var f=F[i];panel.style.setProperty("--c1",f.c1);panel.style.setProperty("--c2",f.c2);
 panel.innerHTML='<div><div class="meta">'+f.r+' · '+f.m+'</div><h3>'+f.n+'</h3><p>'+f.t+'</p></div><span class="tag">Coming to MUJ</span>';
}
F.forEach(function(f,i){
 var b=document.createElement("button");b.className="tab";b.setAttribute("role","tab");
 b.innerHTML='<strong>'+f.n+'</strong><span>'+f.r.split(" and ")[0]+'</span>';
 b.onclick=function(){show(i)};tabs.appendChild(b);
});
show(0);
document.querySelectorAll("[data-go]").forEach(function(a){a.addEventListener("click",function(){show(+a.dataset.go)})});

(function(){
 var c=document.getElementById("comet");
 if(!c)return;
 if(!matchMedia("(pointer:fine)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches){c.remove();return}
 var g=c.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2),W,H,tail=[],sparks=[],m={x:0,y:0,on:false},h={x:0,y:0},LIFE=420;
 function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
 size();addEventListener("resize",size);
 document.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;m.x=e.clientX;m.y=e.clientY;if(!m.on){m.on=true;h.x=m.x;h.y=m.y}});
 document.documentElement.addEventListener("mouseleave",function(){m.on=false});
 function frame(now){
  g.clearRect(0,0,W,H);
  var dark=document.documentElement.dataset.theme==="dark";
  g.globalCompositeOperation=dark?"lighter":"source-over";
  if(m.on){
   h.x+=(m.x-h.x)*.22;h.y+=(m.y-h.y)*.22;
   tail.push({x:h.x,y:h.y,t:now});
   if(Math.random()<.3)sparks.push({x:h.x,y:h.y,vx:(Math.random()-.5)*1.4,vy:(Math.random()-.5)*1.4+.25,t:now,r:Math.random()*1+.4});
  }
  while(tail.length&&now-tail[0].t>LIFE)tail.shift();
  while(sparks.length&&now-sparks[0].t>LIFE*1.4)sparks.shift();
  g.lineCap="round";g.lineJoin="round";
  for(var i=1;i<tail.length;i++){
   var a=(now-tail[i].t)/LIFE,k=1-a,hue=18,l=dark?(58+k*24):(56-k*8),p=tail[i-1],q=tail[i],r=tail[i+1]||q,s0={x:(p.x+q.x)/2,y:(p.y+q.y)/2},s1={x:(q.x+r.x)/2,y:(q.y+r.y)/2};
   g.beginPath();g.moveTo(s0.x,s0.y);g.quadraticCurveTo(q.x,q.y,s1.x,s1.y);
   g.strokeStyle="hsla("+hue+",95%,"+l+"%,"+(k*(dark?.22:.14))+")";g.lineWidth=k*11+1;g.stroke();
   g.strokeStyle="hsla("+hue+",95%,"+(dark?72:52)+"%,"+(k*(dark?.95:.8))+")";g.lineWidth=k*3.5+.5;g.stroke();
  }
  for(var j=0;j<sparks.length;j++){
   var s=sparks[j],ag=(now-s.t)/(LIFE*1.4),sx=s.x+s.vx*(now-s.t)*.04,sy=s.y+s.vy*(now-s.t)*.04;
   g.fillStyle="hsla(18,95%,"+(dark?70:52)+"%,"+((1-ag)*(dark?.9:.7))+")";
   g.beginPath();g.arc(sx,sy,s.r*(1-ag*.6),0,6.2832);g.fill();
  }
  if(m.on){
   var gr=g.createRadialGradient(h.x,h.y,0,h.x,h.y,14);
   gr.addColorStop(0,dark?"rgba(255,238,228,1)":"rgba(242,96,42,.95)");
   gr.addColorStop(.25,dark?"rgba(255,130,80,.85)":"rgba(242,96,42,.55)");
   gr.addColorStop(1,"rgba(242,96,42,0)");
   g.fillStyle=gr;g.beginPath();g.arc(h.x,h.y,14,0,6.2832);g.fill();
  }
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
})();

(function(){
 var cv=document.getElementById("nexus"),cf=document.getElementById("nexusF"),img=document.querySelector(".hero-logo img");
 if(!cv||!cf||!img)return;
 var g=cv.getContext("2d"),g2=cf.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches,N=[],E=[],cw=0,ch=0,vis=true;
 function build(){
  var S=170,ar=img.naturalWidth/img.naturalHeight,w=ar>=1?S:Math.round(S*ar),h=ar>=1?Math.round(S/ar):S;
  var o=document.createElement("canvas");o.width=w;o.height=h;
  var x=o.getContext("2d");x.drawImage(img,0,0,w,h);
  var d=x.getImageData(0,0,w,h).data;
  function op(i,j){return i>=0&&j>=0&&i<w&&j<h&&d[(j*w+i)*4+3]>110}
  var R=14,off=[],a,b,i,j;
  for(a=-R;a<=R;a++)for(b=-R;b<=R;b++)if(a*a+b*b<=R*R)off.push([a,b,a*a+b*b]);
  off.sort(function(p,q){return p[2]-q[2]});
  function near(i,j){for(var k=0;k<off.length;k++){var X=i+off[k][0],Y=j+off[k][1];if(op(X,Y))return[X,Y]}return null}
  var D=new Uint8Array(w*h);
  for(j=0;j<h;j++)for(i=0;i<w;i++)D[j*w+i]=near(i,j)?1:0;
  function dm(i,j){return i>=0&&j>=0&&i<w&&j<h&&D[j*w+i]===1}
  var inner=[],outer=[];
  for(j=0;j<h;j++)for(i=0;i<w;i++){
   if(op(i,j)&&(!op(i+1,j)||!op(i-1,j)||!op(i,j+1)||!op(i,j-1)))inner.push([i,j]);
   if(dm(i,j)&&(!dm(i+1,j)||!dm(i-1,j)||!dm(i,j+1)||!dm(i,j-1)))outer.push([i,j]);
  }
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function pick(list,min,ring){
   for(var k=list.length-1;k>0;k--){var r=Math.floor(rnd()*(k+1)),tmp=list[k];list[k]=list[r];list[r]=tmp}
   var got=[];
   list.forEach(function(p){
    for(var k=0;k<got.length;k++){var dx=got[k][0]-p[0],dy=got[k][1]-p[1];if(dx*dx+dy*dy<min*min)return}
    var s=ring===2?[p[2],p[3]]:ring?near(p[0],p[1]):p;if(!s)return;
    got.push(p);
    var q=(s[1]*w+s[0])*4;
    N.push({u:(p[0]+.5)/w,v:(p[1]+.5)/h,x:0,y:0,p:0,ph:rnd()*6.283,c:d[q]+","+d[q+1]+","+d[q+2]});
   });
  }
  var far=[],fill=[];
  outer.forEach(function(p){var s=near(p[0],p[1]);if(!s)return;var dx=p[0]-s[0],dy=p[1]-s[1],l=Math.sqrt(dx*dx+dy*dy);if(l<1)return;far.push([p[0]+dx/l*13,p[1]+dy/l*13,s[0],s[1]])});
  for(j=0;j<h;j++)for(i=0;i<w;i++)if(op(i,j)&&op(i+3,j)&&op(i-3,j)&&op(i,j+3)&&op(i,j-3))fill.push([i,j]);
  pick(inner,14,0);pick(outer,13,1);pick(far,14,2);pick(fill,16,0);
  N.forEach(function(n){n.ang=Math.atan2(n.v-.5,n.u-.5)});
  for(i=0;i<N.length;i++)for(j=i+1;j<N.length;j++){var dx=(N[i].u-N[j].u)*w,dy=(N[i].v-N[j].v)*h;if(dx*dx+dy*dy<27*27)E.push([i,j])}
 }
 var SP=[],SE=[],AD=[],RN=[],lt=0;
 var FC=document.getElementById("flatc"),FG=FC?FC.getContext("2d"):null,th0g=0,SM=0,LN=0;
 function fitF(){if(!FC)return;var dpr=Math.min(devicePixelRatio||1,2);FC.width=innerWidth*dpr;FC.height=innerHeight*dpr;FG.setTransform(dpr,0,0,dpr,0,0)}
 function RWg(a){var d=a-th0g;d=d-6.2832*Math.round(d/6.2832);d=d/.45;return Math.exp(-d*d)}
 function drawFlat(t,dark,prog){
  if(!FC)return;
  if(prog<=.002){if(FC.style.opacity!=="0")FC.style.opacity="0";img.style.opacity="";return}
  FC.style.opacity=String(Math.min(1,prog*4)*(1-.75*prog));img.style.opacity=String(Math.max(0,1-prog*4));
  var W=innerWidth,H=innerHeight,r=cv.getBoundingClientRect(),dp=Math.min(devicePixelRatio||1,2),k=prog;
  FG.clearRect(0,0,W,H);
  if(img.naturalWidth){var li=img.getBoundingClientRect(),ix=li.left+(W/2-li.width/2-li.left)*k,iy=li.top+(H/2-li.height/2-li.top)*k;FG.globalAlpha=Math.min(1,k*5);FG.drawImage(img,ix,iy,li.width,li.height);FG.globalAlpha=1}
  SP.forEach(function(p){var gx=r.left+p.px,gy=r.top+p.py,fx=W/2+p.x1*W*.56,fy=H/2-p.y2*H*.56;p.qx=gx+(fx-gx)*k;p.qy=gy+(fy-gy)*k;p.qf=p.f+(.8-p.f)*k});
  FG.lineWidth=.8;
  SE.forEach(function(e){var A=SP[e[0]],B=SP[e[1]],f=(A.qf+B.qf)/2;FG.strokeStyle="rgba("+A.c+","+((dark?.1:.14)+f*(dark?.32:.4))+")";FG.beginPath();FG.moveTo(A.qx,A.qy);FG.lineTo(B.qx,B.qy);FG.stroke()});
  SP.forEach(function(p){var wd=RWg(p.a),rr=(.8+p.qf*2.2)*(1+wd*.8),ba=(dark?.35:.4)+p.qf*.6;
   if(wd>.03){var R2=rr*(1+wd*.35),aa=Math.min(1,ba+wd*.6);FG.save();var GR=rr*(3.5+wd*4.5)+4,bg=FG.createRadialGradient(p.qx,p.qy,0,p.qx,p.qy,GR),st=[0,.12,.3,.5,.75,1],av=[1,.55,.22,.08,.02,0];for(var z=0;z<6;z++)bg.addColorStop(st[z],"rgba("+p.g+","+(wd*.55*av[z])+")");FG.fillStyle=bg;FG.beginPath();FG.arc(p.qx,p.qy,GR,0,6.2832);FG.fill();FG.shadowColor="rgba("+p.g+",1)";FG.shadowBlur=(16+p.qf*18)*wd*dp;FG.fillStyle="rgba("+p.g+","+aa+")";for(var q=wd>.25?3:1;q>0;q--){FG.beginPath();FG.arc(p.qx,p.qy,R2,0,6.2832);FG.fill()}FG.restore()}
   else{FG.fillStyle="rgba("+p.c+","+ba+")";FG.beginPath();FG.arc(p.qx,p.qy,rr,0,6.2832);FG.fill()}
  });
 }
 (function(){var n=150,ga=Math.PI*(3-Math.sqrt(5)),i,j;for(i=0;i<n;i++){var y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),th=ga*i;SP.push({x:Math.cos(th)*r,y:y,z:Math.sin(th)*r,px:0,py:0,f:0,c:""});AD.push([])}
  for(i=0;i<n;i++)for(j=i+1;j<n;j++){var dx=SP[i].x-SP[j].x,dy=SP[i].y-SP[j].y,dz=SP[i].z-SP[j].z;if(dx*dx+dy*dy+dz*dz<.2){SE.push([i,j]);AD[i].push(j);AD[j].push(i)}}})();
 function drawSphere(t,dark,skip){
  var cx=cw/2,cy=ch/2,Rr=cw*.46,ya=t*.22,yb=.38,ca=Math.cos(ya),sa=Math.sin(ya),cb=Math.cos(yb),sb=Math.sin(yb);
  SP.forEach(function(p){var x1=p.x*ca+p.z*sa,z1=-p.x*sa+p.z*ca,y2=p.y*cb-z1*sb,z2=p.y*sb+z1*cb,s=1+z2*.1,q=(p.y+1)/2;p.px=cx+x1*Rr*s;p.py=cy-y2*Rr*s;p.f=(z2+1)/2;p.a=Math.atan2(z2,x1);p.x1=x1;p.y2=y2;p.c=Math.round(27+215*q)+","+Math.round(134-38*q)+","+Math.round(201-159*q);var gq=Math.min(1,Math.max(0,(q-.35)/.3));p.g=Math.round(30+225*gq)+","+Math.round(165-45*gq)+","+Math.round(255-235*gq)});
  var th0=Math.PI-t*.9,WA=.45;th0g=th0;function RW(a){var d=a-th0;d=d-6.2832*Math.round(d/6.2832);d=d/WA;return Math.exp(-d*d)}var dt=t-lt;lt=t;if(dt<=0||dt>.1)dt=.016;
  if(!RN.length){for(var k=0;k<0;k++){var a0=Math.floor(Math.random()*SP.length);RN.push({a:a0,b:AD[a0][0],u:Math.random(),sp:1.8+Math.random()*1.4,h:[]})}}
  RN.forEach(function(r){r.u+=dt*r.sp;while(r.u>=1){r.u-=1;var prev=r.a;r.a=r.b;var opts=AD[r.a].filter(function(n){return n!==prev});r.b=opts.length?opts[Math.floor(Math.random()*opts.length)]:prev}r.h.unshift({a:r.a,b:r.b,u:r.u});if(r.h.length>26)r.h.pop()});
  
  if(skip)return;[[g,0],[g2,1]].forEach(function(pr){var c=pr[0],fr=pr[1];c.globalCompositeOperation=dark?"lighter":"source-over";if(fr)c.clearRect(0,0,cw,ch);c.lineWidth=.8;
  SE.forEach(function(e){var A=SP[e[0]],B=SP[e[1]],f=(A.f+B.f)/2;if((f>=.5)!==!!fr)return;c.strokeStyle="rgba("+A.c+","+(((dark?.05:.07)+f*(dark?.32:.4))*(fr?.75:1))+")";c.beginPath();c.moveTo(A.px,A.py);c.lineTo(B.px,B.py);c.stroke()});
  SP.forEach(function(p){if((p.f>=.5)!==!!fr)return;var wd=RW(p.a);var rr=(.8+p.f*2.2)*(1+wd*.8),ba=((dark?.25:.3)+p.f*.7)*(fr?.8:1);if(wd>.03){var dp=Math.min(devicePixelRatio||1,2),R2=rr*(1+wd*.35),aa=Math.min(1,ba+wd*.6);c.save();c.globalCompositeOperation="source-over";var GR=rr*(3.5+wd*4.5)+4,bg=c.createRadialGradient(p.px,p.py,0,p.px,p.py,GR),st=[0,.12,.3,.5,.75,1],av=[1,.55,.22,.08,.02,0];for(var z=0;z<6;z++)bg.addColorStop(st[z],"rgba("+p.g+","+(wd*.55*av[z])+")");c.fillStyle=bg;c.beginPath();c.arc(p.px,p.py,GR,0,6.2832);c.fill();c.shadowColor="rgba("+p.g+",1)";c.shadowBlur=(16+p.f*18)*wd*dp;c.fillStyle="rgba("+p.g+","+aa+")";for(var q=wd>.25?3:1;q>0;q--){c.beginPath();c.arc(p.px,p.py,R2,0,6.2832);c.fill()}c.restore()}else{c.fillStyle="rgba("+p.c+","+ba+")";c.beginPath();c.arc(p.px,p.py,rr,0,6.2832);c.fill()}});
  RN.forEach(function(r){
   var P=r.h.map(function(s){var A=SP[s.a],B=SP[s.b];return{x:A.px+(B.px-A.px)*s.u,y:A.py+(B.py-A.py)*s.u,f:A.f+(B.f-A.f)*s.u}});
   var L=P.length,col=dark?"255,240,220":"242,96,42";
   for(var i=1;i<L;i++){var A=P[i-1],B=P[i],k=1-i/L;if(((A.f+B.f)/2>=.5)!==!!fr)continue;c.strokeStyle="rgba("+col+","+(k*.85)+")";c.lineWidth=.6+k*2.2;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke()}
   var H=P[0];
   if(H&&(H.f>=.5)===!!fr){var gl=c.createRadialGradient(H.x,H.y,0,H.x,H.y,13);gl.addColorStop(0,"rgba("+col+",.95)");gl.addColorStop(.35,"rgba(246,165,58,.35)");gl.addColorStop(1,"rgba(242,96,42,0)");c.fillStyle=gl;c.beginPath();c.arc(H.x,H.y,13,0,6.2832);c.fill();c.fillStyle=dark?"rgba(255,255,255,.95)":"rgba(255,190,110,1)";c.beginPath();c.arc(H.x,H.y,2.2,0,6.2832);c.fill()}
  });
  });
 }
 function fit(){fitF();var dpr=Math.min(devicePixelRatio||1,2);cw=cv.clientWidth;ch=cv.clientHeight;cv.width=cw*dpr;cv.height=ch*dpr;g.setTransform(dpr,0,0,dpr,0,0);cf.width=cw*dpr;cf.height=ch*dpr;g2.setTransform(dpr,0,0,dpr,0,0)}
 function draw(now){
  var t=now/1000,dark=document.documentElement.dataset.theme==="dark",wv=((t*.45)%1)*6.2832,sc=window.scrollY||0,raw=Math.min(1,Math.max(0,sc/(innerHeight*1.1))),dtm=Math.min(.05,Math.max(0,(now-LN)/1000));LN=now;SM=still?raw:SM+(raw-SM)*(1-Math.exp(-dtm*6));var prog=SM*SM*(3-2*SM);
  g.clearRect(0,0,cw,ch);g.globalCompositeOperation=dark?"lighter":"source-over";
  if(prog>.002)g2.clearRect(0,0,cw,ch);drawSphere(t,dark,prog>.002);drawFlat(t,dark,prog);
  N.forEach(function(n){var u=n.u+Math.sin(t*.9+n.ph)*.007,v=n.v+Math.cos(t*.8+n.ph)*.007;n.x=(.3+u)/1.6*cw;n.y=(.3+v)/1.6*ch;n.p=Math.pow(.5+.5*Math.cos(n.ang-wv),3)});
  g.lineWidth=1;
  E.forEach(function(e){var a=N[e[0]],b=N[e[1]],p=(a.p+b.p)/2;g.strokeStyle="rgba("+a.c+","+((dark?.22:.3)+p*.6)+")";g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()});
  N.forEach(function(n){var r=1.6+n.p*2.4;g.save();if(n.p>.2){g.shadowColor="rgba("+((+n.c.split(",")[2]>+n.c.split(",")[0])?"30,165,255":"255,120,20")+","+Math.min(1,n.p)+")";g.shadowBlur=14*n.p*Math.min(devicePixelRatio||1,2)}g.fillStyle="rgba("+n.c+","+(.55+n.p*.45)+")";g.beginPath();g.arc(n.x,n.y,r,0,6.2832);g.fill();g.restore()});
 }
 function loop(now){if(vis||(window.scrollY||0)>0)draw(now);requestAnimationFrame(loop)}
 function start(){
  fit();addEventListener("resize",fit);
  if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
  if(still){draw(0);addEventListener("scroll",function(){draw(0)})}else requestAnimationFrame(loop);
 }
 if(img.complete&&img.naturalWidth)start();else img.addEventListener("load",start);
})();

var ld=document.getElementById("loader");
document.getElementById("ldimg").src=document.querySelector(".brand img").src;
setTimeout(function(){ld.remove()},2600);

var links=document.getElementById("links"),bg=document.getElementById("burger");
bg.onclick=function(){var o=links.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
links.addEventListener("click",function(){links.classList.remove("open");bg.setAttribute("aria-expanded","false")});

var root=document.documentElement,tbtn=document.getElementById("theme"),mq=matchMedia("(prefers-color-scheme:dark)");
function applyTheme(t){root.dataset.theme=t;tbtn.textContent=t==="dark"?"☀":"☾";tbtn.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme")}
function saved(){try{return localStorage.getItem("solas-theme")}catch(e){return null}}
applyTheme(saved()||(mq.matches?"dark":"light"));
tbtn.onclick=function(){var n=root.dataset.theme==="dark"?"light":"dark";applyTheme(n);try{localStorage.setItem("solas-theme",n)}catch(e){}};
if(mq.addEventListener)mq.addEventListener("change",function(e){if(!saved())applyTheme(e.matches?"dark":"light")});

if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&"IntersectionObserver" in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;io.unobserve(e.target);
  var el=e.target,n=+el.dataset.n,s=el.dataset.s||"",t0=performance.now();
  (function step(t){var p=Math.min((t-t0)/1200,1),v=Math.round(n*(1-Math.pow(1-p,3)));
   el.textContent=v+(p<1?"":s);if(p<1)requestAnimationFrame(step)})(t0);
 })},{threshold:.6});
 document.querySelectorAll("[data-n]").forEach(function(el){io.observe(el)});
}
