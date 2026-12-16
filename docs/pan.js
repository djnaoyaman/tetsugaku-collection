'use strict';

/*
  A kitchen etching. The three states summarize reported experimental
  directions; the number and length of marks are not measurements.
*/
const ironPan=(()=>{
 const tau=Math.PI*2;
 const phase=x=>x<34?0:x<67?1:2;
 let paper;
 function base(){
  const a=typeof OffscreenCanvas==='function'?new OffscreenCanvas(800,530):document.createElement('canvas');
  a.width=800;a.height=530;const c=a.getContext('2d');
  const bg=c.createRadialGradient(302,218,30,405,270,500);
  bg.addColorStop(0,'#ffffff');bg.addColorStop(.64,'#e9f2ff');bg.addColorStop(1,'#9bb9ed');
  c.fillStyle=bg;c.fillRect(0,0,800,530);
  let seed=31027;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  c.strokeStyle='#0033ad0c';c.lineWidth=.7;
  for(let i=0;i<310;i++){
   const y=random()*530;c.beginPath();c.moveTo(random()*800,y);c.lineTo(random()*800,y+random()*2-1);c.stroke()
  }
  // A machined cast-iron silhouette; the engraved rim is visible beneath the liquid.
  c.save();c.translate(332,269);
  const metal=c.createLinearGradient(-150,-180,175,185);
  [[0,'#dce6f0'],[.13,'#718db3'],[.28,'#112d62'],[.46,'#a9c0de'],[.53,'#f8fcff'],[.6,'#627fac'],[.8,'#001d52'],[1,'#9db4d3']].forEach(([p,v])=>metal.addColorStop(p,v));
  c.shadowColor='#0c2e6c55';c.shadowBlur=24;c.shadowOffsetY=14;
  c.beginPath();c.moveTo(144,-78);c.lineTo(286,-141);c.quadraticCurveTo(311,-148,318,-129);c.lineTo(326,-109);c.quadraticCurveTo(330,-93,306,-84);c.lineTo(167,-32);c.closePath();c.fillStyle=metal;c.fill();
  c.beginPath();c.arc(0,0,190,0,tau);c.fillStyle=metal;c.fill();c.shadowColor='transparent';
  ring(c,0,0,186,'#f8fcffb8',2);ring(c,0,0,179,'#142e58',3);ring(c,0,0,173,'#e9f2ff90',1.8);
  const wall=c.createRadialGradient(-42,-58,25,0,0,175);
  wall.addColorStop(0,'#587da9');wall.addColorStop(.72,'#173e81');wall.addColorStop(.9,'#0b2254');wall.addColorStop(1,'#a9c0df');
  c.beginPath();c.arc(0,0,173,0,tau);c.fillStyle=wall;c.fill();
  c.save();c.beginPath();c.arc(0,0,173,0,tau);c.clip();
  for(let i=0;i<6200;i++){
   const r=173*Math.sqrt(random()),a=tau*random(),x=r*Math.cos(a),y=r*Math.sin(a);c.strokeStyle=i%3?'#e9f2ff18':'#001b6829';c.lineWidth=.3+random()*.65;
   c.beginPath();c.moveTo(x,y);c.lineTo(x+1+random()*5,y+random()*.6);c.stroke()
  }
  for(let i=0;i<46;i++){
   const r=169-i*1.02;c.beginPath();c.arc(0,0,r,-2.95,2.95);
   c.strokeStyle=i%7?'#e9f2ff18':'#cbdfff70';c.lineWidth=i%7?.7:1.4;c.stroke()
  }
  c.restore();ring(c,0,0,151,'#c4dbf3c0',2);
  c.beginPath();c.arc(0,0,184,3.54,5.2);c.strokeStyle='#ffffffdc';c.lineWidth=3;c.stroke();
  c.beginPath();c.ellipse(304,-118,12,5,-.35,0,tau);c.fillStyle='#163563';c.fill();c.restore();
  paper=a
 }
 function ring(c,x,y,r,stroke,width=1){c.beginPath();c.arc(x,y,r,0,tau);c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 function paint(c,t,u){
  if(!paper)base();c.drawImage(paper,0,0);
  const p=phase(u*100),fills=['#b6d9f7','#a6b8d0','#94b0e8'],names=['みず','あぶら','す'];
  c.save();c.beginPath();c.arc(332,269,151,0,tau);c.clip();
  const liquid=c.createRadialGradient(288,202,6,332,269,165);
  liquid.addColorStop(0,'#f6fbffdb');liquid.addColorStop(.35,fills[p]+'ce');liquid.addColorStop(.83,fills[p]+'70');liquid.addColorStop(1,'#002d71b0');
  c.fillStyle=liquid;c.fillRect(175,105,315,328);
  // The liquid's contour responds slowly, like a shallow pan being tilted.
  c.strokeStyle=p===2?'#0033ad':'#e9f2ff';c.lineWidth=1.3;
  for(let j=0;j<9;j++){
   c.beginPath();
   for(let x=168;x<499;x+=8)c.lineTo(x,244+j*9+Math.sin(x*.027+t*.42+j*.7)*5);
   c.globalAlpha=.18+(j%3)*.07;c.stroke()
  }
  c.globalAlpha=1;
  // Contact traces. Their count expresses only the direction seen in studies.
  const counts=[5,2,17][p];
  for(let i=0;i<counts;i++){
   const a=i*2.399+1.2,r=24+(i*37%105),x=332+Math.cos(a)*r,y=269+Math.sin(a)*r*.82;
   c.beginPath();c.moveTo(x-13,y+6);c.quadraticCurveTo(x,y-8-Math.sin(t+i)*3,x+17,y+2);
   c.strokeStyle=p===2?(i%3?'#002c82':'#ffffff'):'#0033ad';c.lineWidth=p===2?2.2:1.25;c.globalAlpha=.38+(i%4)*.14;c.stroke()
  }
  c.restore();c.globalAlpha=1;
  // Three retained impressions at the right make comparison possible.
  c.font='600 17px "Yu Gothic",sans-serif';c.textAlign='center';c.textBaseline='middle';
  [0,1,2].forEach((n,i)=>{
   const y=178+i*91,chosen=i===p;
   c.fillStyle=chosen?'#0033ad':'#f8fbff';c.beginPath();c.arc(650,y,27,0,tau);c.fill();
   ring(c,650,y,chosen?34:27,'#0033ad',chosen?2:1);
   c.fillStyle=chosen?'#fff':'#0033ad';c.fillText(names[i],650,y+1)
  });
  c.textAlign='left';c.textBaseline='alphabetic';c.fillStyle='#0033ad';c.font='500 14px "Yu Gothic",sans-serif';
  c.fillText(['おゆの あと','あぶらの まく','すの あと'][p],566,454);
  // One moving registration pin. It signals selection, not iron quantity.
  c.fillStyle='#c89225';c.beginPath();c.arc(532,178+p*91,6+Math.sin(t*1.2)*.8,0,tau);c.fill()
 }
 return {phase,paint}
})();

const panStudy={
 id:'pan',label:['てつなべ','鉄鍋'],name:'KITCHEN ETCHING',paint:ironPan.paint,start:0,
 title:['てつなべの てつは、どこへ？','鉄鍋の鉄は、料理へ移る？'],
 guide:['みず・あぶら・すを くらべよう','水、油、酢の条件を比べる'],ends:[['みず','す'],['水','酢']],
 legend:['おなじ てつなべを つかった じっけんを、えに したよ。せんの かずは、てつの りょうでは ないよ。','同じ鉄鍋で条件を変えた実験の方向を示す模式画です。線の数や長さは、溶け出した鉄の量を表しません。'],
 copy:[
  ['てつなべで、おゆを わかす。あぶらを つかう。おすを いれて にる。なべから りょうりへ うつる てつは、おなじかな。','じっけんでは、おすを いれた ときに てつが うつりやすく、あぶらを つかうと へる けいこうが あったよ。なべや じかんが かわれば、りょうも かわる。'],
  ['鉄鍋で水を温める。油でいためる。酢を入れて煮る。同じ鍋でも、料理へ移る鉄の量は同じではありません。','日本の調理実験では、酢を加えた条件で鉄が多く溶け、油を使うと減る傾向がありました。長く加熱したときにも増えました。ここから、家の料理に何mg入るかまでは決められません。'],
  ['鉄鍋から料理へ移る鉄は、鍋の表面と料理の条件が触れ合った結果です。酸性の酢を加えると鉄が溶けやすくなり、加熱時間が長いほど増えた実験があります。油を使った条件では、減る傾向でした。','「酸っぱい」と「ビタミンCが多い」は別の話です。ここで見ているのは鍋から料理へ移った鉄。食卓での吸収量は、食材、量、体の状態にも左右され、この絵からは計算できません。'],
  ['2003年の調理実験では、食酢、トマトケチャップ、食塩の順に鉄の溶出が多く、油では減る傾向、加熱時間では増加が観察されました。1986年に20食品を比べた研究でも、酸性度、水分、加熱時間が鉄含量を左右しました。','ただし、鍋の使用年数を比べた2013年の研究では、古い鍋と新しい鍋の差が使用とともに変わり、結論にはさらに検討が必要とされました。食品成分表の値だけで、自宅の鉄鍋から移る量や吸収量を足すことはできません。']
 ],
 refs:[
  ['鉄鍋・調味料・加熱時間','https://www.jstage.jst.go.jp/article/cookeryscience1995/36/1/36_39/_article/-char/ja'],
  ['鍋の使用年数と表面','https://www.jstage.jst.go.jp/article/jtnrs/30/0/30_17/_article/-char/ja'],
  ['20食品の比較','https://pubmed.ncbi.nlm.nih.gov/3722654/']
 ]
};

quickQuestions.pan=[
 ['じっけんで、てつが うつりやすかったのは？','おすを いれた とき','あぶらを つかった とき','おすを いれると、なべから てつが うつりやすく なったよ。'],
 ['油を使ったとき、鉄鍋から移る鉄はどうなった？','減る傾向だった','必ず2倍になった','鍋の表面を油が覆う条件では、溶け出す鉄が減る傾向でした。'],
 ['鉄鍋から料理へ移る量を変えた条件は？','酸性度や加熱時間','料理の名前だけ','同じ鍋でも、酸性度、水分、加熱時間、油などで結果が変わります。'],
 ['家庭の鉄鍋から一食に移る鉄を、この絵から計算できる？','鍋や料理ごとの測定が要る','線を数えればわかる','鍋の表面、使用年数、料理、時間で変わります。絵の線は量を表していません。']
];
