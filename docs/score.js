'use strict';
// Original two-bar study. All pitches refer to the treble staff, not an archival score.
const score=(()=>{
 const notes=[['そ',392,292],['し',493.88,262],['れ',587.33,232],['み',659.25,217],['ど',523.25,247],['ら',440,277],['し',493.88,262],['そ',392,292]];
 const torn=i=>i===2||i===5;
 const xAt=i=>182+76*i+(i>3?18:0);
 const index=u=>Math.round(u*7);
 const tau=Math.PI*2;
 let base,paper,audio,voice,intact=false;
 function surface(){
  const a=typeof OffscreenCanvas==='function'?new OffscreenCanvas(1200,795):document.createElement('canvas');
  a.width=1200;a.height=795;const c=a.getContext('2d');c.scale(1.5,1.5);return c
 }
 function blend(g,...colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function rule(c,x,y,X,Y,col,w=1){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 function draw(){
  let seed=778;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  let c=surface();const ink='#172a51';
  c.fillStyle=blend(c.createRadialGradient(328,203,8,418,300,477),'#fcfdff','#e9f2ff','#9ab2ce');c.fillRect(0,0,800,530);
  for(let i=0;i<120;i++){
   let x=rnd()*800,y=rnd()*530,r=3+rnd()**3*64;
   c.fillStyle=blend(c.createRadialGradient(x,y,0,x,y,r),'#7c543a16','#7c543a00');c.fillRect(x-r,y-r,r*2,r*2)
  }
  for(let i=0;i<44000;i++){
   const x=rnd()*800,y=rnd()*530;
   rule(c,x,y,x+(rnd()-.45)*12,y+(rnd()-.5)*4,rnd()>.46?'#16376c1c':'#ffffff43',.16+rnd()*.65)
  }
  for(let y=0;y<530;y+=4.7)rule(c,0,y,800,y+.3,'#ffffff32',.9);
  for(let x=38;x<800;x+=114)rule(c,x,0,x+.8,530,'#fffefe3c',2);
  rule(c,434,0,435,530,'#17386c27',4);rule(c,431,0,432,530,'#ffffff6c',2);
  function quill(path,w){
   const p=new Path2D(path);
   c.save();c.lineCap='round';c.lineJoin='round';
   for(let [color,k] of [['#93350426',w+7],['#963f0840',w+3],[ink,w]]){
    c.strokeStyle=color;c.lineWidth=k;c.stroke(p)
   }
   c.restore()
  }
  // Hand-drawn flourishes and a treble clef
  quill('M35 112C110 38 190 76 130 89S134 10 222 75Q258 96 322 76 M62 108Q207 31 250 86 M608 74Q688 96 750 45C732 85 641 94 693 63Q731 42 761 73',1.5);
  quill('M78 411Q278 399 313 450C330 492 131 440 333 418S622 464 707 436C805 393 598 381 650 447Q701 491 738 440 M389 430Q524 397 625 441',2);
  for(let j=0;j<5;j++){
   const y=202+30*j;
   quill('M22 '+y+'q152 -1 363 0t397 0',1.6+rnd()*.55)
  }
  for(const x of [24,443,758,767])quill('M'+x+' 201l-2 122',x===767?6:2.2);
  quill('M79 305C48 280 117 237 134 282C153 337 48 350 46 287C43 238 126 206 103 145C51 196 135 321 108 362Q96 380 73 354',5);
  quill('M52 304C24 245 125 211 105 151M78 302C63 269 138 254 132 302',4);
  c.fillStyle=ink;c.beginPath();c.arc(77,352,10,0,tau);c.fill();
  for(let i=0;i<8;i++){
   const x=xAt(i),y=notes[i][2],d=y<=262?-1:1;
   quill('M'+(x+18*d)+' '+y+'l'+(d*2)+' '+(-91*d),3.25);
   c.save();c.translate(x,y);c.rotate(-.36);
   for(let j=4;j>=0;j--){
    c.beginPath();c.ellipse(0,0,21+2*j,12+2*j,0,0,tau);c.fillStyle=j?'#98370926':ink;c.fill()
   }
   c.restore()
  }
  for(let i=0;i<3000;i++){
   const x=rnd()*800,y=rnd()*530;c.fillStyle=rnd()>.7?'#fff7d958':'#7239174f';c.fillRect(x,y,rnd()*1.9,rnd()*1.8)
  }
  base=c.canvas;
  c=surface();c.drawImage(base,0,0,800,530);
  for(let i of [2,5]){
   const x=xAt(i),y=notes[i][2],p=new Path2D();
   for(let n=0;n<100;n++){
    const a=n/100*tau,r=.8+.24*rnd();
    p.lineTo(x+r*(19*Math.cos(a)+4*Math.sin(a)),y+r*(10*Math.sin(a)-7*Math.cos(a)))
   }
   p.closePath();
   for(let j=0;j<24;j++){
    const u=rnd()*36-18,v=rnd()*16-8;
    rule(c,x+u,y+v,x+u*1.7,y+v*1.65,'#7e340875',rnd()*2)
   }
   c.strokeStyle='#86340aaa';c.lineWidth=5;c.stroke(p);c.globalCompositeOperation='destination-out';c.fill(p);c.globalCompositeOperation='source-over'
  }
  paper=c.canvas;
 }
 function paint(c,t,u){
  if(!base)draw();
  const k=index(u),x=182+u*550;
  c.fillStyle='#001b58';c.fillRect(0,0,800,530);
  c.fillStyle=blend(c.createRadialGradient(x,262,0,x,262,135),'#fff','#e9f2ff','#b2d5ff','#001b58');c.fillRect(x-135,126,270,272);
  c.drawImage(intact?base:paper,0,0,800,530);
  c.fillStyle=blend(c.createRadialGradient(x,263,68,x,263,373),'#0033ad10','#0033ad78','#002373c9');c.fillRect(0,0,800,530);
  c.save();c.globalCompositeOperation='screen';c.fillStyle=blend(c.createRadialGradient(x,263,5,x,263,125),'#ffffff25','#d7e9ff1e','#e9f2ff00');c.fillRect(x-125,138,250,250);c.restore();
  for(let r of [119,125]){
   c.beginPath();c.arc(x,263,r+1.7*Math.sin(t*1.6),0,tau);c.strokeStyle='#e9f2ff88';c.lineWidth=1.3;c.stroke()
  }
  for(let i=0;i<8;i++){
   c.beginPath();c.arc(xAt(i),481,k===i?8:4,0,tau);
   c.fillStyle=k===i?'white':'#ffffff79';c.fill()
  }
  if(torn(k)&&!intact){
   const xx=xAt(k),yy=notes[k][2],r=35+4*Math.sin(t*2);
   c.beginPath();c.arc(xx,yy,r,0,tau);c.strokeStyle='#fff';c.lineWidth=1.8;c.stroke();
  }
  for(let i=0;i<45;i++){
   const dx=Math.sin(t*.28+i*18)*116,y=156+(i*97+t*5)%214;
   c.fillStyle='#e9f2ff88';c.fillRect(x+dx,y,1.4,1.4)
  }
 }
 function silence(){if(voice){try{voice.stop()}catch{}voice=null}}
 function strike(i){
  silence();
  if(!audio||(!intact&&torn(i))||document.hidden)return;
  const t=audio.currentTime,o=audio.createOscillator(),a=audio.createGain();
  o.frequency.value=notes[i][1];a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(.09,t+.009);a.gain.exponentialRampToValueAtTime(.0001,t+1.12);
  o.connect(a).connect(audio.destination);o.start(t);o.stop(t+1.15);voice=o
 }
 const controls=young=>'<div class="scorestrip"><button id="leaf" aria-pressed="'+intact+'">'+(young?'もとの がくふ':'元の譜面へ')+'</button><output id="pitch" aria-live="off"></output><button id="reed" aria-pressed="false">'+(young?'おと':'音')+' OFF</button></div>';
 function bind(track,young,refresh){
  const leaf=document.getElementById('leaf'),reed=document.getElementById('reed'),out=document.getElementById('pitch');
  let prev=-1,on=false;
  function step(pos,listen){
   const i=index(pos/100),gap=!intact&&torn(i),s=(i+1)+(young?'ばん　':'音目　')+(gap?(young?'あな':'欠損'):young?notes[i][0]:['ソ','シ','レ','ミ','ド','ラ','シ','ソ'][i]);
   track.setAttribute('aria-valuetext',s);
   if(prev===i)return;
   out.textContent=s;
   if(on&&listen)strike(i);
   prev=i
  }
  if(intact)leaf.textContent=young?'あなの ほう':'傷んだ譜面へ';
  leaf.onclick=()=>{
   intact=!intact;leaf.setAttribute('aria-pressed',String(intact));prev=-1;
   leaf.textContent=intact?(young?'あなの ほう':'傷んだ譜面へ'):(young?'もとの がくふ':'元の譜面へ');
   step(+track.value,true);refresh()
  };
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)reed.hidden=true;
  reed.onclick=async()=>{
   if(on){silence();on=false}
   else try{
    window.stopNarration?.();
    if(document.getElementById('sound').getAttribute('aria-pressed')==='true')document.getElementById('sound').click();
    audio||=new AC();await audio.resume();if(!reed.isConnected)return;
    on=true;strike(index(+track.value/100))
   }catch{reed.textContent=young?'おと なし':'再生不可';return}
   reed.setAttribute('aria-pressed',String(on));reed.textContent=(young?'おと':'音')+(on?' ON':' OFF')
  };
  step.restart=()=>{prev=-1};
  return step
 }
 return {paint,controls,bind,silence,notes,torn,index,original:()=>intact}
})();

const inkStudy={
 id:'ink',label:['がくふ','楽譜'],name:'PAPER MUSIC',paint:score.paint,start:0,
 title:['おんぷの ところに あなが あいた。','音符の形に、紙が抜けた。'],
 guide:['ひかりを よこに うごかそう','光で抜けた音を探す'],
 ends:[['1','8'],['1','8']],
 legend:['この えの ために つくった きょくだよ。あなが あいた ところで、おとが やむよ。','この作品のために書いた8音です。紙が抜けたところでは音が途切れます。'],
 copy:[
 ['むかしの がくふに、ぽつんと あな。よく みると、おんぷの かたちを しているね。てつの はいった いんくで かいた ところが、ながい あいだに もろく なったんだ。','ひかりを うごかして、あなを ふたつ さがしてね。「もとの がくふ」を おすと、そこに なんの おとが あったか わかるよ。'],
 ['作曲家のバッハが手で書いた楽譜には、インクのあとにそって、紙がぬけ落ちたところがあります。紙を弱くしたのは、音符を書くのに使ったインクでした。','当時の「没食子（もっしょくし）インク」の材料は、鉄の化合物と、木にできるこぶから取った成分。絵の光を動かしてみよう。音符の形に光がもれるのは、何番目と何番目？'],
 ['1994年、ベルリン州立図書館はバッハの自筆譜の傷みを一枚ずつ記録し始めました。「マタイ受難曲」の一部も、紙がひどくもろくなっていました。','使われていたのは、鉄の塩と植物のタンニンを含む没食子インク。紙の繊維をつくるセルロースの長い鎖が、酸や鉄イオンの関わる反応で切れていきます。書いた線の形に紙が抜け落ちるのは、そのためです。'],
 ['バッハの自筆譜の一枚を、表と裏に分ける。間に薄い補強紙を挟み、再び貼り合わせる。ベルリン州立図書館が報告した、インクで傷んだ楽譜の修復法です。','没食子インクによる劣化には、酸による加水分解と、鉄イオンが関わる酸化が重なります。ルションらの試験紙では、ごくわずかな酸素があってもセルロースの鎖が短くなりました。個々の自筆譜がどれほどの速さで傷むかは、この実験からはわかりません。']
 ],
 refs:[['バッハ自筆譜の修復','https://blog.staatsbibliothek-berlin.de/de/originale-notenblaetter-von-johann-sebastian-bach-restauriert-praesentiert-2'],['インクの材料','https://www.ndl.go.jp/file/event/events/preservationforum36/forum36_text1.pdf#page=25'],['米国議会図書館・腐食','https://www.loc.gov/loc/lcib/0806/conservation.html'],['紙の実験・Rouchon ほか','https://pubmed.ncbi.nlm.nih.gov/21370929/']]
};
quickQuestions.ink=[
 ['おんぷの あなに ひかりが あたると、どう みえた？','しろく ひかった','まっくろに なった','かみが ぬけた ところを、うしろからの ひかりが とおったんだ。'],
 ['なぜ音符と同じ形に紙がぬけたのかな？','インクのところで紙が弱くなった','音の大きさで紙がやぶれた','鉄をふくむインクで書いたところが、長い年月のうちにもろくなったからです。'],
 ['鉄を含むインクで紙が傷むとき、短くなるものは？','紙のセルロースの鎖','曲の演奏時間','音符のところで音を休ませたのは、この作品の演出です。紙の繊維の中では、セルロースの鎖が切れています。'],
 ['自筆譜の保存を考えるうえで、試験紙の実験からわかったのは？','わずかな酸素でも鎖が短くなった','全ての楽譜が同じ速さで劣化した','試験紙でセルロースの変化を追った結果です。インクの配合や保存状態の違う楽譜の寿命まではわかりません。']
];

