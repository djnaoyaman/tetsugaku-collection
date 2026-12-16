/* 光を通す果肉と、光を集める葉 */
var drawCitrus,drawHarvest;
(function(){
const {PI,sin,cos,sqrt,pow,abs}=Math,T=PI*2;
function rng(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const sat=x=>Math.max(0,Math.min(1,x)), ease=x=>(x=sat(x),x*x*(3-2*x));
function cache(c,w,h,f,s=1){
 const a=typeof OffscreenCanvas==='function'?new OffscreenCanvas(w*s,h*s):typeof document==='object'?document.createElement('canvas'):new c.canvas.constructor(w*s,h*s);
 a.width=w*s;a.height=h*s;const b=a.getContext('2d');b.scale(s,s);f(b);return a
}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,T);c.fill()}
function tint(g,p){for(let i=0;i<p.length;i++)g.addColorStop(i/(p.length-1),p[i]);return g}
function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function beam(c,x,y,r,col){c.save();c.translate(x,y);c.fillStyle=col;c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(0,-.2,0,-r*.73);c.quadraticCurveTo(0,-.2,r,0);c.quadraticCurveTo(0,.4,0,r*.73);c.quadraticCurveTo(0,.4,-r,0);c.fill();c.restore()}
function stroke(c,col,w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function line(c,x,y,a,b,col,w){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);stroke(c,col,w)}
function bead(c,x,y,r){
 const g=c.createRadialGradient(x-r*.18,y-r*.34,r*.08,x,y,r);
 g.addColorStop(0,'#70141b77');g.addColorStop(.66,'#ff980825');g.addColorStop(.91,'#fff8949c');g.addColorStop(1,'#fffad457');dot(c,x,y,r,g);
 dot(c,x-r*.36,y-r*.48,r*.18,'#fffdebf7');dot(c,x-r*.1,y-r*.67,r*.06,'#fff8c1');
 c.beginPath();c.arc(x,y,r*.77,.43,1.35);stroke(c,'#fff2a9cc',r*.15)
}
// Elongated Voronoi cells pack the translucent pulp without a regular grid.
function pulp(c,R,hw){
 const points=[];
 for(let j=-16;j<=16;j++)for(let i=0;i<11;i++){
  let x=i*19+9+R()*15,y=(j+R()*.93)*10;
  if(abs(y)<(x*hw+19)*2.25)points.push([x,y])
 }
 c.save();c.scale(1,1/2.25);
 for(const [x,y] of points){
  let p=[[x-25,y-25],[x+25,y-25],[x+25,y+25],[x-25,y+25]];
  for(let i=0;i<points.length;i++){
   const a=points[i][0]-x,b=points[i][1]-y,d=(a*a+b*b)*.5;
   if(d<.001||d>900)continue;
   const q=[];let u=p[p.length-1],du=(u[0]-x)*a+(u[1]-y)*b-d;
   for(const v of p){
    const dv=(v[0]-x)*a+(v[1]-y)*b-d;
    if((du<0)!=(dv<0)){const z=du/(du-dv);q.push([u[0]+(v[0]-u[0])*z,u[1]+(v[1]-u[1])*z])}
    if(dv<0)q.push(v);u=v;du=dv
   }p=q
  }
  const n=p.length;
  c.beginPath();
  for(let i=0;i<n;i++){
   const a=p[i],b=p[(i+1)%n],u=a[0]*.58+b[0]*.42,v=a[1]*.58+b[1]*.42;
   if(!i)c.moveTo(u,v);else c.quadraticCurveTo(a[0],a[1],u,v)
  }c.quadraticCurveTo(p[0][0],p[0][1],p[0][0]*.58+p[1][0]*.42,p[0][1]*.58+p[1][1]*.42);
  const g=c.createLinearGradient(x,y-7,x+1,y+5);
  g.addColorStop(0,'#8b160ba8');g.addColorStop(.36,R()<.45?'#f02f0e42':'#ffe00511');g.addColorStop(.82,R()<.36?'#ffffb48d':'#ffed7d4b');g.addColorStop(1,'#fff3b782');
  c.fillStyle=g;c.fill();stroke(c,'#fff3a790',.66);
  c.fillStyle=R()<.55?'#ffcc0040':'#ed1d0b3c';c.fill();
  if(R()>.24){line(c,x-4*R(),y+1,x+R()*4,y+1.3,'#fffad69c',.45+R()*1.2);dot(c,x+3,y,R()*.98,'#fff5c6')}
 }c.restore()
}
const wedgeAngle=T/10;
function makeWedge(c,n){
 const R=rng(256+n*43),a=wedgeAngle/2,ca=cos(a),sa=sin(a);
 return cache(c,234,154,b=>{
  b.translate(1,77);
  b.lineCap='round';
  function fan(r,start,m){
   b.beginPath();b.moveTo(start,0);b.quadraticCurveTo(start,-start*.2,start+7,-start*.27-2);
   b.lineTo(r*ca-4,-r*sa+m+1);b.quadraticCurveTo(r*ca+1,-r*sa+m+1,r*ca+2,-r*sa+m+6);
   b.bezierCurveTo(r+3,-24,r+3,24,r*ca+2,r*sa-m-6);
   b.quadraticCurveTo(r*ca+1,r*sa-m,r*ca-4,r*sa-m);b.lineTo(start+7,start*.27+2);b.quadraticCurveTo(start,start*.2,start,0);b.closePath()
  }
  fan(215,4,0);b.fillStyle=tint(b.createLinearGradient(0,0,217,0),['#fff4bb','#ffebaf','#ffde7a','#fff4bb','#fd940c']);b.fill();stroke(b,'#fff2b3',1.3);
  b.save();b.clip();
  for(let i=0;i<900;i++){
   const angle=(R()-.5)*wedgeAngle,r=191+R()*25;dot(b,r*cos(angle),r*sin(angle),R()*1.3+.3,r<209?(R()>.3?'#fffee7a2':'#ff930956'):(R()>.38?'#cf2b0672':'#ffe04beb'))
  }
  for(let i=0;i<140;i++){
   const side=R()>.5?1:-1,r=R()*195,h=2+R()*6;
   b.beginPath();b.moveTo(r*ca,side*r*sa);b.quadraticCurveTo((r+9)*ca,side*((r+9)*sa-R()*h),(r+30)*ca,side*((r+30)*sa-h));
   stroke(b,R()>.3?'#fffdebad':'#ff92284d',R()*1.6)
  }
  b.restore();fan(196+R()*4,13+R()*3,4);
  const g=b.createRadialGradient(61,0,0,93,0,129);
  g.addColorStop(0,'#ffe454');g.addColorStop(.46,n%2?'#ffa60b':'#ffb312');g.addColorStop(.87,'#ff6400');g.addColorStop(1,'#e3290d');
  b.fillStyle=g;b.fill();stroke(b,'#fffcdd',2.1);b.save();b.clip();pulp(b,R,Math.tan(a));
  glow(b,75,R()*34-17,78,'#fff74f76');glow(b,155,28,45,'#ff591081');
  for(let j=0;j<105;j++){
   const x=24+R()*170,y=(R()-.5)*x*.58;
   if(j<9)bead(b,x,y,1+R()*3.2);else dot(b,x,y,R()*1.05,R()>.4?'#fffcd6a9':'#f3041244')
  }
  b.restore();for(let i=0;i<25;i++){const a=(R()-.5)*.45;line(b,5+R()*7,a*43,20+R()*9,a*80,'#fff9d79a',.48)}
 },2)
}
let wedges,light,orbs;
drawCitrus=function(c,t,u){
 c.save();if(!wedges){
  wedges=Array.from({length:5},(_,i)=>makeWedge(c,i));
  light=cache(c,800,530,b=>{
   // Cool gallery light around the fruit; keep the warm translucent pulp itself.
   b.fillStyle=tint(b.createRadialGradient(400,259,0,400,260,501),['#ffffff','#e9f2ff','#b3caff','#507edf','#0033ad']);b.fillRect(0,0,800,530);
   const r=rng(842);b.translate(400,265);
   for(let i=0;i<365;i++){
    b.rotate(r()*T);b.beginPath();b.moveTo(5,0);b.lineTo(570,r()*40);b.lineTo(570,0);b.fillStyle=r()>.42?'#ffffff23':'#0033ad08';b.fill()
   }
   for(let i=0;i<82;i++){let x=r()*820-410,y=r()*570-285;
    if(x*x+y*y>40000)glow(b,x,y,2+r()*54,'#e9f2ff68')
   }
   for(let i=0;i<15000;i++)dot(b,r()*800-400,r()*530-265,r()*.96,r()<.5?'#ffffff40':'#0033ad15')
  });
  orbs=cache(c,56,56,b=>bead(b,28,28,27))
 }
 c.drawImage(light,0,0,800,530);
 c.translate(400,265);
 const R=rng(914),k=u*u;
 for(let j=0;j<240;j++){
  const a=R()*T+t*.01,r=216+R()*278+20*sin(t*.32+j),s=.3+R()**6*7;
  const x=r*cos(a),y=r*sin(a)+9*sin(t+j);
  if(j%6===0){c.globalAlpha=.54;const d=s*3+3;c.drawImage(orbs,x-d,y-d,2*d,2*d);c.globalAlpha=1}
  else dot(c,x,y,s*.62,'#fff6c7a4')
 }
 c.rotate(.124+t*.045+u*.76);
 for(let i=0;i<10;i++){
  c.save();c.rotate(i*wedgeAngle);const alt=i%2;
  const spread=(13+alt*15)*u+(42+alt*21)*k+u*3.3*sin(t*1.08+i*2);
  c.translate(spread,0);c.rotate(k*(alt?.225:.11)+u*.014*sin(t*1.25+i*1.7));
  c.drawImage(wedges[i%5],-1,-77,234,154);
  c.restore()
 }
 const s=10+k*31;c.globalCompositeOperation='lighter';glow(c,0,0,s*1.7,'#fff7bfc0');beam(c,0,0,s*1.55,'#ffffd8');c.globalCompositeOperation='source-over';
 for(let i=0;i<180;i++){
  const a=R()*T+u*.4+sin(i+t*.34)*.06,rr=R(),speed=R(),d=R();
  const r=(i%3===0?189+30*rr:10+32*rr)+k*(120+speed*290)+7*sin(t+i*1.2)*u;
  const x=r*cos(a),y=r*sin(a),b=(.6+9*d**4)*(.4+.95*u);
  if(d<.65)dot(c,x,y,b*.59,'#ffffecad');else c.drawImage(orbs,x-b,y-b,b*2,b*2);
  if(i%15===0){const h=.5+.5*cos(t*2.3+i);glow(c,x,y,h*15,'#fffab9a3');beam(c,x,y,h*12,'#fffef4')}
 }
 c.restore()
};
function leaf(c,side){
 return cache(c,250,214,b=>{
  const r=rng(side>0?272:536);
  b.translate(10,182);b.lineCap='round';
  function pt(s,v){
   const w=pow(Math.max(0,sin(PI*s)),.72)*(1.22-.55*s)*(1+.014*sin(47*s));
   const y=-76*s-(side>0?64:53)*sin(PI*s)-12*sin(s*5);
   return [216*s+v*w*(26-57*s),y+v*w*(v<0?61:70)+5*sin(s*11)*w*v]
  }
  function edge(d){for(let j=0;j<=100;j++){const [x,y]=pt(j/100,d);b.lineTo(x,y)}}
  for(let d of [-1,1]){
   b.save();b.beginPath();b.moveTo(0,0);edge(d);for(let j=100;j>=0;j--){b.lineTo(...pt(j/100,0))}b.closePath();
   b.fillStyle=tint(b.createLinearGradient(0,0,168,-141),d<0?['#0d5841','#178754','#57b939','#bedc37','#e0f467']:['#002f2a','#00654a','#288c35','#69bc22','#c4e53c']);b.fill();b.clip();
   glow(b,145,-112,65,d<0?'#e3f76b93':'#95f24b4a');
   for(let i=0;i<160;i++){
    const s=i/160;
    b.beginPath();b.moveTo(...pt(s,0));for(let k=1;k<=20;k++){
     const q=k/20;b.lineTo(...pt(Math.min(1,s+.16*q**1.55*(1-s)),q*d))
    }stroke(b,r()>.4?'#e9ff8180':'#003c278a',.12+r()*.37)
   }
   for(let j=0;j<11;j++){
    const s=.024+.084*j,sl=(1-s)*.24+.05;
    function vp(q){return pt(Math.min(1,s+sl*(.68*q+.32*q*q)),d*q)}
    for(let m=0;m<2;m++){
     b.beginPath();b.moveTo(...vp(0));for(let k=1;k<=20;k++)b.lineTo(...vp(k/20));
     stroke(b,m?'#fff798ce':'#0d773368',(m?.6:2.2)*(1-s*.76))
    }
    for(let k=1;k<10;k++){
     const q=k/11,[x,y]=vp(q);
     for(let m of [-1,1]){
      const [x2,y2]=pt(Math.min(1,s+sl*(.68*q+.32*q*q)+.047*m+.01),d*(q+.17));
      b.beginPath();b.moveTo(x,y);b.quadraticCurveTo(x+(x2-x)*.3,y+(y2-y)*.65,x2,y2);stroke(b,'#f2ff9077',.35)
     }
    }
   }
   for(let i=0;i<1600;i++){const p=pt(r(),r()*d);dot(b,p[0],p[1],r()*.84,r()<.5?'#e3f99652':'#0048273c')}
   b.restore();b.beginPath();b.moveTo(0,0);edge(d);stroke(b,'#f3ffa2dd',d<0?1.1:.68)
  }
  for(let j=0;j<120;j++){let p=pt(j/120,0),q=pt((j+1)/120,0);line(b,...p,...q,'#ebfc91',3.6-.028*j)}
  for(let i=0;i<23;i++){
   const [x,y]=pt(.13+r()*.66,(r()>.58?-1:1)*(.21+.51*r())),a=.55+5*pow(r(),4);
   dot(b,x+1,y+1,a+.45,'#06311b52');const g=b.createLinearGradient(x,y-a,x,y+a);dot(b,x,y,a,tint(g,['#064e367f','#2b9c4e35','#d4ff88bc']));dot(b,x-a*.3,y-a*.38,a*.22,'#ffffed')
  }
 },2)
}
let sky,leaves,roots,spore,seed;
function field(c){
 const r=rng(620);
 sky=cache(c,800,530,b=>{
  // A cobalt field frames the living green leaves and the pale root system.
  b.fillStyle=tint(b.createRadialGradient(391,173,15,393,243,433),['#c6dcff','#689bec','#245dc0','#0033ad','#00246d','#00194b']);b.fillRect(0,0,800,530);
  for(let j=0;j<46;j++){let x=r()*920-60; b.beginPath();b.moveTo(x,0);b.lineTo(x-190,327);b.lineTo(x-180+r()*59,327);b.closePath();b.fillStyle='#e9f2ff0e';b.fill()}
  for(let j=0;j<112;j++){let x=r()*800,y=r()*315,a=2+r()**3*45;glow(b,x,y,a,'#e9f2ff29');if(j%4===1)dot(b,x,y,a*.68,'#cfe5ff0d')}
  b.fillStyle=tint(b.createLinearGradient(0,287,0,532),['#00265e','#001b46','#071735','#0a142a']);b.fillRect(0,290,800,240);
  glow(b,400,288,235,'#367bd972');
  for(let i=0;i<3200;i++){
   let x=r()*800,y=286+sin(x/65)*2+sin(x/27)*2+r()**2*48,size=.09+r()**3*4;
   dot(b,x,y,size,r()<.48?'#b9aa5f36':'#030e16c1')
  }
  for(let i=0;i<6600;i++){
   const x=r()*800,y=290+240*r(),a=r()**5*1.8+.18;
   dot(b,x,y,a,r()>.45?'#eea46241':'#89eaab42')
  }
  for(let i=0;i<10000;i++)dot(b,r()*800,r()*530,r()*.67,r()<.7?'#defca926':'#030d271a')
 });
 spore=cache(c,46,46,b=>{glow(b,23,23,23,'#fc7d198a');glow(b,23,23,9,'#ffb42e');dot(b,23,23,2.4,'#fff9bc')});
 seed=cache(c,110,78,b=>{
  b.translate(56,38);
  b.beginPath();b.moveTo(-42,7);b.bezierCurveTo(-48,-24,-17,-33,7,-27);b.bezierCurveTo(45,-22,51,7,28,22);b.bezierCurveTo(8,34,3,19,-12,20);b.bezierCurveTo(-23,20,-38,21,-42,7);
  b.fillStyle=tint(b.createRadialGradient(-15,-18,0,-8,-12,45),['#fff790','#deac4e','#a65e25','#5a2b15']);b.fill();stroke(b,'#ffdf92',1.1);b.clip();
  for(let j=0;j<1400;j++)dot(b,r()*92-46,r()*57-28,r()*.7,r()>.57?'#fff6ab66':'#60120644');
  b.beginPath();b.moveTo(-18,10);b.quadraticCurveTo(0,5,17,15);stroke(b,'#461300',6);stroke(b,'#ffdd98',3)
 },2);
 leaves=[leaf(c,-1),leaf(c,1)];
 roots=[];
 function branch(x,y,dx,dy,start,span,size,depth){
  const points=[],phase=r()*T,amp=dy*.1+r()*7;
  for(let j=0;j<=42;j++){
   const f=j/42;
   points.push([x+dx*f+amp*(sin(phase+f*7)-sin(phase))*f,y+dy*f+(sin(f*9+phase)-sin(phase))*dy*(depth===2?.024:.089)*(.32+f*.91)])
  }
  roots.push({points,start,span,size,phase,depth});
  if(depth>0){
   const count=depth===2?11:5;
   for(let j=0;j<count;j++){
    const delta=(j+1)/(count+2),a=points[Math.floor(delta*42)],side=j%2?1:-1,dist=(r()*.55+.53)*(1-delta*.46);
    branch(...a,depth===2?side*(100+95*dist):dx*.22+side*32,depth===2?(74+49*r())*dist:dy*.34*dist+9,start+delta*span,.39*span,size*.45,depth-1)
   }
  }
 }
 branch(400,282,-8,239,.035,.83,5,2)
}
drawHarvest=function(c,t,u){
 c.save();if(!sky)field(c);c.drawImage(sky,0,0,800,530);
 const growth=ease((u-.08)/.69),open=ease((u-.25)/.54),root=ease(u/.89),R=rng(93);
 for(let j=0;j<146;j++){
  let x=R()*850-25+6*sin(t*.35+j),y=(274+R()*280-t*(1.5+1.4*R())%280)%280,s=.15+R()**3*1.5;
  dot(c,x,y,s,j%3?'#f1ffa49d':'#dbffd460');if(j%11===0)glow(c,x,y,s*9,'#d9ff7383')
 }
 for(let j=0;j<51;j++){
  const x=R()*790+5,y=307+R()*220,s=4+R()*13;
  c.globalAlpha=.52+.4*sin(j+t);c.drawImage(spore,x-s,y-s,s*2,s*2)
 }c.globalAlpha=1;c.lineCap='round';
 for(const p of roots){
  const F=sat((root-p.start)/p.span),n=Math.floor(42*F);if(n<1)continue;
  for(let i=0;i<n;i++){
   const a=p.points[i],b=p.points[i+1],w=p.size*(1-.88*i/n);
   line(c,...a,...b,p.depth?'#fff4b6':'#e8f5b39a',Math.max(.28,w));
   if(p.depth>0&&!(i%2)){
    const x=a[0],y=a[1],d=(i%4?1:-1)*(4+3*sin(i*8+p.phase));line(c,x,y,x+d,y+6,'#e3f99a9e',.52)
   }
  }
  if(n>3&&(p.depth||p.phase<2)){
   const f=(1-(t*.29+p.phase)%1)*n,i=Math.floor(f),a=p.points[i],b=p.points[Math.min(42,i+1)],d=f-i,s=p.depth>0?20:12;
   c.drawImage(spore,a[0]+(b[0]-a[0])*d-s,a[1]+(b[1]-a[1])*d-s,s*2,s*2)
  }
 }
 const h=(152-22*ease((u-.56)/.20))*growth,wind=sin(.92*t)*6*growth;
 function stem(q){return [400+sin(q*6)*growth*13+q*wind,285-h*q]}
 if(growth>.012){
  for(let m=0;m<3;m++)for(let i=0;i<60;i++){
   const a=stem(i/60),b=stem((i+1)/60);a[0]-=m*1.22;b[0]-=m*1.22;
   line(c,...a,...b,['#2c592b','#88bc41','#eaff83'][m],(12-i*.086)*[1,.72,.22][m])
  }
  for(let j=0;j<4;j++){let q=(t*.27+j/4)%1,[x,y]=stem(q);c.drawImage(spore,x-15,y-15,30,30)}
 }
 const top=stem(1);
 if(open>.001)for(let j=0;j<2;j++){
  const side=j?1:-1;
  c.save();c.translate(...top);c.scale(side,1);c.rotate((open-1)*.73+sin(t*.86+j*2)*.028+(j===1?.09:-.012));
  c.scale(.034+1.08*open,.045+open*(1-.25*ease((u-.55)/.21)));c.drawImage(leaves[j],-10,-182,250,214);c.restore()
 }
 if(growth>.02){
  const [x,y]=stem(.73);for(let j of [-1,1]){
   c.save();c.translate(x,y);c.scale(j*growth,growth);c.rotate(-1.33+open*1.46);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(1,-27,52,-35,61,-20);c.bezierCurveTo(70,-1,24,9,0,0);
   c.fillStyle=tint(c.createLinearGradient(28,-28,32,1),['#ecff90','#b6d744','#286928']);c.fill();stroke(c,'#deed84',.88);
   for(let i=0;i<11;i++){c.beginPath();c.moveTo(2,0);c.quadraticCurveTo(20,-i*2,55,-17+(i-6)*.66);stroke(c,'#f2f68466',.46)}
   c.restore()
  }
 }
 c.save();c.translate(400-17*growth,279+11*growth);c.rotate(.23-growth*.78);c.scale(1-.58*growth,1-.69*growth);c.drawImage(seed,-56,-38,110,78);c.restore();
 if(open<1){c.globalAlpha=1-open;glow(c,401,273,75,'#ffde412e')}
 c.restore()
}
})();
