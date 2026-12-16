/* Longitudinal section. The slider moves the point of focus; the folding
   and the bright marks show where electron transfer takes place. */
const energyFold=u=>Math.max(0,Math.min(11,Math.round(546*(Math.max(0,Math.min(1,u))-.5)/47.2+5.5)));
/* Deterministic grain positions of the approved print. The original RNG
   order is retained, including the discarded grains; only immutable
   components are generated once. The current curvature, focus and time
   are still evaluated at full precision for every painted grain. */
const energyImpressionGrains=(()=>{
  const {PI,cos,min,max,abs,sqrt,exp}=Math,TAU=2*PI,R=331;
  let seed=13916;const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  const rim=[[],[]],chamber=[],folds=[];
  for(let i=0;i<3200;i++){
    const a=rnd()*TAU,f=.895+.103*rnd(),x=R*cos(a),light=.5+.5*cos(a+1.1),r=.22+rnd()**2*.69;
    rim[light>.47?0:1].push([x,f,a>PI?-1:1,r]);
  }
  for(let i=0;i<650;i++){const x=620*rnd()-310,y=(rnd()-.5)*260;chamber.push([x,y,.19+rnd()*.41])}
  for(let j=0;j<12;j++){
    const p=j*11.53,groups=[[],[]];
    for(let k=0;k<850;k++){
      const q=rnd(),s=2*rnd()-1,r=.17+rnd()**2*.67;
      const shade=.28+.67*min(1,abs(s+.22)**1.35);
      if(rnd()<shade){
        const ridge=1+.25*cos(q*8+p)+1.09*exp(-q*q*39);
        const tip=q<.85?1:sqrt(max(0,1-((q-.85)/.15)**2));
        groups[s>.05||s<-.72?1:0].push([q,s,r*(1.15+.2*shade),ridge,tip,q*7.6+p,4+q*4]);
      }
    }
    folds.push(groups);
  }
  return {rim,chamber,folds};
})();
/* Approved 2026-12-16: third study, engraved membrane impression. */
function drawEnergyImpressionBase(c,t,u,trace=null) {
  const {PI,sin,cos,max,min,abs,sqrt,exp}=Math,TAU=2*PI,blue='#0033AD';
  const line=(pts,col,w,close=false)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  const fill=(pts,col)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()};
  const dot=(x,y,r,col)=>{c.fillStyle=col;if(r<1){c.fillRect(x-r,y-r,2*r,2*r);return}c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  const ramp=(g,stops)=>{stops.forEach(([n,col])=>g.addColorStop(n,col));return g};
  const R=331,focus=546*(min(1,max(0,u))-.5),selected=energyFold(u);
  const spine=x=>27*cos(x*.012+.22*sin(.48*t))+9*sin(x*.016+.1*t)-1;
  const girth=x=>(131+12*sin(1.38+x*.015+t*.33)+9*cos(x*.02))*sqrt(max(0,1-(abs(x)/R)**2.52));
  const boundary=Array.from({length:193},(_,i)=>{const a=i*TAU/192,x=R*cos(a);return [x,spine(x),girth(x)*(a>PI?-1:1)]});
  const outline=(f,y=0)=>boundary.map(([x,s,w])=>[x*f,s+w*f+y]);
  const direct=(a,f,off=0)=>{const x=R*cos(a);return [x*f,spine(x)+girth(x)*(a>PI?-1:1)*f+off]};
  function silver(x,y,r){
    const g=ramp(c.createLinearGradient(x-r*.6,y-r*.9,x+r*.55,y+r*.8),[[0,'#799ee8'],[.24,'#fff'],[.41,'#bed6f2'],[.56,'#122579'],[.68,'#31558a'],[.92,'#bddcfa'],[1,'#fff']]);
    dot(x,y,r+.65,'#0033ad68');dot(x,y,r,g);dot(x-r*.29,y-r*.5,r*.16,'#fff');
  }
  c.save();c.lineCap='round';c.lineJoin='round';c.fillStyle='#E9F2FF';c.fillRect(0,0,800,530);
  c.translate(400,265);c.rotate(-.285+.027*sin(.24*t));c.scale(1+.012*cos(1.28*t),1+.032*sin(1.28*t));
  // Four quiet echoes of the silhouette, spaced like a physical relief print.
  for(let i=0;i<5;i++)line(outline(1.06+i*.034,4+i*1.4),'rgba(0,51,173,'+(.105-i*.015)+')',.48,true);
  // Grained contact shadow. A few lines, no atmospheric wash.
  for(let i=8;i>=0;i--)line(outline(1.003+i*.0018,12+i*1.56),'rgba(0,51,173,'+(.11-i*.01)+')',1.15,true);
  // Build the outer shell in three-dimensional layers. A dark lower lip and
  // pale upper cross-section provide the sense of thickness in a small view.
  fill(outline(1,11),'#b8cef2');
  for(let i=0;i<9;i++)line(outline(1-i*.0017,12-i*1.24),(i%3===0?'#9bbcf8aa':'#0033ad82'),.66,true);
  fill(outline(1),'#a7c1eb');
  for(let j=0;j<19;j++)line(outline(.996-j*.00575,1.2-j*.18),(j===5?'#fff':j%3===1?'#d4e7ffb8':'#1749ae95'),j===5?1.35:.95,true);
  // Group the tiny grains by ink instead of changing paint for every grain.
  energyImpressionGrains.rim.forEach((g,i)=>{
    c.fillStyle=i?'#0033adc1':'#fff9';
    for(const [x,f,dir,r] of g){
      const xx=x*f,y=spine(x)+girth(x)*dir*f+0;
      c.fillRect(xx-r,y-r,r*2,r*2)
    }
  });
  // Pale interior of the section with only a shallow edge shade. Clip all
  // the folds to the original chamber, avoiding protruding cut-off tips.
  const chamber=outline(.89,-5);
  fill(chamber,'#f4f8ff');
  c.save();c.clip();
  for(let i=0;i<9;i++)line(outline(.888-i*.006,-5+i*.15),'rgba(0,51,173,'+(.18-i*.016)+')',2.25,true);
  for(const [x,y,r] of energyImpressionGrains.chamber)dot(x,y,r,'#0033ad23')
  const marks=[];
  for(let j=0;j<12;j++){
    // All positions, curvature and relative sizes from the production renderer.
    const x=(j-5.5)*47.2,dir=j%2?-1:1,p=j*11.53,w=girth(x)*.886,y=spine(x)-5-w*dir;
    const amplitude=w*(1.15+.24*cos(p)+.053*sin(.92*t+p)),focusGain=exp(-(((x-focus)/77)**2));
    const half=12+2.8*cos(p)+3*focusGain,theta=.27*sin(p)+.078*cos(t*.54+p);
    const bend=q=>cos(q*7.6+p+.25*cos(t*.7))*(4+q*4)+q*theta*41;
    const width=q=>half*(1+.25*cos(q*8+p)+1.09*exp(-q*q*39))*(q<.85?1:sqrt(max(0,1-((q-.85)/.15)**2)));
    const pts=Array.from({length:60},(_,i)=>{const q=(i-11)/48;return [bend(q),q*amplitude,width(q)]});
    const border=(s,dx=0,dy=0)=>pts.map(([x,y,w])=>[x+w*s+dx,y+dy]);
    const shape=(dx=0,dy=0)=>[...border(-1,dx,dy),...border(1,dx,dy).reverse()];
    c.save();c.translate(x,y);c.scale(1,dir);
    // Offset thickness projects in one light direction on both alternating folds.
    for(let k=4;k>=0;k-=2)fill(shape(2+k*.8,dir*(2+k*.55)),'rgba(0,51,173,'+(.085+k*.005)+')');
    fill(shape(3,dir*4),'#a2bce8');
    for(let k=0;k<6;k++)line(border(1,3-k*.48,dir*(4-k*.55)),'#8fb4ed9a',.64);
    // Main surface has volume via cross-sectional line spacing, not gloss.
    fill(shape(),'#e9f2ff');
    c.save();c.clip();
      // Narrow bands of successive ink densities define the cross-section.
      // Darkest at the receding lip; no specular gradient or broad fill.
      for(const [lo,hi,col] of [[.17,.48,'#0033ad23'],[.48,.72,'#0033ad53'],[.72,.91,'#0033ada1'],[.91,1,'#0033ad'],[-1,-.88,'#0033ad91'],[-.88,-.7,'#0033ad45']]){
        fill([...border(lo),...border(hi).reverse()],col)
      }
    for(let k=0;k<=18;k++){
      const angle=(k/18-.5)*PI,s=sin(angle);
      line(border(s),(k===7?'#f7fbff':k<7?'#0033ad62':k>=15?'#e9f2ff80':'#0033adad'),k===7?1.15:.57)
    }
    const bendPhase=.25*cos(t*.7);
    energyImpressionGrains.folds[j].forEach((g,i)=>{
      c.fillStyle=i?'#0033adcc':'#0033ad6d';
      for(const [q,s,r,ridge,tip,phase,span] of g){
        const xx=cos(phase+bendPhase)*span+q*theta*41+(half*ridge*tip)*s,yy=q*amplitude;
        c.fillRect(xx-r,yy-r,r*2,r*2)
      }
    });
    c.restore();
    line(border(-1),'#2859b9',.9);line(border(1),'#0033ad',1.05);
    for(let h=0;h<3;h++){
      const q=.2+.304*h+.052*sin(j*3+h),side=(j+h)%2?-1:1,xx=bend(q)+side*(width(q)+4),yy=q*amplitude;
      const r=(3.5+1.5*cos(h*3+j))*(1+.64*focusGain);
      silver(xx,yy,r);
      if(j===selected)marks[h]={x:x+xx,y:y+dir*yy,r}
    }
    if(trace===null){
      const power=.34+.66*focusGain;
      for(let i=0;i<2;i++){
        const pos=(t*.51+j*.83+i*.56)%1,q=i?1-pos:pos;
        for(let k=7;k>=0;k--){
          const z=q+(i?1:-1)*k*.018;if(z<0||z>1)continue;
          const xx=bend(z)+(i?-1:1)*width(z),yy=z*amplitude;
          dot(xx,yy,max(.4,(1-k*.125)*3.5*power),k===0?'#fff':'#e9f2ffb0');
          if(k===0){c.beginPath();c.arc(xx,yy,4.5*power,0,TAU);c.strokeStyle='#0033ad99';c.lineWidth=.8;c.stroke()}
        }
      }
    }
    c.restore()
  }
  c.restore();
  c.restore();
  // Finishing pass: marks remain at the actual positions of the selected
  // fold; all rim strokes are painted after the mark, as in the original.
  return (target,step)=>{
    c=target;
    c.save();c.lineCap='round';c.lineJoin='round';
    c.translate(400,265);c.rotate(-.285+.027*sin(.24*t));c.scale(1+.012*cos(1.28*t),1+.032*sin(1.28*t));
    const mark=marks[step];
    if(mark){
      c.save();c.beginPath();chamber.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();
      const {x,y,r}=mark;c.beginPath();c.arc(x,y,r+9,0,TAU);c.strokeStyle=blue;c.lineWidth=1.3;c.stroke();c.beginPath();c.arc(x,y,r+5,0,TAU);c.strokeStyle='#fff';c.lineWidth=2;c.stroke();silver(x,y,r);
      c.restore()
    }
    line(chamber,'#0033ad9f',1.4,true);
    line(outline(.902,-6),'#f9fcff',1.15,true);
    // Registration dots follow the near edge of the double membrane.
    for(let i=0;i<158;i++){
      const a=PI*(.025+.95*i/157),[x,y]=direct(a,.94,1.5);
      dot(x,y,.65+.25*sin(a),'#e9f2ffc9')
    }
    c.restore()
  }
}

