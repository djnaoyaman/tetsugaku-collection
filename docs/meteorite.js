'use strict';
// A cut, polished and etched iron meteorite under raking light. The plate
// families are a pictorial cross-section, not a reconstruction of one specimen.
const meteoritePlate=(()=>{
 const tau=Math.PI*2,angles=[-.72,.72,-.18,1.17];
 let ground,shine=[];
 const clamp=x=>Math.max(0,Math.min(1,x));
 function polygon(c){
  c.beginPath();c.moveTo(104,105);c.quadraticCurveTo(277,68,703,84);
  c.lineTo(734,408);c.quadraticCurveTo(462,461,120,449);c.closePath()
 }
 function hatch(c,angle,space,width,stroke,offset=0){
  c.save();polygon(c);c.clip();c.translate(419,266);c.rotate(angle);
  c.strokeStyle=stroke;c.lineWidth=width;
  for(let x=-780+offset;x<780;x+=space){
   c.beginPath();c.moveTo(x,-760);c.lineTo(x,760);c.stroke()
  }
  c.restore()
 }
 function grain(c,x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()
 }
 function make(){
  const mk=()=>{const a=typeof OffscreenCanvas==='function'?new OffscreenCanvas(800,530):document.createElement('canvas');a.width=800;a.height=530;return a};
  ground=mk();let c=ground.getContext('2d'),seed=2904;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  let sky=c.createRadialGradient(360,214,10,420,270,570);sky.addColorStop(0,'#e9f2ff');sky.addColorStop(.48,'#94b4ec');sky.addColorStop(1,'#0033ad');c.fillStyle=sky;c.fillRect(0,0,800,530);
  for(let i=0;i<190;i++)grain(c,rnd()*800,rnd()*530,.3+rnd()*1.25,i%7?'#d7efff73':'#fff1b7b8');
  c.save();c.shadowColor='#000916';c.shadowBlur=30;c.shadowOffsetY=20;polygon(c);c.fillStyle='#07101d';c.fill();c.restore();
  polygon(c);let metal=c.createLinearGradient(95,70,740,460);metal.addColorStop(0,'#dbe9f8');metal.addColorStop(.18,'#778fac');metal.addColorStop(.42,'#e9f2ff');metal.addColorStop(.68,'#4a6387');metal.addColorStop(1,'#d3e0ee');c.fillStyle=metal;c.fill();c.save();polygon(c);c.clip();
  for(let i=0;i<17000;i++)grain(c,92+rnd()*655,76+rnd()*390,.15+rnd()*.72,rnd()<.46?'#001b3852':'#ffffff42');
  c.restore();
  angles.forEach((a,i)=>{
   hatch(c,a,70+i*5,18-i*2,i%2?'#102d42b8':'#f0f7eab0',i*17);
   hatch(c,a,70+i*5,1.25,i%2?'#e4ffff':'#173954',i*17);
   hatch(c,a,8.6,0.52,i%2?'#1d3d5275':'#effff96b',i*2.1)
  });
  polygon(c);c.strokeStyle='#e9ffff';c.lineWidth=2;c.stroke();
  for(let k=0;k<4;k++){
   let a=mk(),q=a.getContext('2d');q.clearRect(0,0,800,530);
   hatch(q,angles[k],74-k*2,15,'#efffff',k*17);
   hatch(q,angles[k],74-k*2,3,'#b8f3ff',k*17);
   shine.push(a)
  }
 }
 function paint(c,t,u){
  if(!ground)make();c.drawImage(ground,0,0);
  const light=clamp(u),theta=-1.05+light*2.1;
  c.save();polygon(c);c.clip();c.globalCompositeOperation='screen';
  angles.forEach((a,i)=>{c.globalAlpha=.04+.28*Math.pow(Math.max(0,Math.cos(theta-a)),7);c.drawImage(shine[i],0,0)});
  const x=82+680*light,g=c.createLinearGradient(x-180,0,x+180,0);g.addColorStop(0,'#ffffff00');g.addColorStop(.48,'#dfffff10');g.addColorStop(.5,'#ffffff62');g.addColorStop(.52,'#dfffff10');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(70,60,690,430);c.restore();
  c.save();c.translate(x,58);c.rotate(theta*.18);let beam=c.createLinearGradient(0,0,0,88);beam.addColorStop(0,'#fff7d5b8');beam.addColorStop(1,'#baf2ff00');c.fillStyle=beam;c.beginPath();c.moveTo(-7,0);c.lineTo(7,0);c.lineTo(58,91);c.lineTo(-58,91);c.closePath();c.fill();c.restore()
 }
 return {paint}
})();

