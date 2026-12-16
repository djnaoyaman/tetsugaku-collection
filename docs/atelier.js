'use strict';
/*
  Sixteen replacement plates for the collection.
  Content and controls stay unchanged. Each plate uses a material suggested by
  its subject instead of the former shared neon/3-D language.
*/
const IronAtelier=(()=>{
 const {PI,sin,cos,abs,min,max,pow,sqrt}=Math,tau=PI*2;
 const ink='#0033ad',deep='#001b58',sky='#e9f2ff',paper='#fbfdff',red='#d63b45',rust='#9a4c32',green='#4d8b79',gold='#c38b2d';
 const clamp=x=>max(0,min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 function base(c,tone=paper){
  c.fillStyle=tone;c.fillRect(0,0,800,530);
  c.strokeStyle='#0033ad22';c.lineWidth=1;c.strokeRect(20.5,20.5,759,489);
  c.fillStyle='#0033ad12';
  for(let i=0;i<128;i++){
   const x=(i*149+31)%760+20,y=(i*i*47+17*i+23)%490+20;
   c.fillRect(x,y,i%5?1:2,1)
  }
 }
 function line(c,points,color=ink,width=2,dash=[]){
  c.beginPath();points.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));
  c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])
 }
 function circle(c,x,y,r,fill=paper,stroke=ink,w=2){
  c.beginPath();c.arc(x,y,r,0,tau);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 }
 function ellipse(c,x,y,rx,ry,fill=paper,stroke=ink,w=2,rot=0){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,0,tau);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 }
 function label(c,s,x,y,size=20,color=ink,align='left'){
  c.fillStyle=color;c.font=`600 ${size}px "Yu Gothic",sans-serif`;c.textAlign=align;c.fillText(s,x,y);c.textAlign='left'
 }
 function arrow(c,x1,y1,x2,y2,color=ink){
  line(c,[[x1,y1],[x2,y2]],color,2);const a=Math.atan2(y2-y1,x2-x1);
  line(c,[[x2-11*cos(a-.55),y2-11*sin(a-.55)],[x2,y2],[x2-11*cos(a+.55),y2-11*sin(a+.55)]],color,2)
 }
 function meteorite(c,t,u){
  base(c,'#f5f7f8');
  c.save();c.translate(400,264);c.rotate(-.035);
  c.beginPath();c.moveTo(-250,-146);c.lineTo(218,-170);c.lineTo(274,128);c.lineTo(-224,157);c.closePath();
  c.fillStyle='#111923';c.fill();c.strokeStyle=deep;c.lineWidth=5;c.stroke();c.clip();
  const angles=[-.72,.72,-.18,1.17],light=-1.05+2.1*u;
  angles.forEach((a,k)=>{
   c.save();c.rotate(a);c.strokeStyle=abs(cos(light-a))>.72?'#fff':'#8f9aa4';c.lineWidth=k%2?7:11;
   for(let x=-560;x<560;x+=68+k*7){c.beginPath();c.moveTo(x,-400);c.lineTo(x,400);c.stroke()}
   c.strokeStyle='#e4e8ea';c.lineWidth=1;for(let x=-560;x<560;x+=13){c.beginPath();c.moveTo(x,-400);c.lineTo(x,400);c.stroke()}
   c.restore()
  });c.restore();
  const x=150+500*u;line(c,[[x,70],[x,115]],gold,5);circle(c,x,62,7,gold,null)
 }
 function gate(c,t,u){
  base(c);const phase=u<.34?0:u<.67?1:2;
  [242,558].forEach((x,j)=>{
   circle(c,x,250,142,j?sky:'#f4f8ff',ink,3);
   for(let k=-5;k<=5;k++)line(c,[[x-128,250+k*12],[x+128,250+k*12]],'#0033ad25',1);
   c.fillStyle=ink;c.fillRect(x-12,105,24,58);
   c.fillStyle=paper;c.fillRect(x-4,113,8,42);
   const closed=phase>0;
   if(closed){
    circle(c,x,134,25,red,deep,2);
    for(let a=0;a<8;a++)ellipse(c,x+31*cos(a*tau/8),134+31*sin(a*tau/8),9,20,red,deep,1,a*tau/8)
   }
   if(phase===2){c.fillStyle=sky;c.fillRect(x-18,87,36,82);line(c,[[x-30,93],[x+30,157]],ink,2,[5,5])}
   for(let n=0;n<6;n++){
    const p=phase?0.17+n*.075:((t*.045+n/6+j*.09)%1),yy=370-p*238,xx=x+58*sin(n*2.3+t*.2)*(phase?1:.25);
    circle(c,xx,yy,7,gold,deep,1)
   }
  });
  label(c,'食事から',242,470,17,ink,'center');label(c,'再利用から',558,470,17,ink,'center');arrow(c,400,454,400,396)
 }
 function capillary(c,t,u){
  base(c);const throat=138-92*u;
  c.fillStyle=sky;c.fillRect(80,74,640,382);
  c.fillStyle=paper;
  c.beginPath();c.moveTo(80,74);c.lineTo(720,74);c.lineTo(720,240-throat/2);c.quadraticCurveTo(400,218-throat/2,80,240-throat/2);c.closePath();c.fill();
  c.beginPath();c.moveTo(80,456);c.lineTo(720,456);c.lineTo(720,290+throat/2);c.quadraticCurveTo(400,312+throat/2,80,290+throat/2);c.closePath();c.fill();
  line(c,[[80,240-throat/2],[250,230-throat/2],[400,218-throat/2],[550,230-throat/2],[720,240-throat/2]],ink,4);
  line(c,[[80,290+throat/2],[250,300+throat/2],[400,312+throat/2],[550,300+throat/2],[720,290+throat/2]],ink,4);
  for(let i=0;i<5;i++){
   const p=((t*.04+i*.23)%1),x=70+p*690,near=1-abs(p-.5)*2,ry=max(12,31-near*u*20);
   ellipse(c,x,265+8*sin(i+t*.4),48,ry,red,deep,2,.08*sin(i))
  }
 }
 function ferritin(c,t,u){
  base(c);const cx=400,cy=264,R=154;
  for(let i=0;i<24;i++){
   const a=i*tau/24+t*.025,x=cx+R*cos(a),y=cy+R*.68*sin(a);
   line(c,[[cx+38*cos(a),cy+25*sin(a)],[x,y]],i%2?ink:'#7a9bd8',3)
  }
  ellipse(c,cx,cy,R,R*.68,null,ink,4);ellipse(c,cx,cy,R-25,(R-25)*.68,null,ink,1,[4,7]);
  const count=Math.round(8+u*38);for(let i=0;i<count;i++){
   const a=i*2.39996+t*.035,r=12+sqrt(i/count)*94;circle(c,cx+r*cos(a),cy+r*.68*sin(a),4,gold,null)
  }
  label(c,'24',400,493,18,ink,'center')
 }
 function citrus(c,t,u){
  base(c);const R=174,cx=400,cy=262;
  circle(c,cx,cy,R,'#fffdf2',gold,5);circle(c,cx,cy,R-18,null,gold,1);
  for(let i=0;i<10;i++){
   const a=i*tau/10;line(c,[[cx,cy],[cx+(R-22)*cos(a),cy+(R-22)*sin(a)]],gold,2);
   const pulse=ease(clamp((u-.18*i/10)*1.35));
   c.save();c.globalAlpha=.12+.68*pulse;c.fillStyle=i%2?'#ffd65a':'#f3b72e';c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R-28,a+.03,a+tau/10-.03);c.closePath();c.fill();c.restore()
  }
  circle(c,cx,cy,18,paper,gold,2);
  for(let i=0;i<20;i++){const a=i*tau/20+t*.03,r=205+7*sin(i*3.1);circle(c,cx+r*cos(a),cy+r*sin(a),2,ink,null)}
 }
 function hijiki(c,t,u){
  base(c,'#f6f7fa');
  [255,545].forEach((x,j)=>{
   circle(c,x,265,126,paper,ink,2);circle(c,x,265,112,null,'#9fb4dd',1);
   for(let i=0;i<44;i++){
    const a=i*2.17+j*.7,r=12+(i%11)*7.2,xx=x+r*cos(a),yy=265+r*.63*sin(a);
    c.beginPath();c.moveTo(xx-13,yy-7);c.bezierCurveTo(xx+7,yy-24,xx+17,yy+16,xx-5,yy+20);c.strokeStyle='#151a28';c.lineWidth=3;c.stroke()
   }
   const dots=j?9:1;for(let i=0;i<dots;i++)circle(c,x-72+i%5*34,420+Math.floor(i/5)*20,4,ink,null);
   label(c,j?'鉄の釜':'ステンレスの釜',x,96,18,ink,'center')
  });
  line(c,[[400,112],[400,420]],'#0033ad55',1)
 }
 function stars(c,t,u){
  base(c,deep);const cx=380,cy=256,spread=40+u*230;
  c.fillStyle='#fff';for(let i=0;i<220;i++){
   const a=i*2.39996+t*.012,r=10+spread*pow((i+1)/220,.62),x=cx+r*cos(a),y=cy+r*.72*sin(a);
   const s=i%17===0?3:1;c.fillRect(x,y,s,s)
  }
  circle(c,cx,cy,25,'#fff',null);circle(c,cx,cy,9,gold,null);
  line(c,[[cx+spread*.74,cy-15],[675,118]],'#ffffff88',1,[5,6]);label(c,'Fe',686,113,22,'#fff')
 }
 function ocean(c,t,u){
  base(c);const levels=[['#b7ddea',.48],['#5ca59d',.42],['#0033ad',.28]];
  levels.forEach(([col,o],k)=>{
   c.save();c.globalAlpha=o;c.fillStyle=col;c.beginPath();c.moveTo(60,150+k*38);
   for(let x=60;x<=740;x+=12)c.lineTo(x,150+k*38+22*sin(x*.018+t*.18+k));
   c.lineTo(740,440);c.lineTo(60,440);c.closePath();c.fill();c.restore()
  });
  const count=Math.round(8+u*72);for(let i=0;i<count;i++){
   const x=90+(i*83)%620,y=220+(i*i*19)%180;circle(c,x,y,2+(i%3),rust,null)
  }
  for(let x=90;x<720;x+=70)line(c,[[x,82],[x-90,430]],'#ffffff77',2)
 }
 function harvest(c,t,u){
  base(c);c.fillStyle=deep;c.fillRect(36,36,728,458);c.save();c.translate(400,64);
  c.strokeStyle='#dff6ff';c.lineCap='round';
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-8,105,8,178,0,250);c.lineWidth=7;c.stroke();
  for(let i=0;i<18;i++){
   const y=90+i*9,a=(i%2?1:-1)*(25+i*2.8),len=50+i*6;
   c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(a*.35,y+len*.4,a,y+len);c.lineWidth=max(1,5-i*.2);c.stroke()
  }
  const pull=70*u;for(let i=0;i<32;i++){
   const a=i*2.39996,r=48+6*(i%5),x=r*cos(a),y=190+r*.5*sin(a)+pull;
   circle(c,x,y,3,gold,null)
  }
  c.restore();
  c.fillStyle=green;c.beginPath();c.ellipse(352,75,58,22,-.35,0,tau);c.fill();c.beginPath();c.ellipse(448,75,58,22,.35,0,tau);c.fill()
 }
 function oxygen(c,t,u){
  base(c);const pts=[[270,175],[530,175],[270,355],[530,355]];
  pts.forEach(([x,y],i)=>{
   circle(c,x,y,48,'#dce3ea',deep,3);label(c,'Fe',x,y+8,19,deep,'center');
   const p=clamp((u-.08*i)*1.45),ox=x+(1-p)*105*cos(i*PI/2),oy=y+(1-p)*76*sin(i*PI/2);
   circle(c,ox-9,oy,10,p?'#fff':sky,ink,2);circle(c,ox+9,oy,10,p?'#fff':sky,ink,2);
   if(p>.75)line(c,[[x+34*cos(i*PI/2),y+34*sin(i*PI/2)],[ox,oy]],red,3)
  });
  label(c,'4',400,281,32,ink,'center')
 }
 function energy(c,t,u){
  base(c);c.save();c.translate(95,95);
  for(let i=0;i<12;i++){
   const x=i*51,y=i%2?258:28;c.fillStyle=i%2?'#dbe8ff':'#fff';c.beginPath();c.moveTo(x,28);c.lineTo(x+25,y);c.lineTo(x+51,28);c.lineTo(x+51,330);c.lineTo(x+25,330-y+28);c.lineTo(x,330);c.closePath();c.fill();c.strokeStyle=ink;c.lineWidth=1.4;c.stroke()
  }
  const p=(u+t*.018)%1,x=25+p*550,y=180+112*sin(p*PI*12);circle(c,x,y,8,gold,null);c.restore();
  arrow(c,118,452,682,452);label(c,'ひだ',400,486,17,ink,'center')
 }
 function cycle(c,t,u){
  base(c);const cx=400,cy=260,R=165,p=u*tau-PI/2;
  c.lineWidth=28;c.strokeStyle=sky;c.beginPath();c.arc(cx,cy,R,0,tau);c.stroke();
  c.strokeStyle=ink;c.lineWidth=2;c.setLineDash([3,12]);c.beginPath();c.arc(cx,cy,R,0,tau);c.stroke();c.setLineDash([]);
  const stops=[['血',-PI/2],['回収',0],['保管',PI/2],['再び',PI]];
  stops.forEach(([s,a])=>{circle(c,cx+R*cos(a),cy+R*sin(a),29,paper,ink,2);label(c,s,cx+R*cos(a),cy+R*sin(a)+6,14,ink,'center')});
  const x=cx+R*cos(p),y=cy+R*sin(p);ellipse(c,x,y,34,20,red,deep,2,p+PI/2);circle(c,x,y,5,gold,null)
 }
 function run(c,t,u){
  base(c);const speed=.4+u*1.8;
  line(c,[[65,400],[735,400]],ink,2);
  for(let i=0;i<7;i++){
   const x=100+i*100+(i%2?u*16:-u*16),y=340-(i%2)*48;
   c.save();c.translate(x,y);c.rotate((i%2?-.16:.16));ellipse(c,0,0,22,53,i%2?ink:deep,null,0);c.restore();
   if(i<6)line(c,[[x+28,y-20],[x+65,y-34-u*30]],'#0033ad55',1,[4,6])
  }
  for(let i=0;i<5;i++){
   const r=22+i*18*speed;c.beginPath();c.arc(97,112,r,-.58,.58);c.strokeStyle=i%2?red:ink;c.lineWidth=2;c.stroke()
  }
  label(c,u>.55?'はしる':'あるく',700,93,22,ink,'right')
 }
 function memory(c,t,u){
  base(c,sky);const nodes=[[205,180],[400,120],[595,180],[295,360],[505,360]];
  line(c,[nodes[0],nodes[1],nodes[2],nodes[4],nodes[3],nodes[0]],'#0033ad55',1,[5,8]);
  nodes.forEach(([x,y],i)=>{
   const pulse=.5+.5*sin(t*2-i*1.35),lit=pulse>.84;
   circle(c,x,y,46,lit?'#fff':ink,ink,3);label(c,String(i+1),x,y+8,20,lit?ink:'#fff','center');
   if(lit){circle(c,x,y,58,null,'#ffffffaa',2);circle(c,x,y,67,null,'#ffffff66',1)}
  })
 }
 function night(c,t,u){
  base(c,deep);c.fillStyle='#0b317e';c.fillRect(54,70,692,390);
  for(let i=0;i<44;i++)line(c,[[54,110+i*8],[746,95+i*8+8*sin(i*.8)]],i%4?'#9cb9eb22':'#dce8ff35',1);
  c.strokeStyle='#fff';c.lineCap='round';c.lineWidth=24;c.beginPath();c.moveTo(246,382);c.bezierCurveTo(330,330-u*90,420,340+u*70,560,236-u*36);c.stroke();
  c.strokeStyle=red;c.lineWidth=3;c.beginPath();c.moveTo(246,382);c.bezierCurveTo(330,330-u*90,420,340+u*70,560,236-u*36);c.stroke();
  for(let i=0;i<10;i++)circle(c,105+i*63,112+14*sin(i),1.5,'#fff',null)
 }
 function nail(c,t,u){
  base(c,'#f5f6f8');
  const profiles=[.08,.36,.68];profiles.forEach((v,k)=>{
   const x=110+k*250,cup=(u-.5)*(40+30*k);
   c.fillStyle='#fff';c.beginPath();c.moveTo(x,330);c.quadraticCurveTo(x+105,208-cup,x+210,330);c.lineTo(x+210,375);c.quadraticCurveTo(x+105,275-cup,x,375);c.closePath();c.fill();c.strokeStyle='#929ba6';c.lineWidth=2;c.stroke();
   line(c,[[x,404],[x+210,404]],ink,1,[4,5]);circle(c,x+105,404,4,ink,null)
  });
  label(c,'横から見る',400,96,19,ink,'center')
 }
 function inkPlate(c,t,u){
  base(c,'#f7f4ed');const intact=score.original(),xAt=i=>142+76*i+(i>3?18:0),ys=[292,262,232,217,247,277,262,292],k=Math.round(u*7);
  c.save();c.translate(0,-8);
  for(let j=0;j<5;j++)line(c,[[76,220+j*31],[724,220+j*31]],'#18213a',2);
  line(c,[[82,212],[82,360]],'#18213a',5);line(c,[[714,212],[714,360]],'#18213a',5);
  for(let i=0;i<8;i++){
   const x=xAt(i),y=ys[i],hole=!intact&&(i===2||i===5);
   if(hole){
    c.save();c.globalCompositeOperation='destination-out';ellipse(c,x,y,24,15,'#000',null,0,-.28);c.restore();
    for(let n=0;n<14;n++)line(c,[[x-28+n*4,y-19-abs(7-n)*.8],[x-32+n*5,y+20+abs(7-n)*.6]],rust,.7)
   }else ellipse(c,x,y,21,12,'#18213a',null,0,-.28);
   if(!hole)line(c,[[x+17,y-2],[x+18,y-79]],'#18213a',3);
   circle(c,xAt(i),452,k===i?7:3,k===i?ink:'#7d8798',null)
  }
  const light=xAt(k);circle(c,light,ys[k],42,null,gold,2);circle(c,light,ys[k],51,null,'#c38b2d77',1);
  c.restore();
  label(c,intact?'補強前の音':'欠けた音',400,490,16,ink,'center')
 }
 function octopus(c,t,u){
  base(c,'#f5f8ff');
  c.save();c.translate(278,258);c.strokeStyle=ink;c.lineCap='round';
  const arms=[[-2.8,144],[-2.35,164],[-1.9,150],[-1.42,168],[-.82,157],[-.27,170],[.3,152],[.77,162]];
  arms.forEach(([a,len],i)=>{
   c.beginPath();c.moveTo(0,22);c.bezierCurveTo(40*cos(a-.5),55*sin(a-.5),len*cos(a),len*sin(a),len*.76*cos(a+.9),len*.76*sin(a+.9));c.lineWidth=18-i%3*2;c.stroke();
   for(let n=1;n<6;n++)circle(c,len*.13*n*cos(a+.25),len*.13*n*sin(a+.25),2.2,paper,null)
  });
  c.fillStyle=ink;c.beginPath();c.ellipse(0,-46,80,105,-.12,0,tau);c.fill();
  circle(c,-27,-55,10,paper,null);circle(c,20,-58,10,paper,null);circle(c,-24,-55,4,deep,null);circle(c,23,-58,4,deep,null);
  c.restore();
  const joined=u>.5,cu=joined?'#1f69c9':'#dbe5ef',fe=joined?red:'#8d2837';
  [168,365].forEach((y,j)=>{
   circle(c,632,y,69,j?fe:cu,deep,3);label(c,j?'Fe':'Cu　Cu',632,y+9,22,j?'#fff':deep,'center');
   const drift=(1-u)*54,yy=y-92-drift;circle(c,622,yy,10,paper,ink,2);circle(c,642,yy,10,paper,ink,2);
   if(joined)line(c,[[632,yy+12],[632,y-61]],gold,2)
  });
  line(c,[[516,60],[516,466]],'#0033ad33',1);label(c,joined?'さんそが ついた':'さんそが はなれた',632,484,15,ink,'center')
 }
 return {meteorite,gate,ink:inkPlate,octopus,capillary,ferritin,citrus,hijiki,stars,ocean,harvest,oxygen,energy,cycle,night,nail}
})();