// Keep a single exact-resolution
// base per live canvas while the shape and the focus are stationary.
// Animation is never quantized; changing time, focus, size, or DPR rebuilds.
const energyReliefCache=new WeakMap();
function drawEnergy(c,t,u,trace=null){
  const m=c.getTransform(),w=c.canvas.width,h=c.canvas.height;
  if(trace===null || m.b || m.c || m.e || m.f || Math.abs(m.a-w/800)>1e-6 || Math.abs(m.d-h/530)>1e-6){
    energyReliefCache.delete(c);
    drawEnergyImpressionBase(c,t,u,trace)(c,trace);
    return
  }
  let row=energyReliefCache.get(c);
  const matches=row&&row.w===w&&row.h===h&&row.t===t&&row.u===u;
  if(!matches){
    // First view and a moving slider use the normal direct path. Do not
    // pay for a buffer that might never be reused.
    row={w,h,t,u,base:row?.w===w&&row?.h===h?row.base:null,finish:null};
    energyReliefCache.set(c,row);
    drawEnergyImpressionBase(c,t,u,trace)(c,trace);
    return
  }
  if(!row.finish){
    // Only after a repeated observation, render a single base to reuse.
    const base=row.base||(typeof OffscreenCanvas==='function'?new OffscreenCanvas(w,h):document.createElement('canvas'));
    if(base.width!==w)base.width=w;
    if(base.height!==h)base.height=h;
    const q=base.getContext('2d',{willReadFrequently:!!c.getContextAttributes?.().willReadFrequently});
    // Paint in the live context first, then copy only the unfinished base.
    // Avoid an extra raster pass and reading a separate rendering backend.
    row.finish=drawEnergyImpressionBase(c,t,u,trace);
    q.resetTransform();q.globalCompositeOperation='copy';q.drawImage(c.canvas,0,0);q.globalCompositeOperation='source-over';
    row.base=base;
    row.finish(c,trace);
    return
  }
  c.save();c.resetTransform();c.drawImage(row.base,0,0);c.restore();
  row.finish(c,trace)
}

