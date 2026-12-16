/* Three visual studies. Coordinates are shared by the previews and the full-size works. */
const IronLights=(()=>{
 const tau=2*Math.PI, {sin,cos,sqrt,exp,pow,abs}=Math;
 const night='#001b6e',blue='#0033ad';
 const rng=initial=>{let q=initial;return ()=>((q=Math.imul(1664525,q)+1013904223>>>0)/4294967296)};
 const random=rng(4411);
 const sky=Array.from({length:525},()=>[800*random(),random()*395,random()**2*1.35,.4+random()*.45]);
 const circle=(c,x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()};
 const fill=(c,color)=>{c.fillStyle=color;c.fillRect(0,0,800,530)};
 const mist=(c,x,y,r,palette)=>{let g=c.createRadialGradient(x,y,0,x,y,r);palette.forEach((cl,i)=>g.addColorStop(i/(palette.length-1),cl));circle(c,x,y,r,g)};
 function dream(c,t,u){
  const g=c.createLinearGradient(0,0,0,530);g.addColorStop(0,'#00104b');g.addColorStop(.62,'#0033ad');g.addColorStop(1,'#2e78f3');fill(c,g);
  for(const [x,y,r,o] of sky){c.globalAlpha=o*(.7+.29*sin(t*1.4+x));circle(c,x,y,r,'white')}c.globalAlpha=1;
  mist(c,523,171,150,['#d1ecff83','#cbe3ff25','#4894fb00']);
  // Crescent and engraved horizontal shadow
  c.save();c.translate(523,171);c.rotate(-.5+.035*cos(.3*t));
  circle(c,0,0,79,'#f8fcff');c.beginPath();c.arc(0,0,79,0,tau);c.clip();
  let shade=c.createLinearGradient(-85,0,100,0);shade.addColorStop(0,'#8bafec');shade.addColorStop(.94,'#fff');circle(c,36,-26,78,shade);
  for(let i=-76;i<82;i+=3){let k=sqrt(81*81-i*i);c.fillStyle='#0033ad25';c.fillRect(-k,i,2*k,1)}c.restore();
  for(let k=0;k<3;k++){
   const n=[28,34,38][k],bottom=358+56*k;
   c.beginPath();
   for(let i=0;i<n;i++){
    const y=bottom+i*4.25,b=i/n;
    for(let x=0;x<=804;x+=4){
     const w=(x-400)/400;
     const height=y+sin(w*4+k*4+.58*t+1.3*b)*(20+9*k)+13*sin(w*6-.4*t-2*b)
       +(1-u)*exp(-w*w*2.5)*(33*sin(12*w+2.8*t+k+b)+15*sin(21*w-1.83*t-k-b*4.4));
     if(x)c.lineTo(x,height);else c.moveTo(x,height)
    }
    if(i===0){c.save();c.lineTo(810,600);c.lineTo(-10,600);c.fillStyle=['#002277','#063cb7','#001750'][k];c.fill();c.restore()}
   }
   c.strokeStyle=['#7cbaff','#c1e4ff','#729aff'][k];c.lineWidth=k===1?1.45:.86;c.globalAlpha=.85;c.stroke();c.globalAlpha=1
  }
 }
 const nodes=[[156,285],[307,134],[512,127],[644,314],[380,403]];
 function mind(c,t,u){
  fill(c,'#e9f2ff');const r=rng(457);
  for(let i=0;i<7;i++){
   let [x,y]=nodes[i%5],[xx,yy]=nodes[(i+1+(i>=5?1:0))%5];
   for(let j=0;j<25;j++){
    let bend=(j-12)*6+50*cos(2.4*i)+15*sin(t*.8+j*.09);
    c.beginPath();c.moveTo(x,y);
    c.bezierCurveTo(x+(xx-x)*.37+bend,y+(yy-y)*.23-bend*1.18,x+(xx-x)*.61-bend,y+(yy-y)*.88+bend,xx,yy);
    c.strokeStyle='rgba(0,51,173,'+(.12+.28*r())+')';c.lineWidth=.45+.6*r();c.stroke()
   }
   for(let j=0;j<90;j++){
    const phase=(r()+t*.07)%1, offset=r()*120;
    circle(c,x+(xx-x)*phase+offset*sin(phase*6.28+i),y+(yy-y)*phase-offset*cos(phase*6.28+i),r()*1.9,'#0033ad77')
   }
  }
  for(let i=0;i<5;i++){
   const [x,y]=nodes[i];
   mist(c,x,y,92,['#ffffff','#e9f2ffcc','#e9f2ff00']);
   for(let k=0;k<7;k++){c.beginPath();c.arc(x,y,41+k*4+2*sin(k*.81-t+i),0,tau);c.strokeStyle='#0033ad70';c.lineWidth=.75;c.stroke()}
   circle(c,x,y,40,blue);
   if(u<0&&i===2){circle(c,x,y,37,'#fff');circle(c,x,y,12,blue)}
  }
 }
 function nail(c,t,u){
  const g=c.createLinearGradient(0,0,800,530);g.addColorStop(0,'#d1e5ff');g.addColorStop(.72,'#f4faff');g.addColorStop(1,'#c9deff');fill(c,g);
  // Parallel profiles of a curved translucent nail plate; the free edge rises with u.
  const rot=.19,p=(s,v)=>{
   let x=217*s*(1-.12*Math.pow(Math.abs(v),4))+.2*18*v,y=154*v*sqrt(1-.7*pow(s,6)),z=65*(1-v*v)+ (42-121*u)*(1-s*s)+49*u*pow((s+1)/2,5);
   return [392+x*cos(rot)-y*sin(rot),286+.55*(x*sin(rot)+y*cos(rot))-z]
  };
  function profile(v,dy=0){
   const line=new Path2D();
   for(let i=0;i<=80;i++){const s=-1+i/40,[x,y]=p(s,v);if(i)line.lineTo(x,y+dy);else line.moveTo(x,y+dy)}
   return line
  }
  const shadow=c.createRadialGradient(408,373,9,408,373,260);shadow.addColorStop(0,'#0033ad64');shadow.addColorStop(1,'#0033ad00');c.save();c.translate(0,210);c.scale(1,.46);fill(c,shadow);c.restore();
  for(let i=13;i>=0;i--){c.strokeStyle=i%2?'#13479d':'#0033ad';c.lineWidth=2.4;c.stroke(profile(1,i))}
  for(let i=-85;i<=85;i++){
   const v=i/85,j= .5+v*.48;
   const hl=.5+.27*sin(.68*t+u*3.4)+.05*v;
   const hue=c.createLinearGradient(130,0,664,0);
   hue.addColorStop(0,'#001960');hue.addColorStop(hl-.17,'#0033ad');hue.addColorStop(hl-.05,'#9cbffe');
   hue.addColorStop(hl,'#ffffff');hue.addColorStop(hl+.1,'#4471cb');hue.addColorStop(1,'#002076');
   const path=profile(v);c.lineWidth=5.8;c.strokeStyle=hue;c.stroke(path);
   if(i%2===0){c.strokeStyle='rgba(255,255,255,'+(.12+.65*j)+')';c.lineWidth=.75;c.stroke(path)}
  }
  c.lineWidth=2.5;c.strokeStyle='#fff';c.stroke(profile(1));
  c.strokeStyle=blue;c.lineWidth=1.25;c.setLineDash([4,6]);c.beginPath();c.moveTo(115,420);c.lineTo(685,420);c.stroke();c.setLineDash([]);
  c.beginPath();for(let i=0;i<=160;i++){let s=(i-80)/80;c.lineTo(180+i*2.75,420-(44-97*u)*(1-s*s)-23*u*pow((s+1)/2,5))}c.lineWidth=4;c.lineCap='round';c.stroke();
  circle(c,180,420,5,blue);circle(c,620,420-23*u,5,blue)
 }
 return {dream,nail,mind,nodes}
})();
