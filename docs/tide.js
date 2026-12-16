'use strict';
// Engraved arms sampled by arc length. Only the optical cells and the tide move.
const tidalPlate=(()=>{
 const {PI,sin,cos,hypot}=Math, tau=2*PI;
 let print;
 function circle(c,x,y,r,ink,border,w=1){
  c.beginPath();c.arc(x,y,r,0,tau);
  if(ink){c.fillStyle=ink;c.fill()}
  if(border){c.lineWidth=w;c.strokeStyle=border;c.stroke()}
 }
 function gradient(g,...inks){inks.forEach((s,i)=>g.addColorStop(i/(inks.length-1),s));return g}
 function etch(){
  const page=typeof OffscreenCanvas==='function'?new OffscreenCanvas(1600,1060):document.createElement('canvas');
  page.width=1600;page.height=1060;
  const c=page.getContext('2d');c.scale(2,2);
  let seed=787;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const dark='#001f54',pale='#ddfff9',ink='#003580';
  function arm(a,phase){
   let pts=[],d=0;
   for(let i=0;i<a.length-2;i+=6){
    for(let j=0;j<110;j++){
     const t=j/110,v=1-t,f=k=>v**3*a[i+k]+3*t*v*v*a[i+k+2]+3*v*t*t*a[i+k+4]+t**3*a[i+k+6];
     let x=f(0),y=f(1),last=pts.at(-1);
     if(last)d+=hypot(x-last.x,y-last.y);
     pts.push({x,y,d})
    }
   }
   pts.forEach((p,i)=>{
    const b=pts[i+1]||p,a=pts[i-1]||p,h=hypot(b.x-a.x,b.y-a.y)||1;
    p.nx=(b.y-a.y)/h;p.ny=(a.x-b.x)/h;
    p.w=1+31*(1-p.d/d)**1.35;p.roll=.7*sin(p.d*.017+phase)
   });
   const edge=(p,k)=>[p.x+p.nx*p.w*k,p.y+p.ny*p.w*k];
   c.beginPath();for(let p of pts)c.lineTo(...edge(p,-1));
   for(let j=pts.length-1;j>=0;j--)c.lineTo(...edge(pts[j],1));
   c.closePath();c.fillStyle=dark;c.fill();c.strokeStyle='#74c8ed';c.lineWidth=1;c.stroke();
   for(let j=0;j<21;j++){
    c.beginPath();let k=(j-10)/10;
    for(let p of pts)c.lineTo(...edge(p,k+.16*(1-k*k)*p.roll));
    c.strokeStyle=j<8?'#63e0ff':'#2779da';c.lineWidth=j<8?1.35:.72;c.stroke()
   }
   let next=0;
   for(let p of pts)if(p.d>=next&&p.w>2.1){
    const r=p.w*.25;
    for(let n of [-1,1]){
     const [x,y]=edge(p,p.roll*.85+n*.26);
     circle(c,x,y,r,pale,dark,r*.18);circle(c,x+.11*r,y+.16*r,.57*r,ink);circle(c,x,y,.3*r,'#77c6ed')
    }
    next=p.d+2.45*r
   }
  }
  const arms=[
   [247,249,353,267,296,68,402,79,499,90,442,205,397,152,382,133,403,118,419,128],
   [201,249,62,273,161,128,53,139,-23,147,25,238,60,195,72,182,52,166,46,182],
   [240,253,416,220,402,358,491,263,534,216,450,185,466,231],
   [222,262,160,383,71,210,-4,303],
   [258,251,320,336,512,328,470,451,443,535,327,450,404,416,433,403,442,452,416,443],
   [223,278,181,318,178,482,70,463,-20,447,29,344,84,383,118,407,80,444,64,414],
   [256,265,266,370,375,347,329,471,316,502,315,528,342,560],
   [222,269,345,403,146,371,166,479,176,526,257,514,238,468,230,449,196,464,216,479]
  ];
  arms.forEach(arm);
  c.save();c.translate(215,167);c.rotate(-.28);
  let shell=new Path2D('M-64 115 C-99 69 -42 75 -82 12 C-158 -117 -8 -185 71 -99 C119 -46 68 29 66 61 Q93 94 52 127 Q2 147 -64 115');
  c.fillStyle=gradient(c.createRadialGradient(-43,-74,2,5,-35,152),'#9ffbfb','#2175cc',ink,dark);c.fill(shell);
  c.strokeStyle=pale;c.lineWidth=1.4;c.stroke(shell);c.clip(shell);
  for(let i=0;i<8500;i++){
   let x=rand()*220-110,y=rand()*280-140;
   circle(c,x,y,.18+rand()**5*2.4,rand()<.57?'#aeffff8a':'#0013378c')
  }
  for(let i=0;i<32;i++){
   c.beginPath();c.ellipse(-14,-33,64+i*1.45,103+i*1.7,-.24,.8,5.2);c.strokeStyle='#e2ffff55';c.lineWidth=.66;c.stroke()
  }
  c.restore();
  c.save();c.translate(274,211);c.rotate(-.24);
  circle(c,0,0,31,ink,'#b5faff',1.3);circle(c,0,0,24,'#041943','#4aa2df',4);
  circle(c,1,0,18,'#ffc785');c.fillStyle='#000f35';c.beginPath();c.ellipse(0,0,18,6,0,0,tau);c.fill();circle(c,7,-5,3.2,'white');
  c.restore();return page
 }
 function jewel(c,x,y,r,cu){
  const g=gradient(c.createRadialGradient(x-r*.35,y-r*.44,0,x,y,r),'#fff',cu?'#ffd7a0':'#e8f2ff',cu?'#b45c31':'#517192',cu?'#663519':'#172750',cu?'#ffcea0':'#dce9ff');
  circle(c,x,y,r,g,'#ffffffcf',1.1)
 }
 function lens(c,y,cu,t,u){
  c.save();c.translate(637,y);
  const v=Math.max(0,Math.min(1,(u-.64)/.33)),s=v*v*(3-2*v);
  circle(c,0,0,112,'#061838','#a4dfff',1.2);
  circle(c,0,0,106,cu?'#cedeeb':'#591137');
  c.save();c.beginPath();c.arc(0,0,106,0,tau);c.clip();
  c.globalAlpha=s;
  circle(c,0,0,106,gradient(c.createRadialGradient(-21,13,4,0,0,110),...(cu?['#3eddff','#0064ff','#0016a3']:['#ffb68f','#fc313c','#9e0028'])));
  c.globalAlpha=1;
  for(let j=0;j<27;j++){
   c.beginPath();c.ellipse(0,13,56+j*2,35+j*2,.08*sin(t+j*.1)+j*.1,0,tau);
   c.strokeStyle=cu&&s<.4?'#24448042':'#ffffff45';c.lineWidth=.9;c.stroke()
  }
  c.restore();
  if(cu){jewel(c,-44,13,28,true);jewel(c,44,13,28,true)}
  else {c.save();c.rotate(.785);c.strokeStyle='#ffe2b1';c.lineWidth=2;c.strokeRect(-41,-31,82,82);c.restore();jewel(c,0,17,29,false)}
  const drift=1-u;
  c.save();c.translate((cu?-1:1)*drift*(98+7*sin(t)),(cu?0:-25)-drift*(60+9*cos(t)));c.rotate((cu?0:-.5)+drift*3.8);
  for(let k of [-12,12])circle(c,k,0,14,'#fff','#14375b',1.8);
  c.restore();
  c.fillStyle=cu&&s<.4?'#002461':'#fff';c.font='bold 29px sans-serif';c.textAlign='center';c.fillText(cu?'Cu   Cu':'Fe',0,82);c.restore()
 }
 return function paint(c,t,u){
  if(!print)print=etch();
  c.fillStyle=gradient(c.createLinearGradient(0,0,310,530),'#006a9b','#00338a','#000e30');c.fillRect(0,0,800,530);
  c.lineWidth=.7;
  for(let i=0;i<61;i++){
   let y=i*10-45+10*sin(i*.12+t*.25);
   c.beginPath();c.moveTo(0,y);c.bezierCurveTo(210,y-160,335,y+137,830,y-75);
   c.strokeStyle=i%6?'#53e4ff40':'#bafaff60';c.stroke()
  }
  c.drawImage(print,0,4*sin(t*.88),800,530);
  for(let i=0;i<71;i++)circle(c,(i*183%811)+9*cos(i+t*.32),540-((i*73+t*(4+i%9))%550),.6+i%4*.65,null,'#b4eeff91');
  lens(c,140,true,t,u);lens(c,390,false,t,u)
 }
})();