/* One turn of a 120-division dial. The last part of the gesture zooms
   into the recovery of the iron and its use in a newly forming cell.
   The angular positions illustrate a sequence, not numbered days. */
function drawCycle(ctx,t,u) {
  const {PI,sin,cos,min,max,abs,exp,hypot}=Math,tau=2*PI;
  const ease=x=>{x=max(0,min(1,x));return x*x*(3-2*x)};
  const loss=ease((u-.69)/.175),birth=ease((u-.855)/.145),released=loss-birth;
  let seed=97237;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  function dot(x,y,r,c){ctx.fillStyle=c;if(r<1.38&&typeof c==='string'){ctx.fillRect(x-.88*r,y-.88*r,1.76*r,1.76*r);return}ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
  function stroke(c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
  function ellipse(x,y,rx,ry,q,c,w){ctx.beginPath();ctx.ellipse(x,y,rx,ry,q,0,tau);if(w)stroke(c,w);else{ctx.fillStyle=c;ctx.fill()}}
  function stops(g,data){for(let [at,c] of data)g.addColorStop(at,c);return g}
  function halo(x,y,r,c) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c);g.addColorStop(1,'#a6d4ff00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  function metal(x,y,r) {
    const g=ctx.createLinearGradient(x-.48*r,y-.87*r,x+.48*r,y+.87*r);
    stops(g,[[0,'#97bbee'],[.26,'#fff'],[.44,'#a2bbe1'],[.55,'#132852'],[.68,'#375095'],[.85,'#d2e5ff'],[1,'#fff']]);
    dot(x,y,r+.7,'#e9f2ff');dot(x,y,r,g)
  }
  function disc(x,y,R,tilt,q,hero=false) {
    const a=max(.16,tilt),h=.27*(1-tilt*tilt);
    ctx.save();ctx.translate(x,y);ctx.rotate(q);ctx.scale(R,R);
    const side=ctx.createLinearGradient(-1,0,1,.27);
    stops(side,[[0,'#ffd2be'],[.095,'#f95454'],[.28,'#da1b3f'],[.55,'#a00731'],[.86,'#730426'],[1,'#ff7670']]);
    ctx.beginPath();ctx.ellipse(0,h*.4,1,a+h*.25,0,0,PI);ctx.lineTo(-1,-h*.49);
    ctx.ellipse(0,-h*.49,1,a,0,PI,tau);ctx.closePath();ctx.fillStyle=side;ctx.fill();
    ctx.translate(0,-h*.46);ctx.scale(1,a);
    const red=ctx.createRadialGradient(-.17,-.21,.06,0,0,1.04);
    stops(red,[[0,'#bf0d31'],[.28,'#bd1030'],[.48,'#ed2840'],[.72,'#ff6360'],[.87,'#f23648'],[1,'#b60832']]);
    dot(0,0,1,red);
    const soft=ctx.createLinearGradient(-.58,-.93,.56,1);
    stops(soft,[[0,'#ffd4c5ac'],[.38,'#ffede800'],[.87,'#8d00276d'],[1,'#ffb19d77']]);
    dot(0,0,1,soft);
    const pit=ctx.createRadialGradient(-.13,-.15,.06,0,0,.71);
    stops(pit,[[0,'#8e001de0'],[.27,'#ac0027ec'],[.6,'#d41337c5'],[.83,'#f3515308'],[1,'#f3515300']]);
    dot(0,0,.72,pit);
    const rim=ctx.createRadialGradient(-.38,-.61,0,-.38,-.61,.6);
    stops(rim,[[0,'#ffecde8c'],[.56,'#ffd6aa24'],[1,'#ffb59a00']]);
    dot(0,0,.99,rim);
    ctx.beginPath();ctx.arc(0,0,.982,3.41,5.38);stroke('#ffdbcaaf',hero ? .006 : .027);
    ctx.beginPath();ctx.arc(0,0,.52,.64,1.84);stroke('#ff938655',hero ? .009 : .02);
    if(hero){
      for(let i=0;i<13;i++){
        ctx.beginPath();ctx.arc(.01,-.02,.41+.044*i,-2.69+.012*i,1.8+.013*i);
        stroke(i%3===2?'#ffded82b':'#91122321',.005)
      }
      let state=seed;
      for(let j=0;j<610;j++){
        let r=.06+.89*Math.sqrt(rnd()),a=rnd()*tau;
        dot(r*cos(a),r*sin(a),.002+rnd()*.006,j%3?'#ffc5bc45':'#6a052737')
      }
      seed=state;
    }
    ctx.restore()
  }
  ctx.save();
  const bg=ctx.createRadialGradient(408,261,8,400,265,448);
  ctx.fillStyle=stops(bg,[[0,'#0649bd'],[.37,'#0033ad'],[.68,'#002277'],[1,'#001444']]);
  ctx.fillRect(0,0,800,530);ctx.translate(400,265);ctx.lineCap='round';
  for(let i=0;i<1040;i++){
    let x=rnd()*800-400,y=rnd()*530-265,w=rnd();
    dot(x+2*cos(i+.45*t),y+2*sin(i+.45*t),.29+w**5*1.49,i%6?'#93dfff44':'#bddbffa8')
  }
  // A second, more oblique particle orbit passes through the plane.
  const theta=-.32+.062*sin(.35*t);
  for(let i=0;i<12;i++){
    const r=306+i*9;
    ellipse(0,0,r,107+3*i,theta+.01*i,i%4?'#7fbfff2f':'#d5efff5d',.72)
  }
  for(let i=0;i<390;i++){
    const q=rnd()*tau+t*(.073+.12*rnd()),r=306+106*rnd(),x=r*cos(q),y=.36*r*sin(q);
    dot(x*cos(theta)-y*sin(theta),x*sin(theta)+y*cos(theta),.6+rnd()**3*2.2,i%5?'#b8dcffa5':'#fff')
  }
  // Small cells in the surrounding circulation.
  for(let j=0;j<8;j++){
    const r=284+38*(j%3),q=t*.115+j*tau/8+.14*sin(j*5.1);
    const x=r*cos(q),y=.78*r*sin(q),a=.55+.25*sin(t*.58+j*1.754);
    const radius=19+24*(.5+.5*sin(3*j+.54));
    ctx.globalAlpha=.61+.32*cos(q)**2;
    disc(x,y,radius,a,q*2+.5*t)
  }
  ctx.globalAlpha=1;
  const phase=tau*u-PI*.5;
  for(let i=0;i<5;i++)ellipse(0,0,172+i*12,172+i*12,0,i===2?'#e9f2ffac':'#dceeff44',.9);
  for(let j=0;j<120;j++) {
    const q=j*tau/120-PI*.5,a=cos(q),b=sin(q);
    const r=j%10===0?216:j%5===0?210:205;
    ctx.beginPath();ctx.moveTo(201*a,201*b);ctx.lineTo(r*a,r*b);
    stroke(j<120*u?'#e9f2ff':'#93c4ef89',j%10?1.25:2);
    dot(184*a,184*b,j%10?1.2:3,j<120*u?'#fff':'#76b3f591')
  }
  ctx.beginPath();ctx.arc(0,0,196,-PI*.5,phase);stroke('#e9f2ff',2.7);
  for(let i=0;i<380;i++){
    let q=rnd()*tau+.2*t,r=164+58*rnd()+6*cos(4*q+t*.5);
    dot(r*cos(q),r*sin(q),.35+rnd()**4*1.58,i%3?'#accdfd8e':'#fff')
  }
  const x=196*cos(phase),y=196*sin(phase);
  halo(x,y,48,'#e9f2ffd5');
  metal(x,y,13);ellipse(x,y,18,18,0,'#fff',1);
  // Spiraling material first disperses; then converges into a fresh disc.
  const size=1-.75*released,turn=-.43+.21*sin(t*.55)+loss*.82-birth*.96;
  const tilt=.68+.12*sin(t*.69);
  halo(0,0,149,'rgba(204,225,255,'+(.12+.84*released)+')');
  if(released<.999) {
    ctx.globalAlpha=1-ease((released-.39)/.59);
    disc(0,-1,137*size,tilt,turn,true);
    ctx.globalAlpha=1
  }
  for(let j=0;j<620;j++){
    const wave=4.83*rnd(),off=j%5*tau/5;
    const q=t*.192+off+wave+released*3.1+.24*rnd(),r=131+30*rnd();
    let X=r*cos(q),Y=tilt*r*sin(q);
    const outerX=X*cos(turn)-Y*sin(turn),outerY=X*sin(turn)+Y*cos(turn);
    const s=wave*1.4+t*.29+off+3.4*(loss+birth);
    const orbit=(13+146*wave/4.83)*(.81+.23*rnd());
    const px=outerX*(1-released)+orbit*cos(s)*released;
    const py=outerY*(1-released)+orbit*sin(s)*released;
    const sz=.55+rnd()**2*(1+1.2*released);
    const silver=j%4===0||released>.25+(j%101)*.00625;
    dot(px,py,sz,silver?'#ecfbffce':j%2?'#ff7c808e':'#ed516887')
  }
  for(let i=0;i<14;i++) {
    const q=i*tau/14+t*.31+.23*sin(i*3),m=i/14;
    const a=q+released*(1.84+2.4*m)+birth*5;
    const r=147+9*cos(i+t*.32),dx=r*cos(q),dy=(tilt*r+10)*sin(q);
    const R=22+134*m;
    const x=(dx*cos(turn)-dy*sin(turn))*(1-released)+R*cos(a)*released;
    const y=(dx*sin(turn)+dy*cos(turn))*(1-released)+R*sin(a)*released;
    const s=2+2*(1+sin(i*1.77))+(2+3*m)*released;
    halo(x,y,s*3,'#a4eaffae');metal(x,y,s)
  }
  ctx.restore()
}
