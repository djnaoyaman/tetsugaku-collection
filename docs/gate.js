'use strict';
// Two separate membranes are aligned for comparison. The shared waterline is pictorial.
const ironGate=(()=>{
 const tau=Math.PI*2,centers=[201,599];
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 const phase=x=>x<34?0:x<67?1:2;
 let plate;
 function ellipse(c,x,y,a,b,col,rot=0,stroke=0){
  c.beginPath();c.ellipse(x,y,a,b,rot,0,tau);
  if(stroke){c.strokeStyle=col;c.lineWidth=stroke;c.stroke()}
  else{c.fillStyle=col;c.fill()}
 }
 function color(g,...stops){stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
 function ruby(c,x,y,r,angle){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(1,.64);
  ellipse(c,0,0,r,r,color(c.createRadialGradient(0,1,0,0,2,r),'#bc284b','#ff796d','#ffb79e','#e84149','#6b103d'));
  ellipse(c,0,0,r*.83,r*.84,'#ffede8a8',0,1.6);c.restore()
 }
 function etch(){
  const a=typeof OffscreenCanvas==='function'?new OffscreenCanvas(1200,795):document.createElement('canvas');
  a.width=1200;a.height=795;let c=a.getContext('2d');c.scale(1.5,1.5);
  let seed=736;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  c.fillStyle=color(c.createLinearGradient(0,0,0,530),'#001a58','#0033ad','#092765','#183c80');c.fillRect(0,0,800,530);
  for(const x of centers){
   c.save();c.translate(x,0);
   c.fillStyle=color(c.createRadialGradient(0,248,0,0,212,215),'#21b3ec','#005bc1','#002864');
   c.beginPath();c.roundRect(-189,-120,378,420,[0,0,109,109]);c.fill();c.clip();
   for(let j=0;j<92;j++){
    const w=191-j*1.77;
    c.beginPath();c.moveTo(-w,-4);c.bezierCurveTo(-w,280-j,w,280-j,w,-4);
    c.strokeStyle=j%6?'#72d9ff33':'#b2ffff66';c.lineWidth=j%6?.75:1.5;c.stroke()
   }
   if(x===201){
    for(let i=-13;i<=13;i++){
     let h=16+random()*51;
     c.beginPath();c.roundRect(i*14-6,-24,12,h+24,6);
     c.fillStyle=color(c.createLinearGradient(0,0,0,h),'#011744','#2bc4dc','#c3ffff');c.fill()
    }
   }else{
    for(let [xx,y,r,q] of [[-106,22,48,.3],[0,65,69,-.26],[107,9,47,.56]]){
     for(let i=1;i<6;i++)ellipse(c,xx,y,r+i*4,r*.64+i*4,'#abeaff80',q,.95);
     ruby(c,xx,y,r,q)
    }
   }
   for(let i=0;i<800;i++)ellipse(c,random()*378-189,random()*306,random()*1.6,.8,'#bcffff70');
   c.restore();
   // Offset arcs like a banknote engraving.
   for(let i=0;i<12;i++){
    c.beginPath();c.roundRect(x-189+i,-134,378-i*2,438-i*2,[0,0,109,109]);
    c.lineWidth=i%4?.6:1.4;c.strokeStyle=i%4?'#70ddff80':'#adfcff';c.stroke()
   }
   for(let i=-25;i<=25;i++){
    const v=i*7,y=293-Math.pow(Math.max(0,Math.abs(v)-75),2)*.006;
    ellipse(c,x+v,y,2,4,'#b0f8ff')
   }
  }
  for(let i=0;i<78;i++){
   c.beginPath();
   for(let j=-2;j<805;j+=5)c.lineTo(j,349+i*2.52+Math.sin(j*.011+i*.08)*15+Math.sin(j*.024-i*.12)*7);
   c.lineWidth=i%9?.72:1.6;c.strokeStyle=i%9?'#91baff42':'#e9f2ffa6';c.stroke()
  }
  for(let i=0;i<13000;i++)ellipse(c,random()*800,random()*530,random(),.67,random()<.5?'#afffff30':'#000d3020');
  plate=a
 }
 function bead(c,x,y,r){
  ellipse(c,x,y,r*2.4,r*2.4,color(c.createRadialGradient(x,y,0,x,y,r*2.4),'#ffe19b','#ffba4433','#ffb03100'));
  ellipse(c,x,y,r,r,color(c.createRadialGradient(x-r*.33,y-r*.39,1,x,y,r),'white','#ffea81','#f89d2a','#ffdf91'))
 }
 function paint(c,t,u){
  if(!plate)etch();
  c.drawImage(plate,0,0,800,530);
  for(let i=0;i<5;i++)ruby(c,((t*32+i*206)%1030)-100,465+24*Math.sin(i*4+t*.51),42+i*3,.42*Math.sin(t*.48+i));
  const plug=ease((u-.07)/.27),pull=ease((u-.54)/.36);
  for(const [j,x] of centers.entries()){
   const y=294-pull*122;
   c.save();c.translate(x,y);
   if(pull>0){
    c.globalAlpha=pull;
    ellipse(c,0,10,106,86,'#001d54b0');
    for(let k=0;k<6;k++)ellipse(c,0,10,98+k*3,83+k*2,'#a6faff95',0,1.1);
    c.globalAlpha=1
   }
   for(const d of [-1,1]){
    c.save();c.scale(d,1);
    for(let k=0;k<10;k++){
     c.save();c.translate(25+k*4.1,0);c.rotate(.42-k*.095+.04*Math.sin(t*1.2+k));
     ellipse(c,0,0,16,56-k*1.2,color(c.createLinearGradient(-16,0,16,0),'#132464','#42cffa','#eaffff','#237ad6','#051f63'));
     ellipse(c,0,0,16,56-k*1.2,'#c2fbff',0,.9);c.restore()
    }
    c.restore()
   }
   if(plug>0){
    c.save();c.translate(0,134-plug*103);c.rotate((1-plug)*2+t*.08);c.globalAlpha=plug;
    ellipse(c,0,0,29,29,'#b31c56');
    for(let i=0;i<9;i++){
     c.rotate(tau/9);ellipse(c,0,14,10,22,'#ff3465',.52);ellipse(c,0,14,10,22,'#ffdab7',.52,2.25)
    }
    c.restore()
   }
   c.restore();
   // Unreleased iron stays on the cellular side when the exporter leaves the membrane.
   for(let i=0;i<7;i++){
    const p=(t*.245+(i/7)+.06*j)%1;
    const openY=92+p*343,openX=Math.pow(1-p,3)*102*Math.sin(i*12.7+p*3)+(p>.75?380*(p-.75):0);
    const a=i*2.4+.25*Math.sin(t*.8+i);
    const parkedX=(i<4?(i-1.5)*36:(i-5)*36)+5*Math.sin(a+t),parkedY=(i<4?175:214)+6*Math.cos(t+a);
    const block=ease((u-.04)/.28),scatter=ease((u-.48)/.21);
    const bx=parkedX*(1-scatter)+scatter*(i%2?1:-1)*(118+18*Math.sin(a));
    const by=parkedY*(1-scatter)+scatter*(104+i*22);
    if(block<1&&openY>300){
     c.save();c.globalAlpha=1-block;bead(c,x+openX+block*100,openY+block*70,10.6);c.restore();
     if(block>0){c.save();c.globalAlpha=block;bead(c,x+bx,by,10.6);c.restore()}
    }else bead(c,x+openX*(1-block)+bx*block,openY*(1-block)+by*block,10.6)
   }
  }
 }
 return {phase,paint}
})();
const gateStudy={
 id:'gate',label:['でぐち','細胞の出口'],name:'TWIN GATES',paint:ironGate.paint,start:0,
 title:['てつの でぐちは どこ？','鉄の来た道は違うのに、出口は同じ？'],
 guide:['えを おして すすもう','絵を押して次の場面へ'],
 ends:[['でる','しまう'],['放出','取り込み']],
 legend:['きんいろの つぶが てつ。したを ながれているのは ちだよ。','左は小腸の細胞、右は古い赤血球から鉄を回収する細胞です。金色の粒は鉄、下の流れは血液。粒の数や距離、時間は実際とは異なります。'],
 copy:[
  ['ひだりの てつは、ごはんから。みぎの てつは、ちの なかの ふるい あかい つぶから。どっちも、みずいろの でぐちを とおるよ。','えを ぽんと おすと、ぴんくの はなが さいた。てつは まだ とおれるかな。もう いちど おして、でぐちが どこへ いくか みてみよう。'],
  ['左の細胞は食べものから、右の細胞は古い赤血球から鉄を取りこみました。鉄の来た道はちがうのに、血液にわたす出口には、同じたんぱく質を使います。','絵をおすと、水色の出口に花がつきます。これは、鉄を出す量をおさえるために、かんぞうから届く合図。もう一度おすと、出口はどこへ行くでしょう。'],
  ['小腸の細胞が食事から取り込んだ鉄と、マクロファージという細胞が古い赤血球から回収した鉄。どちらも、血液に出るときにフェロポルチンというたんぱく質を通ります。','鉄の蓄えが増えると、肝臓からヘプシジンというホルモンが多く出ます。絵のピンクの花です。出口にくっついて通り道をふさぎ、やがて出口ごと細胞の中に取り込まれます。'],
  ['肝臓が分泌するヘプシジンは、食事からの鉄の吸収と、古い赤血球からの鉄の再利用をともに調節します。両方の細胞に、鉄を外に出すフェロポルチンがあるからです。','一度押すと、花に見立てたヘプシジンが通り道をふさぎます。この様子は、鉄の代わりにコバルトを使った構造解析でわかりました。もう一度押すと、出口ごと細胞の内側へ。培養細胞の実験では、取り込まれた出口が分解され、鉄の放出が減るところまで観察されています。']
 ],
 refs:[['小腸と鉄の出口・米国NLM','https://medlineplus.gov/genetics/gene/slc40a1/'],['赤血球からの回収','https://pubmed.ncbi.nlm.nih.gov/15665091/'],['通り道の構造','https://pubmed.ncbi.nlm.nih.gov/32814342/'],['培養細胞の観察','https://pubmed.ncbi.nlm.nih.gov/15514116/'],['食卓とビタミンC・米国NIH','https://ods.od.nih.gov/factsheets/VitaminC-Consumer/']]
};
quickQuestions.gate=[
 ['ぴんくの はなが ついたのは、どっちの でぐち？','りょうほう','ひだりだけ','てつが きた みちは ちがっても、おなじ あいずで とまったね。'],
 ['かんぞうからの合図が水色の出口につくと？','鉄が出にくくなる','鉄がふえる','出口がふさがり、やがて出口ごと細胞に取りこまれます。'],
 ['絵の花はヘプシジン。どこにくっついた？','鉄を外に運ぶフェロポルチン','血液中のヘモグロビン','小腸の細胞にも、鉄を回収するマクロファージにも、同じ種類の出口があります。'],
 ['二度目に絵を押したときの変化。培養細胞で観察できたのは？','出口の取り込みと分解','一食ごとの鉄の吸収率','膜から取り込まれたフェロポルチンは分解され、細胞から出る鉄が減りました。']
];
