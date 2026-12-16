'use strict';
/* Two glazes, two cauldrons. Ink, enamel and grain are drawn once at 2x. */
const ironsong=(()=>{
 const {sin,cos,PI,sqrt}=Math,T=PI*2;
 let images,beat=-1,which=0;
 function make(w,h,paint){
  const a=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w*2,h*2):document.createElement('canvas');
  a.width=2*w;a.height=2*h;
  const c=a.getContext('2d');c.scale(2,2);paint(c);return a
 }
 function dot(c,x,y,r,ink){c.fillStyle=ink;c.beginPath();c.arc(x,y,r,0,T);c.fill()}
 function line(c,x,y,r,ink,w){c.strokeStyle=ink;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,T);c.stroke()}
 function mix(g,...colors){colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
 function build(){
  let seed=727,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const textile=make(800,530,c=>{
   c.fillStyle=mix(c.createLinearGradient(0,0,700,540),'#ffffff','#e9f2ff','#b8cef3','#d8e7ff');
   c.fillRect(0,0,800,530);
   for(let i=0;i<90000;i++){c.fillStyle=i%2?'#ffffff60':'#0033ad13';c.fillRect(r()*800,r()*530,.3+r()*2,.5)}
   for(let j=0;j<25;j++)for(let i=-1;i<13;i++){
    const x=i*72+36*(j%2),y=j*25;
    for(let k=1;k<=8;k++){
     c.beginPath();c.arc(x,y,4*k,Math.PI*1.18,Math.PI*1.82);c.lineWidth=.7;
     c.strokeStyle='rgba(0,51,173,'+(.04+.09*r())+')';c.stroke()
    }
   }
   for(let i=0;i<8;i++){
    c.beginPath();c.moveTo(-40,40+i*44);c.lineTo(485,570+i*45);c.lineWidth=28;c.strokeStyle='#ffffff21';c.stroke()
   }
  });
  function vessel(type){return make(400,400,c=>{
   c.translate(200,200);
   c.shadowColor='#000925aa';c.shadowBlur=32;c.shadowOffsetX=15;c.shadowOffsetY=23;dot(c,0,0,157,'#001342');c.shadowColor='transparent';
   let gloss=mix(c.createLinearGradient(-100,-155,120,155),'#fffeeb','#c0dafa','#fdfdfe','#aac4e8','#6887ad','#fbffff');
   if(type>=2){
    const metal=type===2?mix(c.createLinearGradient(-167,45,156,-50),'#364f68','#e1eef9','#8695a1','#fcfeff','#6e899f','#c8dce4','#647a96'):mix(c.createLinearGradient(-118,-135,116,160),'#78634e','#2e2a27','#735e44','#25211e');
    for(const sign of [-1,1]){c.save();c.scale(sign,1);c.strokeStyle=metal;c.lineWidth=12;c.beginPath();c.roundRect(144,-35,42,70,16);c.stroke();c.restore()}
    dot(c,0,0,161,metal);line(c,0,0,158,'#fff9d58a',1.5);line(c,0,0,146,'#121a2a',4);
    dot(c,0,0,144,mix(c.createRadialGradient(33,42,13,0,0,150),'#3e4141','#37363a','#0e1320'));
    for(let i=0;i<5900;i++){const a=r()*T,d=148+12*r();dot(c,cos(a)*d,sin(a)*d,.2+.9*r(),i%2?'#11162138':'#fcfcc226')}
   }else{
    dot(c,0,0,164,gloss);line(c,0,0,160,'#003281',2.6);
    dot(c,0,0,157,mix(c.createRadialGradient(55,75,10,0,0,173),'#fffff6','#f6f8ff','#c6dbf1','#a2b7cd','#fcffff'));
    for(let j=0;j<64;j++){
     c.rotate(T/64);c.beginPath();
     if(type===0){c.moveTo(0,-156);c.quadraticCurveTo(11,-144,0,-128);c.quadraticCurveTo(-10,-146,0,-156)}
     else{c.moveTo(-6,-153);c.quadraticCurveTo(3,-141,-3,-124);c.lineTo(7,-154)}
     c.fillStyle=j%2?'#023797b8':'#001d76d1';c.fill();
     dot(c,0,-142,1.8,'#ffffee');dot(c,0,-122,1.55,'#003394')
    }
    for(const radius of [113,117,126,157])line(c,0,0,radius,'#003489bd',1.25);
    for(let j=0;j<1400;j++){let x=r()*320-160,y=r()*320-160;if(x*x+y*y<25000)dot(c,x,y,r()*.8,'#0b358e21')}
   }
  })}
  const weeds=[0,1].map(j=>make(300,300,c=>{
   c.translate(150,150);c.lineJoin=c.lineCap='round';
   dot(c,0,0,91,'#17192af0');
   for(let k=0;k<560;k++){
    const a=r()*T,d=93*sqrt(r()),l=10+32*r();
    c.save();c.translate(cos(a)*d,sin(a)*d);c.rotate(a+1.1+r()*1.6);
    const b=5+r()*17;
    c.beginPath();c.moveTo(-l*.58,3);c.bezierCurveTo(-l*.31,-b,l*.15,b,l*.56,-2);
    c.lineWidth=5+6*r();c.strokeStyle='#050914bc';c.stroke();
    c.lineWidth*=.73;c.strokeStyle=['#161924','#33261f','#141e22','#302d32','#0d1117'][k%5];c.stroke();
    c.translate(0,-1.7);c.lineWidth=1+r();c.strokeStyle=mix(c.createLinearGradient(-l*.5,0,l*.5,0),'#ffffff00',k%3?'#d5caaa8a':'#bacfffba','#edfaff00');c.stroke();
    if(k%3===0){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(3,9,14,11);c.strokeStyle='#161723';c.lineWidth=3.3;c.stroke()}
    c.restore()
   }
  }));
  return {textile,weeds,ware:[0,1,2,3].map(vessel)}
 }
 function paint(c,t,u){
  images||=build();
  const f=u*u*(3-2*u);
  c.drawImage(images.textile,0,0,800,530);
  for(let j=0;j<2;j++){
   c.save();c.translate(j?588:212,251);c.save();
   c.rotate((j?-1:1)*(.11+.34*f));c.drawImage(images.ware[j],-200,-200,400,400);
   c.globalAlpha=f;c.drawImage(images.ware[2+j],-200,-200,400,400);c.restore();
   c.save();c.rotate((j?1:-1)*(f*1.7+sin(.55*t)*.022));c.scale(1+.13*f,1+.13*f);
   c.drawImage(images.weeds[j],-150,-150,300,300);c.restore();
   c.save();c.globalAlpha=f;
   for(let q=0;q<24;q++){
    const a=q*2.4+t*.09,d=115+q%5*4,R=1.1+(sin(q*13+t*2)+1)*1.83;
    line(c,cos(a)*d,sin(a)*d,R,'#d8f7ff7a',1)
   }
   for(let h=0;h<15;h++){
    const v=(h/15+t*.114)%1,x=sin(h*46)*80+20*sin(v*6+t*.8+h),y=35-v*245;
    const rad=20+v*58;
    const g=mix(c.createRadialGradient(x,y,0,x,y,rad),'#fffef93c','#fcffff16','#f0ffff00');
    c.globalAlpha=f*Math.sin(v*PI);dot(c,x,y,rad,g)
   }c.restore();
   const count=j?9:1,elapsed=t-beat;
   for(let k=0;k<count;k++){
    const p=elapsed-k*.34,lit=j===which&&beat>=0&&p>=0&&p<.94;
    if(lit){c.globalAlpha=1-p/.94;line(c,0,0,26+152*p,'#fff2ac',3-p*2);c.globalAlpha=1}
    const marker=(k-(count-1)/2)*23;
    dot(c,marker,212,lit?9:6,lit?'#b77d25':'#0033ad');
    dot(c,marker,212,lit?7:4.4,lit?'#ffdf89':'#ffffff')
   }
   c.restore()
  }
 }
 return {paint,hit:(side,t)=>{which=side;beat=t},clear:()=>beat=-1}
})();
const kettleStudy={
 id:'hijiki',label:['ひじき','ひじき'],name:'TIDAL ECHOES',paint:ironsong.paint,start:0,
 title:['ひじきを にたのは どの かま？','ひじきの小鉢から、釜をたどる。'],
 guide:['じかんを まきもどそう','時間を巻き戻して、釜を見比べよう'],ends:[['こばち','かま'],['小鉢','製造時の釜']],
 copy:[
 ['おなじ おもさの ひじきが、ふたさら。しろい まるを かぞえてみて。どうして こんなに かずが ちがうのかな。','じかんを まきもどすと、ひじきを にた おおきな かまが みえてきた。どんな かまで にたかで、ひじきの てつの りょうが かわる ことが あるよ。'],
 ['春の西伊豆には、海でとったひじきを大きな鉄の釜でにて、日に当ててほすところがあります。','ゆでたひじき100gにふくまれる鉄を、食品成分表でくらべると、ステンレスの釜で作ったものは0.3mg、鉄の釜なら2.7mg。ちがいは、家の台所にとどく前からありました。'],
 ['成分表を開くと、「ほしひじき」が釜の材質ごとに分かれています。ひじきを干す前に、加工場でどんな釜を使ったかがわかるようになっています。','「ゆで」の可食部100gなら、ステンレス釜の製品は鉄0.3mg、鉄釜は2.7mg。小鉢に30gずつ盛るなら、どちらも0.3倍して、0.09mgと0.81mgです。'],
 ['ゆでたひじきを小鉢に30g。成分表から鉄の量を計算すると、ステンレス釜の製品で約0.1mg、鉄釜で約0.8mg。では、鉄釜で長く煮るほど鉄が増えるのでしょうか。','西伊豆の製品を調べた研究では、煮た時間だけを見ても鉄の量と相関はなく、蒸らしまで含めると、時間が長いほど鉄が多い傾向がありました。干しひじきの製造工程を調べた結果で、家庭の鍋を替えたときの差まではわかりません。']],
 refs:[['文科省・ステンレス釜','https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=9_09051_7'],['鉄釜','https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=9_09054_7'],['製造と調理の違い','https://www.mext.go.jp/content/20260327-mxt_kagsei-mext-000029402_0001.pdf#page=206'],['鈴木ほか 2021','https://www.jstage.jst.go.jp/article/nskkk/68/4/68_166/_article/-char/ja/'],['静岡県','https://fujinokuni.shokunomiyako-shizuoka.pref.shizuoka.jp/buy-food/2016']]
};
quickQuestions.hijiki=[
 ['しろい まるが 9こ あったのは、どっち？','みぎ','ひだり','みぎは てつの かま。ひだりの しろい まるは、ひとつ だったね。'],
 ['成分表にある「鉄釜」。どのときに使った釜のこと？','干しひじきを作るとき','家で食べるとき','ひじきを海からとって、ほすまでの間に使った釜です。'],
 ['成分表で二つの釜の違いを調べるなら、何をそろえる？','調理の状態と重さ','お皿の大きさだけ','どちらも「ゆで」で100gずつなら、鉄は0.3mgと2.7mgです。'],
 ['西伊豆の調査で、長いほど鉄が多い傾向があったのは？','煮て蒸らす合計時間','煮た時間だけ','煮た時間だけでは相関が見られず、蒸らしの時間を加えると正の相関が見られました。']
];

