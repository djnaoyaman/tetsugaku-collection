/* Procedurally etched shell plates, projected in two moving depths.
   All artwork and light maps are drawn locally by the canvas. */
const ironCosmos = (() => {
  const { PI,sin,cos,pow,sqrt,exp,min,max,abs }=Math, tau=2*PI;
  const clamp=x=>min(1,max(0,x));
  const seed=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
  function disk(c,x,y,r,ink) {
    c.fillStyle=ink;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  }
  function glow(c,x,y,r,ink,weight=.32){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,ink);g.addColorStop(weight,ink.slice(0,-2)+Math.round(parseInt(ink.slice(-2),16)*.34).toString(16).padStart(2,'0'));
    g.addColorStop(1,ink.slice(0,-2)+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  function buffer(w,h,s) {
    const a=typeof OffscreenCanvas==='function'?new OffscreenCanvas(w*s,h*s):document.createElement('canvas');
    a.width=w*s;a.height=h*s;
    const c=a.getContext('2d');c.scale(s,s);return c
  }
  function line(c,x,y,x2,y2,w,ink){
    c.strokeStyle=ink;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()
  }
  function pin(c,x,y,k){
    glow(c,x,y,12*k,'#abdbff76',.15);
    c.beginPath();c.moveTo(x-8*k,y);c.lineTo(x-k*.6,y-k*.6);c.lineTo(x,y-11*k);c.lineTo(x+k*.6,y-k*.6);c.lineTo(x+8*k,y);c.lineTo(x+k*.6,y+k*.6);c.lineTo(x,y+11*k);c.lineTo(x-k*.6,y+k*.6);c.closePath();c.fillStyle='#e9f2ff';c.fill();
    disk(c,x,y,1.18*k,'white')
  }
  function sky() {
    const c=buffer(800,530,1.5),rnd=seed(26011);
    c.fillStyle='#001747';c.fillRect(0,0,800,530);
    glow(c,389,265,478,'#0033ade0',.53);
    glow(c,200,380,280,'#073cc441',.34);
    glow(c,666,62,240,'#1059e72a',.4);
    for(let i=0;i<1550;i++){
      const x=rnd()*800,y=rnd()*530,d=.24+pow(rnd(),7)*1.42;
      c.globalAlpha=.21+rnd()*.75;
      if(i%109===0)pin(c,x,y,.3+rnd()*.55);
      else {c.fillStyle=i%5?'#e9f2ff':'#70b2ff';c.fillRect(x,y,d,d)}
    }
    c.globalAlpha=1;return c.canvas
  }
  function shell(rear){
    const c=buffer(640,640,1.75),rnd=seed(299003+rear*957);c.translate(320,320);
    c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
    const palette=rear?['#4277ff','#214ef4','#559cff','#447eff','#2e8aff']:['#79acff','#e9f2ff','#6187ff','#5492ff','#b3d5ff','#ffc78e'];
    for(let family=0;family<55;family++){
      const a=tau*rnd(),span=.16+pow(rnd(),2)*1.54,rad=(rear?151:163)+(rnd()-.6)*(rear?118:68),
        ink=palette[Math.floor(rnd()*palette.length)],q=rnd()*tau,scale=.48+1.32*rnd(),lift=rnd()-.5,
        dense=family%4===0, cnt=dense?19:10,steps=Math.floor(46+span*48);
      for(let j=0;j<cnt;j++){
        const s=(j-cnt/2)/cnt,off=s*scale*42+1.9*(rnd()-.5),phase=s*.92;
        c.beginPath();
        for(let k=0;k<=steps;k++){
          const z=k/steps,l=a+span*(z-.5);
          const d=l+phase*.003, bend=q+z*4.8+sin(13*l+q)*.25;
          const r=rad+off*(.78+.54*sin(bend))+lift*75*(z-.5)+
            10*sin(3*d-1)+10*sin(9*d+2)+7*sin(15*d+q)+4.5*sin(29*d+phase*2.5+q)+
            4*sin(46*d-q+bend)+1.7*cos(76*d+phase-q)+.9*sin(147*d+s*2)+
            7*cos(12*z+phase-q)+rnd()*1.6;
          const twist=l+.053*sin(19*d+phase+q)-.014*cos(59*d+phase+q)+.024*sin(9*z-q+phase);
          const x=r*cos(twist),y=.966*r*sin(twist);
          if(!k)c.moveTo(x,y);else c.lineTo(x,y);
          if(rnd()<.29){
            const grain=.3+pow(rnd(),4)*1.7;
            c.fillStyle=ink+(rnd()<.14?'e2':'83');c.fillRect(x+14*(rnd()-.5),y+14*(rnd()-.5),grain,grain)
          }
        }
        c.lineWidth=3.5+7*rnd();c.strokeStyle=ink+'03';c.stroke();
        c.lineWidth=.25+pow(rnd(),3)*1.02;c.strokeStyle=ink+(dense?'29':'42');c.stroke()
      }
    }
    for(let i=0;i<5300;i++){
      const a=rnd()*tau,r=173+sin(7*a+1.7)*17+(rnd()+rnd()-1)*99,x=r*cos(a),y=r*sin(a),d=.32+pow(rnd(),7)*1.18;
      c.fillStyle=palette[i%palette.length]+'87';c.fillRect(x,y,d,d);
      if(i%71===0)glow(c,x,y,12,'#77b8ff29')
    }
    return c.canvas
  }
  let backdrop,inner,outer;
  function stars(c,t,u) {
    u=clamp(u);const r=seed(2409),v=clamp((u-.02)/.9),scale=.018+1.33*pow(v,.67);
    if(!backdrop)backdrop=sky();
    c.drawImage(backdrop,0,0,800,530);
    c.save();c.translate(400,265);c.globalCompositeOperation='lighter';
    for(let i=0;i<17;i++){
      const x=(r()-.5)*800,y=(r()-.5)*520;
      c.globalAlpha=.48+.4*sin(i+1.2*t);pin(c,x,y,.45+r()*.36)
    }
    const fire=exp(-u*5.4);
    c.globalAlpha=1;
    glow(c,0,0,165+140*u,'#1243c78c');
    if(u>.01){
      if(!inner){inner=shell(1);outer=shell(0)}
      const f=clamp((u-.01)*5);
      c.save();
      c.rotate(-.11+.051*sin(t*.25));
      let k=scale*(1+.018*cos(t*.74));
      c.globalAlpha=f*.8;
      c.drawImage(inner,-320*k,-320*k,640*k,640*k);
      c.restore();
      const spread=119+75*scale;
      for(let i=0;i<950;i++){
        const a=tau*r(),z=(r()+t*(.018+r()*.054))%1,d=(spread*(.87+z*.71))*scale*(.67+.42*r()),
          x=cos(a),y=sin(a),s=r();
        c.globalAlpha=f*(.34+.48*r())*sin(z*PI);
        line(c,d*x,d*y,(d+1+s*s*10)*x,(d+1+s*s*10)*y,.24+.84*r(),i%8?'#7ccaff':'#ffbf74')
      }
      c.save();k=scale*(1+.013*sin(t*.55));
      c.rotate(.037*sin(t*.35)+.017*cos(t*.53));
      c.globalAlpha=f*.94;
      c.drawImage(outer,-320*k,-320*k,640*k,640*k);
      c.restore()
    }
    c.globalAlpha=.38+.62*fire;
    const radius=2+31*exp(-u*9),pulse=1+.05*sin(t*2.15);
    glow(c,0,0,(91+187*fire)*pulse,'#4c95ffcc',.19);
    glow(c,0,0,radius*3.6,'#ceefffff',.36);
    for(let i=0;i<196;i++){
      const a=tau*r(),len=(1.2+pow(r(),4)*3.7)*radius*(.92+.14*sin(t*1.8+i));
      line(c,0,0,cos(a)*len,sin(a)*len,.25+.7*r(),'#94dfff60')
    }
    c.save();c.scale(1,.021);glow(c,0,0,radius*12,'#60ceffbb',.38);c.restore();
    c.globalAlpha=1;pin(c,0,0,.62+fire*5.3);
    disk(c,0,0,radius*pulse,'#e9f2ff');
    c.restore()
  }

  function ocean(c,t,u){
    u=clamp(u);const r=seed(3061);
    const rgb=(a,b,op=1)=>'rgba('+a.map((v,i)=>Math.round(v+(b[i]-v)*u)).join(',')+','+op+')';
    const water=c.createLinearGradient(80,0,210,530);
    water.addColorStop(0,rgb([132,185,255],[110,191,125]));
    water.addColorStop(.3,rgb([30,98,214],[4,120,86]));
    water.addColorStop(.7,rgb([0,51,173],[0,71,69]));
    water.addColorStop(1,rgb([0,23,76],[0,32,48]));
    c.fillStyle=water;c.fillRect(0,0,800,530);
    c.save();c.globalCompositeOperation='lighter';
    const sun=268+15*sin(t*.35);
    for(let i=0;i<83;i++){
      const x=r()*820-10,k=(x-sun)*1.55+48*sin(i+1.2*t),w=3+38*pow(r(),3),end=170+490*r(),
        light=c.createLinearGradient(x,10,x+.22*k,end);
      light.addColorStop(0,rgb([88,205,241],[179,255,128],(.027+r()*.135)*(.74+.26*sin(i*.6+t*.7))));
      light.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=light;c.beginPath();c.moveTo(x,0);c.lineTo(x+w,0);c.lineTo(x+w*3+k,end);c.lineTo(x+k,end);c.closePath();c.fill()
    }
    c.save();c.translate(sun,13);c.scale(1,.5);
    glow(c,0,0,320,u<.5?'#bdedff98':'#dcffcab0');
    glow(c,0,0,131,'#ffffffcd');c.restore();
    for(let j=0;j<34;j++){
      const base=j*1.5;
      c.lineWidth=.32+1.15*r();c.strokeStyle=rgb([184,236,255],[227,252,172],(.8-.8*j/34)*(.18+.6*r()));
      c.beginPath();
      for(let x=-10;x<=815;x+=6) {
        const wave=sin(.057*x+t*.92+j*.3)+sin(.029*x-j*.49-t)+.48*sin(.125*x+j*.43+1.33*t),
          y=base+wave*(2.4+j*.13)+4*sin(.024*x+t*.34);
        if(x<0)c.moveTo(x,y);else c.lineTo(x,y)
      }
      c.stroke()
    }
    c.restore();
    const particles=330+Math.round(670*u);
    for(let i=0;i<particles;i++){
      const z=pow(r(),3),x=(r()*820+14*sin(i+.3*t)+t*(2+6*z)+820)%820-10,
        y=(r()*550+6*cos(.45*t+i*7)+t*(i<330?-1.5:1)*(1+6*z)+550*100)%550-10;
      const size=.32+1.7*z;
      if(i%33===0)glow(c,x,y,size*6,'#c3ffff5b',.58);
      disk(c,x,y,size,i<330?'#d9fdff80':rgb([254,213,168],[255,219,151],.26+r()*.52))
    }
    // Spherical photosynthetic cells are strung in flexible filaments.
    function cell(x,y,rad,theta,detail){
      c.save();c.translate(x,y);c.rotate(theta);c.scale(rad,rad*.94);
      const coat=c.createRadialGradient(-.35,-.43,.06,.04,0,1.01);
      coat.addColorStop(0,rgb([180,247,255],[227,255,196]));
      coat.addColorStop(.26,rgb([43,180,210],[72,188,119]));
      coat.addColorStop(.67,rgb([1,81,160],[4,102,91]));
      coat.addColorStop(.85,rgb([15,155,186],[58,161,117]));
      coat.addColorStop(1,rgb([196,251,255],[192,254,216]));
      disk(c,0,0,1,coat);
      c.strokeStyle='#ebffffc2';c.lineWidth=.035;c.stroke();
      if(detail){
        c.lineWidth=.029;c.strokeStyle='#c5fffeb9';
        for(let j=0;j<4;j++){
          c.beginPath();c.arc(0,0,.86-j*.055,.3+j*.08,2.64-j*.058);c.stroke()
        }
        for(let n=0;n<24;n++){
          let q=n*2.39,rr=.13+.56*sqrt(n/24);
          disk(c,cos(q)*rr,sin(q)*rr,.017+(n%3)*.009,n%4?'#d4fff89a':'#00407785')
        }
        c.lineWidth=.1;c.strokeStyle='#e7ffffbd';c.beginPath();c.arc(0,0,.69,3.63,4.45);c.stroke()
      }
      c.restore()
    }
    function chain(x,y,rad,N,tilt,opacity,phase){
      let dist=0;c.save();c.globalAlpha=opacity;
      for(let j=0;j<N;j++){
        const a=phase+.63*t,ang=tilt+.59*sin(phase+j*.29+t*.52)+.18*sin(.74*j-a*.4),
          s=rad*(.92+.1*sin(j*2.6+phase)),d=dist+s*.98;
        x+=cos(ang)*d;y+=sin(ang)*d;
        dist=s*.98;
        cell(x,y,s,ang,rad>10);
      }
      c.restore()
    }
    chain(512+11*cos(t*.18),140+8*sin(.32*t),7.1,29,.06,.34,4.1);
    chain(-65,213+14*sin(.42*t),10,21,-.16,.5,2.1);
    chain(588,462+5*cos(.17*t),13,15,-.23,.54,6.4);
    chain(88+9*cos(.34*t),360+12*sin(.28*t),22.8,16,-.13,.98,3.1);
    for(let i=0;i<18;i++){
      const x=(i*199+71+sin(.19*t+i)*28)%810,y=60+(i*113)%473+11*sin(.34*t+i);
      glow(c,x,y,8+i%7*3,'#c7fff435',.67)
    }
  }
  return {stars,ocean}
})();
function drawStars(ctx,t,u){ironCosmos.stars(ctx,t,u)}
function drawOcean(ctx,t,u){ironCosmos.ocean(ctx,t,u)}
