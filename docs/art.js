/* A living particle study. Coordinates are generated on a running spherical grid.
   The meridians drift independently of the surface, like threads through water. */
(()=>{
'use strict';
const $=s=>document.querySelector(s), back=$('#back'),front=$('#front'),box=$('#exhibit'),root=document.documentElement, trigger=$('#pulse');
let field=$('#dust'),ctx=back.getContext('2d'),over=front.getContext('2d'),gl,drawDust;
const tau=Math.PI*2, {cos,sin,sqrt,abs,exp,PI,max,min}=Math;
let time=0,x=0,y=0,ux=0,uy=0,turn=0,swirl=0,click=-10,seen=true,active=true,frame,last=-99,rendered=-80,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed=8201;
const rnd=()=> (seed=16807*seed%2147483647)/2147483647, clamp=(n,l=0,h=1)=>min(h,max(l,n));
function cloud(rows){
 const p=[],core=rows*2.55;
 for(let i=0;i<rows;i++){
  const a=(i+.5)/rows*PI, m=Math.ceil(core*sin(a)),d=sin(7*a+cos(4*a)*.6);
  for(let j=0;j<m;j++){
   let loose=rnd(), slow=loose<.075, scatter=slow?rnd()**3*.39:(loose<.29?.055:.012)*rnd()**3;
   let b=(j+rnd()*.77)/m*tau;
   p.push(a+(rnd()-.5)*(.003+scatter*.3),b,1+scatter+(rnd()-.5)*.012,slow?(rnd()*.7+.3)*1.85:.48+rnd()*.76);
  }
 }
 return new Float32Array(p)
}
const vertex=`
 precision highp float;
 attribute vec4 a;
 uniform vec4 state;
 uniform vec2 size;
 varying vec4 tint;
 void main(){
  float t=state.x, v=a.x, h=a.y, p=sin(v), q=cos(v);
  float n=sin(h*3.+t*0.33+q*4.)*p;
  float b=v+(.133*sin(h*2.+t*.34+q*3.)+.090*cos(h*3.+t*.21+q*1.5)+.035*sin(h*5.-t*.42+q*5.))*p;
  float f=h+.5*q+.34*n-t*.11;
  float s=sin(b), c=cos(b);
  float ripple=sin(v*17.+n*2.+t*.72)*.038+cos(v*37.+n*4.+t*.82)*.009;
  float amp=(.066*sin(4.*f+2.*b+t*.31)+.046*cos(3.*f-6.*b-t*.3))*p;
  float r=a.z*(1.+amp+ripple*p+.026*sin(3.*v+t)+.021*cos(t*.66));
  r+=state.w*(.42+.37*cos(9.*h+v*14.)*p)*(.5+a.w*.8);
  vec3 pos=vec3(s*cos(f),c,s*sin(f))*r;
  float rx=.48+state.z+.3*sin(.23*t);
  pos.yz=mat2(cos(rx),sin(rx),-sin(rx),cos(rx))*pos.yz;
  float ry=.26+state.y+.2*cos(.33*t);
  pos.xz=mat2(cos(ry),sin(ry),-sin(ry),cos(ry))*pos.xz;
  float rz=.45+.16*cos(t*.12);
  pos.xy=mat2(cos(rz),sin(rz),-sin(rz),cos(rz))*pos.xy;
  float z=pos.z;
  float dyn=1.+z*.058;
  gl_Position=vec4(pos.xy*size.x*dyn,0.,1.);
  float mul=clamp(.8+z*.35,.55,1.18);
  gl_PointSize=max(1.,a.w*size.y*mul);
  float shine=clamp(.42-pos.x*.32+pos.y*.21+n*.16+.1*sin(b*17.+n*2.)-.19*z,0.,1.);
  vec3 col=mix(vec3(.0,.105,.51),vec3(.0,.29,.89),shine);
  float edge=smoothstep(1.015,1.46,a.z);
  tint=vec4(col,(.62+.23*z)*(1.-edge*.32));
 }
`;
const frag=`precision mediump float;
 varying vec4 tint;
 void main(){float d=distance(gl_PointCoord,vec2(.5));gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.31,.51,d)));}`;
function gpu(){
 gl=field.getContext('webgl',{alpha:true,depth:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power'});
 if(!gl)throw Error('2d');
 const program=gl.createProgram();
 for(let [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,frag]]){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('link');
 gl.useProgram(program);
 let rows=box.clientWidth<580?230:325, data=cloud(rows);
 const vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,4,gl.FLOAT,false,0,0);
 const u=gl.getUniformLocation(program,'state'),size=gl.getUniformLocation(program,'size');
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 return (t,burst,w)=>{
  gl.viewport(0,0,w,w);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform4f(u,t,x+turn,y,burst);gl.uniform2f(size,.605,3.4*w/(rows*2.95));gl.drawArrays(gl.POINTS,0,data.length/4)
 }
}
function cpu(){
 if(gl){const n=field.cloneNode(false);field.replaceWith(n);field=n;gl=null}
 const g=field.getContext('2d'),data=cloud(208);
 return(t,burst,w)=>{
  const rx=.48+y+.3*sin(.23*t),ry=.26+x+turn+.2*cos(.33*t),rz=.45+.16*cos(t*.12);
  const sx=sin(rx),cx=cos(rx),sy=sin(ry),cy=cos(ry),sz=sin(rz),cz=cos(rz);
  g.clearRect(0,0,w,w);g.fillStyle='#0033ad';g.globalAlpha=.65;
  for(let i=0;i<data.length;i+=4){
   let v=data[i],h=data[i+1],p=sin(v),q=cos(v),n=sin(3*h+t*.33+q*4)*p,b=v+(.133*sin(2*h+t*.34+q*3)+.09*cos(h*3+t*.21+q*1.5)+.035*sin(h*5-t*.42+q*5))*p,f=h+.5*q+.34*n-t*.11;
   let r=data[i+2]*(1+(.049*sin(4*f+2*b+t*.31)+.046*cos(3*f-6*b-t*.3)+.026*sin(v*17+n*2+t*.72)+.009*cos(v*37+n*4+t*.82))*p+.023*sin(3*v+t)+.02*cos(t*.66))+burst*(.42+.37*cos(9*h+v*14)*p)*(.5+data[i+3]*.8);
   let X=sin(b)*cos(f)*r,Y=cos(b)*r,Z=sin(b)*sin(f)*r;
   let yy=Y*cx-Z*sx,zz=Y*sx+Z*cx,xx=X*cy-zz*sy,z=X*sy+zz*cy,k=w*.3025*(1+z*.058),size=w*.004*data[i+3]*(.85+z*.33);
   g.fillRect(.5*w+k*(xx*cz-yy*sz),.5*w-k*(xx*sz+yy*cz),size,size)
  }
 }
}
try{drawDust=gpu()}catch(err){drawDust=cpu()}
field.addEventListener('webglcontextlost',()=>{drawDust=cpu();resize()});
/* A small environment map for the floating metallic beads. */
function metal(blue=false){
 const m=document.createElement('canvas');m.width=m.height=320;const c=m.getContext('2d'),a=c.createImageData(320,320);
 const tones=[[0,.25],[.12,.68],[.23,.99],[.33,.91],[.46,.47],[.50,.1],[.515,.04],[.56,.12],[.68,.5],[.81,.94],[1,.44]];
 for(let i=0;i<320;i++)for(let j=0;j<320;j++){
  let u=(j-159.5)/160,v=(i-159.5)/160,rr=u*u+v*v;if(rr>1)continue;
  let z=sqrt(1-rr),H=clamp(.51+v*.61+u*.13-.1*u*u+.06*sin(4*u+2*v)-.06*z);
  let k=1;while(tones[k][0]<H)k++;
  let [l,L]=tones[k-1],[r,R]=tones[k];
  let f=L+(R-L)*(H-l)/(r-l);
  f+=.23*exp(-7*((u+.47)**2+(v+.47)**2))-.2*exp(-9*((u-.7)**2+(v-.15)**2));
  f=f*(.76+.24*z)+.17*(1-z)+.33*exp(-31*((u+.33)**2+(v+.47)**2))-.22*exp(-((z-.27)**2)*130)+.12*exp(-((z-.14)**2)*210);
  let b=(i*320+j)*4;
  if(blue){a.data[b]=0;a.data[b+1]=54*f;a.data[b+2]=138*f+51}else{a.data[b]=255*f-10;a.data[b+1]=254*f+3;a.data[b+2]=255*f+24}
  a.data[b+3]=clamp((1-rr)*90)*255;
 }
 c.putImageData(a,0,0);return m
}
const silver=metal(),blue=metal(true);
function rings(t,burst,w){
 for(let g of [ctx,over]){g.setTransform(w/1000,0,0,w/1000,w/2,w/2);g.clearRect(-500,-500,1000,1000);g.lineWidth=max(.82,900/w);g.imageSmoothingQuality='high'}
 const angle=-.49+.058*cos(.42*t)+x*.11,ra=432+burst*40,rb=133+21*sin(.3*t)+y*39;
 let haze=ctx.createRadialGradient(0,0,95,0,0,267);
 haze.addColorStop(0,'rgba(0,34,147,1)');haze.addColorStop(.4,'rgba(0,44,163,.93)');haze.addColorStop(1,'rgba(0,51,173,0)');
 ctx.fillStyle=haze;ctx.fillRect(-270,-270,540,540);
 let wire=over.createRadialGradient(0,0,265,0,0,350);
 wire.addColorStop(0,'rgba(255,255,255,.86)');wire.addColorStop(1,'rgba(0,51,173,.57)');
 for(let g of [ctx,over]){
  let f=g===ctx?PI:0;g.strokeStyle=g===ctx?'rgba(0,51,173,.56)':wire;
  g.beginPath();g.ellipse(0,0,ra,rb,angle,f,f+PI);g.stroke()
 }
 function bead(X,Y,r,sky=false,which=over){
  which.drawImage(sky?blue:silver,X-r,Y-r,2*r,2*r)
 }
 function orbit(a,r,sky){
  let X=ra*cos(a),Y=rb*sin(a);
  bead(X*cos(angle)-Y*sin(angle),X*sin(angle)+Y*cos(angle),r,sky,sin(a)<0?ctx:over)
 }
 orbit(.85+t*.053+turn*.26,43,false);orbit(2.84+t*.053+turn*.26,17,true);
 bead(-260+10*sin(t*.42)+x*24,-215+12*cos(t*.53)+y*31,27);
 bead(146+6*cos(t*.31)-x*24,304+7*sin(t*.5)-y*26,20);
 bead(276+7*sin(t*.35)+x*20,-267+10*cos(t*.45),10,true);
 bead(-337+11*sin(t*.36)+x*10,5+cos(t*.83)*7,8,true);
 bead(310+7*cos(t*.32),167+sin(t*.38)*10,6,true)
}
function paint(){
 let age=time-click,burst=age<2.15?max(0,sin(age*2.25))*exp(-age*1.15)*.85:0;
 drawDust(time,burst,field.width);rings(time,burst,front.width)
}
function resize(){
 let w=min(gl?1820:1150,Math.ceil(box.offsetWidth*min(2.25,max(1.42,devicePixelRatio))));
 for(let c of [back,front,field])c.width=c.height=w;
 paint()
}
function tick(now){
 if(!seen||stopped||!active){frame=null;return}
 let dt=clamp((now-last)/1000,0,.07);
 if(now-rendered>(gl?1000/48:1000/24)-1){
  last=now;time+=dt;rendered=now;
  x+=(ux-x)*min(1,dt*4);y+=(uy-y)*min(1,dt*4);turn+=(swirl-turn)*min(1,dt*4);paint()
 }
 frame=requestAnimationFrame(tick)
}
function start(){if(!frame)frame=requestAnimationFrame(tick)}
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{seen=e.isIntersecting;start()}).observe(box);
document.addEventListener('visibilitychange',()=>{active=!document.hidden;start()});
let dragPos;
trigger.addEventListener('pointermove',e=>{
 const rect=box.getBoundingClientRect();
 ux=((e.clientX-rect.left)/rect.width-.5)*.86;uy=((e.clientY-rect.top)/rect.height-.5)*.66;
 if(dragPos!=null){swirl+=(e.clientX-dragPos)/rect.width*5;dragPos=e.clientX;if(stopped){turn=swirl;paint()}}
});
trigger.addEventListener('pointerleave',()=>{ux=uy=0});
trigger.addEventListener('pointerdown',e=>{dragPos=e.clientX;trigger.setPointerCapture(e.pointerId)});
trigger.addEventListener('lostpointercapture',()=>dragPos=null);
trigger.onclick=()=>{if(stopped){turn=swirl+=.5;paint()}else click=time;bell(659.26)};
function motion(){
 root.classList.toggle('paused',stopped);
 $('#motion').setAttribute('aria-pressed',String(stopped));
 $('#motion').setAttribute('aria-label',stopped?'うごかす':'うごきを とめる');
 document.querySelectorAll('.scene svg').forEach(svg=>{if(stopped)svg.pauseAnimations();else svg.unpauseAnimations()});start();
}
$('#motion').onclick=()=>{stopped=!stopped;motion()};
window.pauseArt=motion;
let audio,gain,timer,chord=0,on=false;
function bell(freq,amp=.043){
 if(!audio||!on||document.hidden)return;
 const t=audio.currentTime;
 for(let o of [1,2.002]){
  let osc=audio.createOscillator(),env=audio.createGain();osc.type='sine';osc.frequency.value=freq*o;
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(amp/(o*o),t+.075);env.gain.exponentialRampToValueAtTime(.0001,t+3.9);
  osc.connect(env).connect(gain);osc.start();osc.stop(t+4)
 }
}
window.ironNote=bell;
function play(){
 if(!on)return;
 let notes=[293.66,440,587.33,659.25,493.88,440,329.63,369.99,293.66,587.33,739.99,880,659.25,440,369.99,329.63];
 bell(notes[chord%16]);if(!(chord%4))bell([146.83,164.81,123.47,110][chord%16/4],.06);
 chord++;timer=setTimeout(play,chord%4===0?1650:785)
}
if(!window.AudioContext&&!window.webkitAudioContext)$('#sound').style.display='none';
$('#sound').onclick=()=>{
 if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();gain=audio.createGain();gain.connect(audio.destination)}
 audio.resume().catch(()=>{});on=!on;clearTimeout(timer);gain.gain.setTargetAtTime(on?1:0,audio.currentTime,.07);
 $('#sound').setAttribute('aria-pressed',String(on));$('#sound').setAttribute('aria-label',on?'おとを けす':'おとを つける');
 $('#soundState').textContent=on?'SOUND ON':'SOUND OFF';play()
};
window.addEventListener('resize',resize);resize();motion();
})();