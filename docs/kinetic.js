/* Side view, periodic cubic interpolation through gait landmarks.
   Distances from hip to knee and knee to ankle stay constant with speed.
   Foreground and far limbs alternate with a half-cycle offset. */
function drawRun(ctx,t,u) {
  const {sin,cos,PI,hypot,min,max,exp}=Math, tau=2*PI,rad=PI/180;
  u=min(1,max(0,u));const v=u*u*(3-2*u),mix=(a,b)=>a+(b-a)*v;
  const blue='#0033ad',dark='#002885',paper='#e9f2ff',white='#fff';
  let seed=2718281;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  function dot(x,y,r,c) {ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=c;ctx.fill()}
  function stroke(c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
  function ring(x,y,r,c,w){ctx.beginPath();ctx.arc(x,y,r,0,tau);stroke(c,w)}
  function line(x,y,X,Y,c,w){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);stroke(c,w)}
  // Keep limb phase continuous when the user changes speed mid-stride.
  const states=drawRun.samples||(drawRun.samples=new WeakMap());
  const prev=states.get(ctx),dt=prev?t-prev.t:0;
  const advance=prev&&dt>=0&&dt<.35;
  const velocity=92+238*v;
  const cycle=advance?prev.cycle+dt*mix(.86,1.57):t*mix(.86,1.57)+.03;
  const distance=advance?prev.distance+dt*velocity:t*velocity;
  states.set(ctx,{t,cycle,distance});
  const at=(p,r,a)=>[p[0]+sin(a)*r,p[1]+cos(a)*r];
  function joint(table,p){
    const z=(p+20)%1*12,i=Math.floor(z),h=z-i;
    const a=table[(i+11)%12],b=table[i],c=table[(i+1)%12],d=table[(i+2)%12];
    return b+h*.5*(c-a+h*(2*a-5*b+4*c-d+h*(3*(b-c)+d-a)));
  }
  // Angles of the thigh, shin and foot, relative to the world.
  function foot(p) {
    const thigh=rad*mix(joint([22,19,12,5,-3,-13,-20,-23,-11,10,24,26],p),
                         joint([29,17,0,-20,-31,-28,-8,18,47,62,61,48],p));
    const shin=rad*mix(joint([12,0,-5,-7,-10,-16,-25,-43,-57,-52,-24,7],p),
                        joint([1,-22,-35,-47,-64,-102,-124,-112,-89,-63,-32,-7],p));
    const tilt=rad*mix(joint([-13,0,0,0,0,5,20,42,49,30,6,-6],p),
                        joint([-5,0,6,39,62,80,101,96,68,38,13,-5],p));
    const depth=90*cos(thigh)+93*cos(shin)+max(15*cos(tilt)-10*sin(tilt),14*cos(tilt)+29*sin(tilt),9*cos(tilt)+39*sin(tilt));
    return {thigh,shin,tilt,depth}
  }
  function pose(cy,x) {
    const f=[foot(cy+.5),foot(cy)], r=(cy+200)% .5;
    const fly=180+17*exp(-(((r-.38)/.09)**2));
    const top=max(f[0].depth,f[1].depth,mix(171,fly)),depth=top+Math.log(exp(f[0].depth-top)+exp(f[1].depth-top)+exp(mix(171,fly)-top));
    const lean=rad*(mix(3,14)+1.3*sin(2*tau*cy));
    const hip=[x,449-depth], shoulder=at(hip,108,PI-lean),neck=at(shoulder,21,PI-lean-.08);
    const head=at(neck,23,PI-.22);
    const limbs=f.map((leg,i)=>{
      const p=cy+(i?0:.5);
      const pelvis=[hip[0]+4*cos(p*tau),hip[1]+1.7*sin(p*tau)];
      const arm=[shoulder[0]-7*cos(tau*(p-.04)),shoulder[1]+1.5*cos(tau*p)];
      const swing=rad*mix(-5-23*cos(tau*p),-23+52*cos(tau*(p-.305)));
      const bend=rad*mix(29-12*cos(tau*p),92+17*cos(tau*(p-.34)));
      const elbow=at(arm,66,swing),wrist=at(elbow,59,swing+bend);
      const knee=at(pelvis,90,leg.thigh),ankle=at(knee,93,leg.shin);
      return {...leg,pelvis,arm,elbow,wrist,knee,ankle,hand:swing+bend};
    });
    return {hip,shoulder,neck,head,limbs,lean}
  }
  const runner=pose(cycle,383-9*v),X=runner.hip[0],Y=runner.hip[1];
  ctx.fillStyle=paper;ctx.fillRect(0,0,800,530);
  const light=ctx.createRadialGradient(425,245,45,420,260,420);
  light.addColorStop(0,white);light.addColorStop(1,'#e9f2ff00');ctx.fillStyle=light;ctx.fillRect(0,0,800,530);
  ctx.lineCap='round';ctx.lineJoin='round';
  // Fine instrument arcs and a stream of particulate wake.
  for(let r of [183,199,217])ring(396,252,r,'#0033ad26',.75);
  for(let i=0;i<144;i++) {
    let q=tau*i/144, r=i%6?211:205;
    line(396+r*cos(q),252+r*sin(q),396+217*cos(q),252+217*sin(q),'#0033ad48',i%6?.7:1.2)
  }
  for(let i=0;i<3;i++){
    let q=[-.32, .8,2.57][i]-.13*t,r=[183,199,217][i];
    dot(396+cos(q)*r,252+sin(q)*r,[3.6,2.5,5][i],blue)
  }
  for(let i=0;i<425;i++) {
    let x=(random()*960+960-(distance*(.35+random()*.65))%960)%960-97;
    let y=55+random()*391, d=3+random()**4*(32+v*89),s=.3+random()*1.2;
    y+=5*sin(x*.012+i+t);
    if(i%6===0)line(x,y,x+d,y,'#0033ad32',s*.56);
    else dot(x,y,s,'#0033ad43')
  }
  ctx.beginPath();ctx.ellipse(382,452,176,6,0,0,tau);ctx.fillStyle='#0033ad18';ctx.fill();
  line(0,452,800,452,'#0033ad50',.7);
  for(let i=0;i<31;i++){
    let x=i*29-distance%29;line(x,452,x-3,458,'#0033ad45',.85)
  }
  // Ghosted joints follow earlier poses rather than rigid offsets.
  function bones(p){
    let l=p.limbs[1],f=p.limbs[0];
    return [[l.wrist,l.elbow,l.arm,p.neck,p.head],[p.neck,f.arm,f.elbow,f.wrist],[p.shoulder,p.hip],
     [l.pelvis,l.knee,l.ankle,at(l.ankle,34,PI/2-l.tilt)],[f.pelvis,f.knee,f.ankle,at(f.ankle,34,PI/2-f.tilt)]]
  }
  for(let i=4;i>0;i--){
    const P=pose(cycle-.046*i,X-i*(22+21*v));
    for(let chain of bones(P)){
      ctx.beginPath();for(let pt of chain)ctx.lineTo(...pt);
      stroke('rgba(0,51,173,'+((5-i)*.023)+')',5-i*.96)
    }
    ring(...P.head,20,'rgba(0,51,173,'+((5-i)*.026)+')',1.4);
  }
  let k=0;
  for(const path of bones(runner)){
    for(const [x,y] of path) {
      const len=75+random()*210;
      for(let j=0;j<4;j++){
        const shift=(j-2)*3,a=8+random()*21;
        ctx.beginPath();ctx.moveTo(x,y+shift);ctx.bezierCurveTo(x-len*.33,y+shift+a*sin(k),x-len*.64,y-shift*2+a*sin(k+.3),x-len,y+shift*1.7);
        stroke('#0033ad20',j===1?1:.6)
      }
      k++
    }
  }
  // The visible limb is a series of elliptical cross-sections. A seeded
  // distribution keeps every speck on its section as the limb rotates.
  function volume(a,b,profile,far,side){
    const dx=b[0]-a[0],dy=b[1]-a[1],h=hypot(dx,dy);
    ctx.save();ctx.translate(...a);ctx.rotate(Math.atan2(-dx,dy));
    const step=3.15;
    let left=[],right=[],pieces=[];
    const rows=Math.ceil(h/step);
    for(let j=0;j<=rows;j++){
      let f=j/rows,s=f*(profile.length-1),i=min(profile.length-2,Math.floor(s)),d=s-i;
      let r=profile[i]+(profile[i+1]-profile[i])*d;
      const o=side*sin(f*PI);
      const y=h*f;
      left.push([o-r,y]);right.push([o+r,y]);pieces.push([o,r,y]);
    }
    ctx.beginPath();
    for(let pt of left)ctx.lineTo(...pt);
    for(let pt of right.reverse())ctx.lineTo(...pt);
    ctx.closePath();
    const shade=ctx.createLinearGradient(-22,0,23,0);
    shade.addColorStop(0,far?'#366bd9':'#2467ed');shade.addColorStop(.45,far?'#3979df':blue);shade.addColorStop(1,far?'#1741a8':dark);
    ctx.fillStyle=shade;ctx.fill();
    ctx.strokeStyle=far?'#0033ad55':'#0033ad9c';ctx.lineWidth=.9;ctx.stroke();
    for(let [o,r,y] of pieces){
      for(let j=0;j<13;j++){
        let q=(j+random()*.5)/13*PI, w=r*(1+random()**4*.25);
        let x=o+w*cos(q),yy=y+.8*random()+sin(q)*2;
        let size=.55+random()*1.4;
        ctx.fillStyle=j>8?(far?'#e9f2ffa0':'#d9ebff86'):(j%3===0?'#76adff83':'#002fa67c');
        ctx.fillRect(x-size/2,yy-size/2,size,size)
      }
    }
    for(let j=0;j<22;j++) {
      let [o,r,y]=pieces[Math.floor(random()*pieces.length)];
      let q=j%2?1:-1;
      dot(o+q*r+q*random()**2*7,y,random()*1.7+.35,far?'#4675dc88':'#0033adc2');
    }
    ctx.restore()
  }
  function mark(p,r){
    dot(...p,r,white);dot(...p,r*.48,blue);ring(...p,r+3.7,'#e9f2ff95',.9)
  }
  function leg(l,far){
    const {pelvis,knee,ankle,tilt}=l;
    volume(pelvis,knee,[21,24,23,21,17,12,10],far,1.9);
    dot(...knee,11,far?'#3165cc':blue);
    volume(knee,ankle,[9,13,14,11,8,6,6],far,-2);
    ctx.save();ctx.translate(...ankle);ctx.rotate(tilt);ctx.beginPath();
    ctx.moveTo(-8,-7);ctx.bezierCurveTo(-8,1,-16,8,-11,14);
    ctx.quadraticCurveTo(14,19,36,13);ctx.quadraticCurveTo(48,4,30,3);
    ctx.quadraticCurveTo(17,0,7,-9);ctx.closePath();ctx.fillStyle=far?'#336dd8':blue;ctx.fill();
    ctx.beginPath();ctx.moveTo(-10,11);ctx.quadraticCurveTo(19,15,37,9);stroke('#e9f2ff',1.5);ctx.restore();
    mark(knee,4.4);mark(ankle,3.2)
  }
  function arm(l,far){
    const {arm:a,elbow,wrist,hand}=l;
    volume(a,elbow,[14,15,13,12,10,7],far,-1);
    dot(...elbow,7.8,far?'#4076e1':blue);
    volume(elbow,wrist,[7,10,9,7,5,5],far,1);
    const palm=at(wrist,20,hand-.08);
    volume(wrist,palm,[5,7.7,7,5,1.2],far,1);
    mark(elbow,3.5);mark(wrist,2.3)
  }
  leg(runner.limbs[0],true);arm(runner.limbs[0],true);
  const {hip,shoulder,head,lean,neck}=runner;
  volume(hip,shoulder,[22,25,22,20,21,25,28,26,19],false,-.2);
  dot(...hip,23,blue);
  volume(shoulder,neck,[20,15,11,10],false,-1);
  ctx.save();ctx.translate(...head);ctx.rotate(lean*.78);
  ctx.beginPath();ctx.moveTo(-14,20);ctx.lineTo(-14,13);
  ctx.bezierCurveTo(-32,-9,-18,-28,1,-27);
  ctx.quadraticCurveTo(20,-27,20,-8);
  ctx.lineTo(19,-5);ctx.lineTo(24,3);ctx.lineTo(20,5);
  ctx.quadraticCurveTo(20,20,15,20);ctx.lineTo(7,19);ctx.lineTo(3,31);ctx.lineTo(-14,24);
  ctx.closePath();ctx.fillStyle=blue;ctx.fill();
  ctx.save();ctx.clip();
  for(let i=0;i<265;i++){
    const x=random()*45-23,y=random()*57-27;
    dot(x,y,random()*.92+.3,x>0?'#002783':'#c6e4ff88')
  }
  ctx.restore();
  for(let i=0;i<44;i++){
    let q=PI*(.9+random()*.81);
    dot((22+random()**3*8)*cos(q),-4+(22+random()*4)*sin(q),.4+random()*1.4,'#0033ada8');
  }
  ctx.restore();
  leg(runner.limbs[1],false);arm(runner.limbs[1],false);
  dot(...shoulder,15,blue);mark(shoulder,4.5);mark(hip,5);
  // Travelling glints trace the destination of oxygen in working muscle.
  const route=[shoulder,hip,runner.limbs[1].knee,runner.limbs[1].ankle];
  ctx.beginPath();for(let pt of route)ctx.lineTo(...pt);stroke('#e9f2ffad',1.1);
  for(let i=0;i<3;i++){
    const g=(t*(.91+2.6*v)+i)%3,j=Math.floor(g),p=route[j],f=route[j+1],phase=g-j;
    let x=p[0]+(f[0]-p[0])*phase,y=p[1]+(f[1]-p[1])*phase;
    dot(x,y,6.8,'#fff5');dot(x,y,3.1,white)
  }
  // Diatomic motifs pass through the negative space.
  for(let i=0;i<7;i++) {
    const k=((87*i+distance*.62)%615)/615,x=858-781*k,y=85+((i*103+71)%330)+17*sin(k*tau+i),r=3+(i%3)*1.7;
    const theta=i+1.7*k,dx=.85*r*cos(theta),dy=.85*r*sin(theta);
    ctx.globalAlpha=(.2+.62*v)*Math.min(1,Math.abs(x-400)/150);
    for(let s of [-1,1]){
      dot(x+s*dx,y+s*dy,r,white);
      ring(x+s*dx,y+s*dy,r,blue,1.35)
    }
  }
  ctx.globalAlpha=1;
}