const meteoriteStudy={
 id:'meteorite',label:['いんせき','鉄隕石'],name:'SLOW LIGHT',paint:meteoritePlate.paint,start:50,
 title:['いんせきの なかに、せんが ある？','鉄隕石の切り口に、なぜ模様がある？'],
 guide:['ひかりを うごかしてみよう','光を動かし、輝く筋を探す'],ends:[['ひだり','みぎ'],['左から','右から']],
 legend:['きりくちを みがいて、もようを みやすくした えだよ。ひかりの かくどで、ひかる せんが かわる。','切断し、研磨して薬品で模様を見やすくした鉄隕石の模式画。筋の幅、色、光は一つの標本の再現ではありません。'],
 copy:[
  ['くろい いしを きって、きりくちを ぴかぴかに みがく。すると、ななめの せんが かさなって みえる いんせきが あるよ。','ひかりを ひだりから みぎへ うごかしてみて。さっきまで くらかった せんが、こんどは ひかったね。ずっと むかし、ゆっくり ひえた きろくなんだ。'],
  ['鉄とニッケルでできた隕石を切り、みがいて薬品につけると、交差する模様が見えることがあります。表面に絵をかいたわけではありません。','中には、向きのちがう板のような結晶があります。光を動かすと、こちらの板、あちらの板と、光る場所が変わります。切る向きが変われば、見える模様も変わります。'],
  ['鉄隕石の内部では、鉄とニッケルを含む二種類の鉱物、カマサイトとテーナイトが板状に組み合っています。切断面を研磨してエッチングすると、薬品への反応の差から模様が現れます。','はじめに固まったテーナイトから、温度が下がるにつれてカマサイトの板が成長しました。この組織は、母天体の内部が長い時間をかけて冷えたことを記録しています。'],
  ['ウィドマンシュテッテン構造は、鉄ニッケル合金が固体のまま冷える途中で、テーナイトからカマサイトが分かれて成長した組織です。板は三次元に伸びるため、同じ組織でも切断方向によって交差角や幅の見え方が変わります。','板の幅は冷却だけで決まらず、ニッケル量などにも左右されます。研究では、組成、相図、元素の拡散モデルを組み合わせて冷却速度を見積もります。この絵の線幅から年代や冷却速度は計算できません。']
 ],
 refs:[
  ['鉄隕石の結晶・AMNH','https://www.amnh.org/exhibitions/permanent/meteorites/building-planets/iron-crystals'],
  ['鉄とニッケルの模様・Smithsonian','https://qrius.si.edu/browse/object/10024661'],
  ['切断・研磨・エッチング・NASA','https://science.nasa.gov/photojournal/iron-nickel-meteorite-from-texas-with-triangle-pattern-texture/'],
  ['冷却速度を調べる研究','https://www.lpi.usra.edu/meetings/lpsc2004/pdf/1288.pdf']
 ]
};
quickQuestions.meteorite=[
 ['ひかりを うごかすと、どう なった？','ひかる せんが かわった','せんが きえた','むきの ちがう せんが あるから、ひかりかたも かわったね。'],
 ['切り口の模様は、いつできた？','小さな天体の中でゆっくり冷えたとき','地球に落ちたとき','鉄とニッケルをふくむ二種類の鉱物が、長い時間をかけて板のように組み合いました。'],
 ['薬品につけると模様が見やすくなるのは？','二種類の鉱物で反応がちがうから','薬品が線をえがくから','カマサイトとテーナイトでは、薬品で削られやすい程度がちがいます。'],
 ['模様の線幅だけで、冷却速度を決められる？','組成や拡散のモデルも要る','線が太いほど必ず速い','板の幅にはニッケル量なども関係します。研究では組成とモデルを合わせて見積もります。']
];