const octopusStudy={
 id:'octopus',label:['たこ','タコ'],name:'TWO TIDES',paint:tidalPlate,start:100,
 title:['たこの ちは あおいの？','タコの血は、なぜ青い？'],
 guide:['えを おして いろを かえよう','絵を押して、酸素をつけたり離したり。'],
 ends:[['はなす','つける'],['離す','結ぶ']],
 legend:['うえが たこ。したが ひと。しろい つぶは ふたつで さんそ ひとつだよ。','上はタコの銅（Cu）、下はヒトの鉄（Fe）。白い2粒で酸素1分子です。酸素が結びつく場所を一か所ずつ描きました。'],
 copy:[
 ['うえは たこの ち。さんそが くっつくと、あおく なるね。たこの ちが さんそを はこぶ ときに つかうのは、「どう」という きんぞくだよ。','したは ひとの ち。こちらが つかうのは、てつ。えを おして さんそを はなしてみよう。あかい いろも きえるかな？'],
 ['絵をおすと、上の青い色がほとんど消えます。タコの血の中で酸素を運ぶヘモシアニンは、二つの銅の間に酸素がくっつくと、青くなります。','下は人の血。ヘモグロビンの鉄から酸素がはなれても、暗い赤色が残ります。では、銅で酸素を運ぶタコにも、食べてとれる鉄はあるのかな？'],
 ['タコの血液には、ヘモシアニンというたんぱく質が溶けています。銅原子二つの間に酸素が結合すると、吸収する光が変わり、青く見えます。','ヒトのヘモグロビンは赤血球の中にあります。ヘムの鉄原子一つに酸素が1分子。酸素が離れたあと、上の青と下の赤にどんな違いが出ますか。'],
 ['ミズダコのヘモシアニンの一部をX線で調べた研究では、銅原子2個を囲む6つのヒスチジンが見えます。酸素が結合すると銅の周りの電子の状態が変わり、可視光の一部を吸収して青く見えます。','では、タコを食べると銅しかとれないのか。成分表を開くと、ゆでたマダコの可食部100gに、銅0.43mg、鉄0.2mg。こちらは食べる部分の分析です。分子を調べたミズダコとは種類も違います。']
 ],
 refs:[['タコの血・東北大','https://www.lifesci.tohoku.ac.jp/labmos/research/research.html'],['ミズダコの構造','https://www.rcsb.org/structure/1JS8'],['銅と光の吸収','https://pmc.ncbi.nlm.nih.gov/articles/PMC2885213/'],['ヒトの血の色','https://pdb101.rcsb.org/motm/41'],['ヒトの構造','https://www.rcsb.org/structure/1HHO'],['文科省・マダコ','https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_10362_7'],['ブロッコリー','https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=6_06264_7']]
};
quickQuestions.octopus=[
 ['さんそが くっつくと、あおく なるのは？','たこの ち','ひとの ち','たこの ちには、さんそが くっつくと あおく なる ものが あるよ。つかう きんぞくは「どう」なんだ。'],
 ['タコの血の青が消えたとき、下の人の血は何色だった？','暗い赤','青','人の血は、ヘモグロビンから酸素がはなれたあとも赤い色が残ります。'],
 ['酸素1分子が結合する場所を一つずつ比べると？','タコは銅2個、ヒトは鉄1個','タコもヒトも鉄1個','タコでは二つの銅原子の間に、ヒトではヘムの中心にある一つの鉄原子に、酸素が結合します。'],
 ['ミズダコの血の研究から、ゆでたマダコの鉄の量を推定できる？','食べる部分の分析値が要る','血の色で鉄がゼロとわかる','生き物の種類も、調べた部分も違います。成分表でゆでたマダコを引くと、可食部100gに鉄0.2mgです。']
];