/* The pulse is a scale for the published 100 g values, not a physiological signal. */
const chimes=(()=>{
 let audio,voices=[],timers=[],active=null;
 function cancel(){
  timers.forEach(clearTimeout);timers=[];
  for(const voice of voices)try{voice.stop()}catch{}
  voices=[];ironsong.clear();
  if(active)active.setAttribute('aria-pressed','false');
  active=null
 }
 function tap(button,j,t,paused){
  const old=active;cancel();if(old===button)return;
  const name=button.querySelector('span').textContent;
  const message=document.getElementById('echoInfo'),count=j?9:1;
  active=button;button.setAttribute('aria-pressed','true');
  message.textContent=name+'　'+count+button.dataset.unit;
  if(!paused)ironsong.hit(j,t);
  try{
   const AC=window.AudioContext||window.webkitAudioContext;
   if(!AC)throw Error();
   audio||=new AC();
   audio.resume().catch(()=>{message.textContent+=button.dataset.no});
   for(let i=0;i<count;i++){
    const start=audio.currentTime+.015+i*.34;
    for(const [multiple,volume] of [[1,.105],[2.72,.024],[4.51,.009]]){
     const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=multiple*659.25;
     g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(volume,start+.006);g.gain.exponentialRampToValueAtTime(.0001,start+.32);
     o.connect(g).connect(audio.destination);o.start(start);o.stop(start+.34);voices.push(o)
    }
   }
  }catch{message.textContent+=button.dataset.no}
  timers.push(setTimeout(()=>{button.setAttribute('aria-pressed','false');active=null},count*340+120))
 }
 return {tap,cancel}
})();