/* A hemoglobin motif. One silver sphere per site. Each arriving pair
   represents one molecule of oxygen. Positions are illustrative. */
function drawOxygen(ctx,t,u) {
  const {sin,cos,PI,max,min,sqrt}=Math, tau=2*PI;
  const blue='#0033ad',white='#fff',frost='#e9f2ff';
  let seed=3019;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const ease=x=>{x=min(max(x,0),1);return x*x*(3-2*x)};
  function dot(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=c;ctx.fill()}
  function ring(x,y,r,c,w){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
  function stroke(c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
  function halo(x,y,r,c){
    let g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c);g.addColorStop(1,'#99d8ff00');dot(x,y,r,g)
  }
  function silver(x,y,r) {
    ctx.save();ctx.translate(x,y);
    const g=ctx.createLinearGradient(-.5*r,-.91*r,.5*r,.91*r);
    for(let [d,c] of [[0,'#7589ba'],[.12,'#dae3f0'],[.28,white],[.43,'#8a9eca'],[.5,'#1d315c'],[.52,'#0e2055'],[.67,'#7794c5'],[.84,'#e6eeff'],[1,'#8797b6']])g.addColorStop(d,c);
    dot(0,0,r,g);
    const edge=ctx.createRadialGradient(-.1*r,-.03*r,r*.13,0,0,r);
    for(let [d,c] of [[0,'#00204600'],[.63,'#0013390c'],[.93,'#00226164'],[1,'#ffffff85']])edge.addColorStop(d,c);
    dot(0,0,r,edge);ring(0,0,r,'#f1f9ff',1);
    ctx.beginPath();ctx.arc(0,0,r*.89,3.65,4.45);stroke('#ffffffcb',1.7);
    ctx.restore()
  }
  function pearl(x,y,r){
    const g=ctx.createRadialGradient(x-r*.39,y-r*.52,r*.05,x,y,r);
    g.addColorStop(0,white);g.addColorStop(.61,'#f5fdff');g.addColorStop(1,'#add8ff');
    dot(x,y,r+1.8,'#0033ad');dot(x,y,r,g);ring(x,y,r,white,1.6)
  }
  ctx.fillStyle=blue;ctx.fillRect(0,0,800,530);
  const depth=ctx.createRadialGradient(400,258,0,400,255,427);
  depth.addColorStop(0,'#001647');depth.addColorStop(.68,'#002898');depth.addColorStop(1,'#0033ad00');
  ctx.fillStyle=depth;ctx.fillRect(0,0,800,530);
  ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<780;i++){
    let x=rand()*800+5*sin(i+t*.43),y=rand()*530+4*cos(i*.42+t*.54);
    const r=.32+rand()**2*1.47;
    dot(x,y,r,i%4===1?'#e9f2ff77':'#e9f2ff32')
  }
  const X=400,Y=265;
  for(let j=0;j<3;j++){
    ctx.beginPath();ctx.ellipse(X,Y,336+j*23,202+j*16,.13*sin(t*.18+2*j),0,tau);stroke('#e9f2ff2d',.72)
  }
  const sites=[];
  for(let i=0;i<4;i++){
    const a=i%2===1?1:-1,b=i<2?-1:1,phase=t*.49+i*PI*.5;
    const x=X+a*(100+4*sin(phase)),y=Y+b*(89+5*cos(phase));
    const seat=[x+16*a,y+11*b],z=ease(4*u-[0,2,3,1][i]);
    const angle=Math.atan2(b*.54,a*.84);
    const arrival=angle+(1-z)*(.045*cos(t*.6+i)+.11*sin(z*PI)*a*b);
    const d=44+(148+7*sin(t*.9+i*3.7))*(1-z);
    const ox=seat[0]+d*cos(arrival),oy=seat[1]+d*sin(arrival);
    sites.push({x,y,seat,z,angle,arrival,ox,oy,phase,i})
  }
  // Folded contour ribbons pass around four separate binding pockets.
  for(let {x,y,phase,i} of sites){
    let g=ctx.createRadialGradient(x,y,12,x,y,122);
    g.addColorStop(0,'#699aff');g.addColorStop(.67,'#164cce');g.addColorStop(.89,'#0033ad92');g.addColorStop(1,'#0033ad00');
    dot(x,y,122,g);
    for(let k=0;k<165;k++){
      const q=tau*rand(),r=80+rand()*40+12*cos(q*4+phase);
      dot(x+r*cos(q),y+r*sin(q),.65+rand()**2*1.4,'#94d7ff86')
    }
  }
  for(let {x,y,seat,z,phase,i} of sites){
    const twist=phase*.66+i*.72;
    const n=112, path=[];
    for(let j=0;j<n;j++) {
      const q=tau*j/n,ca=cos(q),sa=sin(q),mod=sin(4*q+twist)+.44*cos(7*q-phase*.4);
      const amp=77+mod*17;
      const ang=q+.31*cos(4*q+twist)+.03*sin(7*q-phase*.4);
      const r=amp*(1+.09*cos(q+phase));
      const depth=sin(3*q-twist);
      path.push([x+r*cos(ang),y+r*.94*sin(ang),ca*(16+3*depth)-sa*9*mod,sa*(16+3*depth)+ca*9*mod]);
    }
    ctx.beginPath();
    for(let [px,py] of path)ctx.lineTo(px,py);
    ctx.closePath();stroke('#0025708f',28);stroke('#165cda',22);
    for(let l=-7;l<=7;l++){
      ctx.beginPath();const f=l/7;
      for(let [px,py,dx,dy] of path)ctx.lineTo(px+f*dx,py+f*dy);
      ctx.closePath();
      stroke(l===7?'#bde1ffb3':l%3===0?'#d7f1ffa6':'#8ecaff78',l===7?1.15:.85);
    }
    for(let j=0;j<n;j++){
      const [px,py,dx,dy]=path[j];
      dot(px+dx,py+dy,j%6?.88:1.94,j%6?'#ccefff9f':frost)
    }
    const [sx,sy]=seat;
    const g=ctx.createRadialGradient(sx,sy,15,sx,sy,66);
    g.addColorStop(0,'#001b63');g.addColorStop(.65,'#00216cce');g.addColorStop(1,'#0033ad00');dot(sx,sy,66,g);
    ctx.save();ctx.translate(sx,sy);
    ctx.rotate(.11*sin(t*.38+i)-.26);
    for(let n=0;n<4;n++){
      ctx.rotate(PI/2);
      ctx.beginPath();ctx.moveTo(-29,-33);ctx.lineTo(-16,-33);ctx.lineTo(-11,-44);ctx.lineTo(11,-44);
      ctx.lineTo(16,-33);ctx.lineTo(33,-33);ctx.lineTo(33,-27);stroke('#dceeffa3',1.5);
      dot(0,-33,3,'#dceeff');dot(33,-33,2.2,white)
    }
    ctx.restore();
    halo(sx,sy,58+z*22,'rgba(157,234,255,'+(.17+.5*z)+')');
    ring(sx,sy,29.5,'#ffffffa0',1.2);silver(sx,sy,23.7);
  }
  for(let {seat,z,ox,oy,angle,arrival,i} of sites){
    const [sx,sy]=seat;
    const r=16.6;
    const q=arrival+PI/2+(.65*(1-z))*cos(i+t*1.7);
    let dx=r*.82*cos(q),dy=r*.82*sin(q);
    if(z<.99){
      const startX=sx+cos(arrival)*34,startY=sy+sin(arrival)*34;
      for(let k=0;k<17;k++){
        const b=(k+t*1.9)%17/17;
        if((ox-startX)**2+(oy-startY)**2>650&&b<.85){
          dot(startX+(ox-startX)*b,startY+(oy-startY)*b,.9+1.6*b,'#e9f2ff9c')
        }
      }
    }
    if(z>.5){
      ctx.beginPath();ctx.moveTo(sx+23*cos(angle),sy+23*sin(angle));ctx.lineTo(ox,oy);
      stroke('rgba(225,250,255,'+(z-.5)*1.9+')',4.2)
    }
    halo(ox,oy,47+10*z,'rgba(150,220,255,'+(.36+.3*z)+')');
    pearl(ox+dx,oy+dy,r);pearl(ox-dx,oy-dy,r);
  }
}
