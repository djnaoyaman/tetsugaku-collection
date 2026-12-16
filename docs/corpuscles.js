/* Two microscopes. All geometry, pigments and surface illumination are local. */
// The observation follows one simulated cell (n=-1) at three places in the same passage.
const capillaryObservation=Object.freeze({
 index:-1, spacing:371, speed:94, origin:1.5,
 positions:Object.freeze([-240,0,240]),
 time(i){return this.origin+(this.positions[i]-this.index*this.spacing)/this.speed},
 center(n,t){return n*this.spacing+(t-this.origin)*this.speed}
});
const ironCorpuscles=(()=>{
  const {PI,sin,cos,sqrt,abs,floor,pow,min,max,exp}=Math, tau=PI*2;
  const sat=n=>min(1,max(0,n)), rand=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
  function plate(w,h){
    const a=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');
    a.width=w;a.height=h;return a.getContext('2d')
  }
  function tint(g,stops){for(const [p,color] of stops)g.addColorStop(p,color);return g}
  function disk(c,x,y,r,ink){c.fillStyle=ink;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
  function glow(c,x,y,r,ink){
    const g=tint(c.createRadialGradient(x,y,0,x,y,r),[[0,ink],[1,ink.slice(0,7)+'00']]);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  function thread(c,w,col){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  const blood=[];
  // Evans–Fung biconcave profile. For each projected scanline, resolve both
  // membrane sheets by depth before lighting the analytic surface normal.
  function redCell(tilt){
    const D=440,R=204,c=plate(D,D),pix=c.createImageData(D,D),buf=pix.data, zbuf=new Float32Array(D*D).fill(-2),
      cc=cos(tilt),ss=sin(tilt),r=rand(265),N=1480,dy=new Float32Array(N),dz=new Float32Array(N);
    for(let i=0;i<N;i++){dy[i]=cos(i*tau/N);dz[i]=sin(i*tau/N)}
    for(let i=D/2-R;i<D/2+R;i++){
      const x=(i+.5-D/2)/R,A=sqrt(1-x*x);
      for(let j=0;j<N;j++){
        const y=A*dy[j],v=A*dz[j],a=x*x+y*y,P=.10+1.002*a-.59*a*a,z=v*P,Z=y*ss+z*cc;
        const py=floor(D/2+R*(y*cc-z*ss)),idx=i+D*py;
        if(Z<zbuf[idx])continue;zbuf[idx]=Z;
        const l=P-2*(1-a)*(1.002-1.18*a),len=1/sqrt(a*l*l+v*v),nx=x*l*len,ny=(y*l*cc-v*ss)*len,nz=(y*l*ss+v*cc)*len;
        const facing=abs(nz),rim=pow(1-facing,2.1),
          diffuse=sat(.27-.32*nx-.55*ny+.39*nz),shine=sat(-.31*nx-.52*ny+.795*nz),
          sheen=pow(shine,28)*.48+pow(shine,148)*.39+pow(sat(nx*.69+ny*.61+nz*.38),62)*.57,
          rough=(r()+r()+r()-1.5)*.074+.019*sin(x*105+cos(78*y))*sin(y*126),
          edge=sat((a-.90)*10),ao=.26+.74*sat(a*2.3), luma=ao*(.24+diffuse*.86)+rough+.32*edge,
          back=sat(.5+.72*y+.35*x)*sat((a-.55)*3);
        const p=idx*4;
        buf[p]=79+178*luma+80*rim+44*back+sheen*104;
        buf[p+1]=2+32*luma*luma+58*rim+36*back+sheen*151+rough*65;
        buf[p+2]=16+17*luma*luma+31*rim+10*back+sheen*129+rough*65;
        buf[p+3]=247-28*rim-14*back
      }
    }
    // Cache the actual rim height in every column of the projected cell.
    const src=new Uint32Array(buf.buffer),edge=new Float32Array(D);
    const img=c.createImageData(D,D),out=new Uint32Array(img.data.buffer);
    for(let x=0;x<D;x++)for(let i=0;i<D/2;i++)if(src[i*D+x]||src[(D-1-i)*D+x]){
      edge[x]=(D/2-i)/(D/2);break
    }
    return {c,D,edge,src,img,out}
  }
  function squeeze(body,x,y,width,R,slope,H,center){
    const {c,D,edge,src,img,out}=body,L=D/2;
    // The illuminated membrane contracts locally, following the wall profile.
    out.fill(0);
    const h=H(x);
    for(let i=0;i<D;i++){
      if(!edge[i])continue;
      const dx=(i/L-1)*width,ax=x+dx,limit=H(ax),cy=center(ax);
      const hw=max(24,min(limit,limit*.42+h*.58+8)-8);
      const shift=(y+dx*slope-cy)*min(1,hw/142);
      const allowed=min(R-abs(cy+shift)-2,max(19,hw-abs(shift)));
      const span=min(1,.20+.80*(limit*.7+h*.3)/158);
      const compress=span*pow(1+pow(R*edge[i]*span/allowed,6),-1/6);
      const midpoint=L+(cy+shift)*L/R;
      const half=L*edge[i]*compress;
      let lo=max(0,floor(midpoint-half)),hi=min(D,Math.ceil(midpoint+half));
      let sy=L+(lo+.5-midpoint)/compress;
      for(let iy=lo;iy<hi;iy++,sy+=1/compress){
        if(sy>=0&&sy<D)out[i+iy*D]=src[i+(sy|0)*D]
      }
    }
    c.putImageData(img,0,0);return c.canvas
  }
  function capillary(c,t,u,marked=null){
    const r=rand(5014);u=sat(u);
    c.fillStyle='#001848';c.fillRect(0,0,800,530);
    c.save();c.translate(400,265);c.rotate(-.114);
    const H=x=>197-150*u*exp(-x*x/43600)+4*cos(x*.014+t*.75)+4*sin(x*.021-.2*t);
    const center=x=>9*sin(x*.014+t*.45);
    const fluid=tint(c.createLinearGradient(-400,-90,400,130),[[0,'#215ec0'],[.32,'#06246b'],[.57,'#0e367b'],[.85,'#2755aa'],[1,'#09285d']]);
    c.fillStyle=fluid;c.fillRect(-455,-330,910,660);
    glow(c,-256,-144,318,'#87b8ff8b');glow(c,275,176,300,'#6194f470');
    for(let i=0;i<20;i++){
      const x=((r()*1100+t*(12+22*r()))%1100)-550,y=(r()-.5)*362;
      glow(c,x,y,29+r()*96,i%3?'#87aaff45':'#000e3444')
    }
    for(let j=0;j<15;j++){
      const s=2*r()-1;
      c.beginPath();
      for(let i=-450;i<=450;i+=9)c.lineTo(i,center(i)+s*(H(i)-13)+3*sin(i*.03-t));
      thread(c,.5+r()*.7,'#e9f2ff21')
    }
    for(let i=0;i<405;i++){
      const s=2*r()-1,h=102-48*abs(s),x=((r()*894+t*h)%894)-447,
        y=s*H(x)+center(x)+3*sin(i+t*1.7);
      c.fillStyle=i%3?'#e9f2ff48':'#94bbff72';c.fillRect(x,y,1.2+r()*3.1,.7+r()*1.3)
    }
    for(const side of [-1,1]){
      const yAt=(x,off)=>center(x)+side*(H(x)+off);
      const g=tint(c.createLinearGradient(0,0,0,side*326),[[0,'#658be0'],[.32,'#3654b1'],[.76,'#1f327a'],[1,'#001846']]);
      c.save();
      c.beginPath();
      c.moveTo(-453,side*350);
      for(let x=-453;x<=453;x+=6)c.lineTo(x,yAt(x,0));
      c.lineTo(453,side*350);c.closePath();
      thread(c,40,'#6f9df825');thread(c,16,'#8eb7ff41');thread(c,5,'#c5ddff75');
      c.fillStyle=g;c.fill();c.clip();
      for(let i=0;i<94;i++){
        const off=i*3.5,shift=r()*5;
        c.beginPath();
        for(let x=-456;x<=456;x+=8)c.lineTo(x,yAt(x,off+5*sin(.026*x+i*.22)+10*cos(x*.018+shift*.32+i*.12)));
        thread(c,1.6*r()+.31,i%4?'#bcd8ff30':'#06174b60')
      }
      for(let i=0;i<19;i++){
        const x=-451+i*56+20*r(),off=7+21*r(),h=yAt(x,off);
        c.save();c.translate(x,h);c.rotate(Math.atan((yAt(x+15,off)-yAt(x-15,off))/30));c.scale(1,.25);
        glow(c,0,0,88,i%3?'#5387dba4':'#0c245f9c');c.restore()
      }
      c.restore();
      c.beginPath();
      for(let x=-452;x<=452;x+=4)c.lineTo(x,yAt(x,0));
      thread(c,8,'#a0c5ff92');thread(c,2.2,'#e9f2ffd1')
    }
    // Change orientation in the wider portions. Lateral extension compensates
    // for compression at the throat without rigid disk intersections.
    const interval=capillaryObservation.spacing, offset=capillaryObservation.center(0,t);
    for(let n=floor(-offset/interval)-1;n<=floor(-offset/interval)+2;n++){
      const x=capillaryObservation.center(n,t);
      if(abs(x)>654)continue;
      const j=((n%3)+3)%3,theta=[.51,1.02,-.96][j];
      if(!blood[j])blood[j]=redCell(theta);
      const y=center(x)+10*(1-u*.62)*cos(.01*x+t*.44+j),tight=exp(-x*x/73000)*u,
        angle=(.28*sin(t*.75+j*1.45)+.20*cos(.012*x+t*.6))*(1-.75*tight),
        k=1+.087*sin(j+.35*t),R=137*k,
        width=R*(1+.19*tight);
      c.save();c.translate(x,y);c.scale(width,min(R,H(x)));
      glow(c,.03,.20,1.22,'#100016ed');c.restore();
      const deform=squeeze(blood[j],x,y,width,R,angle,H,center);
      c.drawImage(deform,x-width,-R,2*width,2*R)
      if(n===marked){
        // Two registration marks point to the tracked cell, never cover its membrane.
        const gap=min(R,H(x))+17,cy=center(x);
        for(const side of [-1,1]){
          const yy=cy+side*gap;
          c.beginPath();c.moveTo(x-22,yy+side*8);c.lineTo(x-22,yy);c.lineTo(x+22,yy);c.lineTo(x+22,yy+side*8);
          thread(c,5,'#00163eab');thread(c,2.25,'#e9f2ff');
        }
      }
    }
    for(let j=0;j<23;j++){
      const x=(r()*950+t*(46+r()*24))%950-475,y=(r()-.5)*550;
      glow(c,x,y,4+r()*24,j%4?'#91aeef59':'#e9f2ff5c')
    }
    c.restore()
  }
  // A cubic orbit of (2,1,0) gives 24 shell positions. The tangent axes
  // follow each site in 3-D so the view foreshortens at the perimeter.
  const sites=[];
  for(let axis=0;axis<3;axis++)for(const alt of [1,2])for(const p of [-1,1])for(const q of [-1,1]){
    const v=[0,0,0],tangent=[0,0,0];v[axis]=2*p/sqrt(5);v[(axis+alt)%3]=q/sqrt(5);
    tangent[(axis+3-alt)%3]=1;sites.push({v,tangent})
  }
  const ore=[],grainCount=316;
  {
    const r=rand(3560);
    for(let i=0;i<grainCount;i++){
      const a=i*2.39996,z=2*r()-1,b=sqrt(1-z*z),rad=119*Math.cbrt((i+.5)/grainCount);
      ore.push({v:[b*cos(a)*rad,b*sin(a)*rad,z*rad],type:i%7,s:11+r()*11,o:r()*6.28})
    }
  }
  function protein(){
    const c=plate(276,380);c.translate(138,190);c.scale(2,2);c.lineCap='round';c.lineJoin='round';
    for(let k=0;k<4;k++){
      const x=(k-1.5)*21,h=[56,66,64,52][k],phase=k*1.55,
        axis=y=>x+7.8*sin(y*.026+1.6)+.09*y;
      c.beginPath();
      for(let j=-h;j<=h;j+=2)c.lineTo(axis(j),j);
      thread(c,30,'#137bda55');thread(c,23,'#8ee3fb5f');thread(c,20,'#0052bf54');
      // Each ribbon has a dim rear arc and a specular leading edge.
      for(let z=0;z<2;z++){
        for(let h0=-h-20;h0<=h+15;h0+=17){
          let first=true;
          c.beginPath();
          for(let j=0;j<=12;j++){
            const theta=PI*(z+j/12),yy=h0+(z+j/12)*8.5+phase;
            if(yy< -h||yy>h)continue;
            const xx=axis(yy)+10.8*cos(theta),y=yy+sin(theta)*2.1;
            if(first)c.moveTo(xx,y);else c.lineTo(xx,y);
            first=false
          }
          thread(c,5.7,z?'#4cbbf08c':'#2caafb73');thread(c,1.7,z?'#cefaffd6':'#d5feff54')
        }
      }
      for(const side of [-1,1]){
        c.beginPath();
        for(let y=-h;y<=h;y+=2)c.lineTo(axis(y)+side*11,y);
        thread(c,.8,side===1?'#82dcff9c':'#edffffc9')
      }
      const side=k%2?1:-1;
      const edge=axis(side*h);
      if(k<3){
        c.beginPath();c.moveTo(edge,side*h);c.bezierCurveTo(edge,side*89,edge+25,side*87,edge+21,side*[66,64,52][k]);
        thread(c,7,'#338ddaae');thread(c,3.9,'#90e2ffbd');thread(c,1.1,'white')
      }
    }
    return c.canvas
  }
  function prism(k){
    const c=plate(72,72);c.translate(36,36);
    const v=[],n=5+(k%3),r=rand(480+k);
    const p=k%5<2?['#ffc360','#ba7009','#ffdf9d','#ffab17','#d6862c','#ffefcd','#ffdc66']:['#74edff','#168aff','#b2faff','#0050c0','#28b6fe','#d9ffff','#1492ec'];
    for(let j=0;j<n;j++){
      const a=tau*j/n,l=22+12*r();v.push([cos(a)*l,sin(a)*l])
    }
    for(let j=0;j<n;j++){
      c.beginPath();c.moveTo(-8,-6);c.lineTo(...v[j]);c.lineTo(...v[(j+1)%n]);c.closePath();c.fillStyle=p[(j+k)%7];c.fill();
      thread(c,.94,'#fbffff8c')
    }
    c.beginPath();c.moveTo(-8,-6);c.lineTo(...v[3]);thread(c,1.5,'#ffffffda');
    return c.canvas
  }
  let shard,helix,night;
  function ice(){
    const c=plate(1200,795),r=rand(572);c.scale(1.5,1.5);
    c.fillStyle='#010a2f';c.fillRect(0,0,800,530);
    glow(c,406,235,415,'#0033adff');glow(c,385,199,342,'#0957beec');
    for(let j=0;j<470;j++){
      const x=r()*800,y=r()*530;
      if(j%20===0)glow(c,x,y,5+24*r(),'#6a9bfd24');
      disk(c,x,y,.3+r()*.83,'#a6e2ff6a')
    }
    return c.canvas
  }
  function ferritin(c,t,u,reveal=false){
    u=sat(u);
    if(!helix){helix=protein();shard=Array.from({length:7},(_,k)=>prism(k));night=ice()}
    const r=rand(948),a=.39+t*.146,b=.44+.22*sin(.17*t),j=-.44+.08*sin(t*.22),
      cy=cos(a),sy=sin(a),cx=cos(b),sx=sin(b),cz=cos(j),sz=sin(j);
    function spin(v) {
      const x=v[0]*cy-v[2]*sy,z=v[0]*sy+v[2]*cy,y=v[1]*cx-z*sx;
      return [x*cz-y*sz,x*sz+y*cz,v[1]*sx+z*cx]
    }
    c.drawImage(night,0,0,800,530);
    c.save();c.translate(400,265+4*sin(.5*t));
    const units=sites.map(site=>{const v=spin(site.v),d=spin(site.tangent);return {v,d}}).sort((a,b)=>a.v[2]-b.v[2]);
    function coat(unit) {
      const [x,y,z]=unit.v,[tx,ty,tz]=unit.d;
      const fx=y*tz-z*ty,fy=z*tx-x*tz;
      const dilation=(1-abs(z))*.25/(x*x+y*y+.001);
      const k=1+.05*z;
      c.save();
      c.translate(193*x*k,193*y*k);
      c.globalAlpha=z<0?.36+.41*(1+z):.81-.27*z;
      // Optical cutaway: the near-side ribbons become translucent, not removed.
      // Keep the silhouette and the back of the shell at the same positions.
      if(reveal&&z>=0)c.globalAlpha*=1-.94*Math.min(1,z*2.8);
      // Keep a little volume on the silhouette.
      const af=dilation*(x*fx+y*fy),at=dilation*(x*tx+y*ty);
      c.transform((fx+af*x)*k,(fy+af*y)*k,(tx+at*x)*k,(ty+at*y)*k,0,0);
      c.drawImage(helix,-69,-95,138,190);c.restore()
    }
    const orb=tint(c.createRadialGradient(-29,-45,57,0,0,223),[[0,'#0715407a'],[.47,'#0058bc70'],[.77,'#2b8bea61'],[.90,'#58c7ff84'],[.97,'#2a73d466'],[1,'#3772cc00']]);
    disk(c,0,0,223,orb);
    for(const e of units)if(e.v[2]<0)coat(e);
    const weight=Math.cbrt(u);
    if(u>0){
      glow(c,0,0,201*weight,'#ffad378c');
      const atoms=ore.slice(0,Math.round(u*ore.length)).map(o=>({p:spin(o.v),o})).sort((a,b)=>a.p[2]-b.p[2]);
      for(const {p:[x,y,z],o} of atoms){
        const d=(o.s+.026*z);
        c.save();c.translate(x,y);c.rotate(o.o+.1*t);c.globalAlpha=sat(.80+z*.0038);
        c.drawImage(shard[o.type],-d,-d,2*d,2*d);c.restore()
      }
      glow(c,-39*weight,-45*weight,118*weight,'#fffccb61');
      for(let k=0;k<9;k++){
        const d=weight*r()*118,ph=tau*r()+.10*t,x=d*cos(ph),y=d*sin(ph);
        c.globalAlpha=sin(t*1.7+k)**2;glow(c,x,y,13,'#ffecb7d4');disk(c,x,y,2,'white')
      }
      c.globalAlpha=1
    }
    for(const e of units)if(e.v[2]>=0)coat(e);
    const edge=tint(c.createRadialGradient(2,4,145,0,0,223),[[0,'#1c8bee00'],[.47,'#46a4ff26'],[.71,'#56ccff5c'],[.84,'#2f90ff89'],[.91,'#e5ffff9f'],[.97,'#349dfe7f'],[1,'#3ea3ff00']]);
    c.save();if(reveal)c.globalAlpha=.45;disk(c,0,0,223,edge);c.restore();
    c.beginPath();c.arc(0,0,216,0,tau);thread(c,1.6,'#bcffffbd');
    for(let h=0;h<3;h++){
      c.beginPath();c.arc(0,0,209-h*3,3.25+h*.23+.1*sin(t*.5),4.75-h*.16+.1*sin(t*.5));
      thread(c,[3.5,1.2,.8][h],'#ecffffc0')
    }
    c.globalCompositeOperation='lighter';glow(c,-137,-151,67,'#aefaff86');glow(c,184,99,56,'#58bdf972');
    for(let i=0;i<24;i++){
      const a=tau*r()+.014*t,d=230+220*r();
      glow(c,d*cos(a),d*sin(a),5+13*r(),i%3?'#74cfff53':'#ffbc3951')
    }
    c.restore()
  }
  return {capillary,ferritin,shellCount:sites.length}
})();
function drawCapillary(ctx,t,u,marked){ironCorpuscles.capillary(ctx,t,u,marked)}
function drawFerritin(ctx,t,u,reveal){ironCorpuscles.ferritin(ctx,t,u,reveal)}
