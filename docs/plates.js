'use strict';
const foods=[
 ['牛もも肉','ぎゅうにく','輸入牛もも赤肉・生','11_11077_7',26,80,'薄切り肉を焼いて','うすぎりの おにくを やいて'],
 ['かつお','かつお','春獲り・生','10_10086_7',19,80,'かつおのお刺身に','かつおの おさしみに'],
 ['木綿豆腐','とうふ','木綿豆腐','4_04032_7',15,100,'冷ややっこに','ひややっこに'],
 ['納豆','なっとう','糸引き納豆','4_04046_7',33,40,'納豆ごはんに','なっとうごはんに'],
 ['小松菜','こまつな','葉・ゆで','6_06087_7',21,60,'小松菜のおひたしに','こまつなの おひたしに'],
 ['ほうれん草','ほうれんそう','葉・通年平均・ゆで','6_06268_7',9,60,'ほうれん草のごまあえに','ほうれんそうの ごまあえに'],
 ['ゆで卵','ゆでたまご','鶏卵・全卵・ゆで','12_12005_7',15,50,'ゆで卵に','ゆでたまごに'],
 ['あさり','あさり','生・むき身','10_10281_7',22,30,'あさりのみそ汁に','あさりの みそしるに'],
 ['みかん','みかん','うんしゅうみかん・普通・じょうのう膜つき・生','7_07027_7',2,80,'食後のみかんを。','しょくごに みかんを。',32],
 ['赤ピーマン','あかぴーまん','果実・生','6_06247_7',4,30,'赤ピーマンのサラダを。','あかぴーまんの さらだを。',170],
 ['ブロッコリー','ぶろっこりー','花序・ゆで','6_06264_7',9,60,'ゆでたブロッコリーを。','ゆでた ぶろっこりーを。',55],
 ['ゆでダコ','ゆでだこ','マダコ・ゆで','10_10362_7',2,50,'ゆでダコの薄切りに','ゆでだこの うすぎりに']
];
const foodGroups=[[0,1,2,3,4,5,6,7,11],[8,9,10]];
// Tenths of a milligram per 100 g. Store and add whole micrograms before rounding.
const rda=[
 ['6〜7',6,6],['8〜9',7.5,8],['10〜11',9.5,9,12.5],['12〜14',9,8,12.5],['15〜17',9,6.5,11],['18〜29',7,6,10],['30〜49',7.5,6,10.5],['50〜64',7,6,10.5],['65〜74',7,6],['75〜',6.5,5.5]
];
const addOns=[2.5,8.5,2];
const reps=(n,func)=>Array.from({length:n},(_,i)=>func(i)).join('');
const blueInk='#0033ad', ice='#e9f2ff';
function plate(i){
 const navy='fill="'+blueInk+'"',paper='fill="#fff"',tint='fill="'+ice+'"',cut='stroke="#fff" fill="none"',stroke='fill="none"';
 const path=(d,attr='')=>'<path d="'+d+'" '+attr+'/>';
 const oval=(x,y,w,h,attr='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" '+attr+'/>';
 const group=(r,body)=>'<g transform="'+r+'">'+body+'</g>';
 function leaf(a,b,c,d,e){
  return group('translate('+a+' '+b+') rotate('+c+') scale('+d+')',
   path(e?'M0 0 C-17 -20 -28 -40 -17 -49 C-19 -61 -7 -74 5 -71 C30 -64 24 -34 11 -19 Q1 -3 0 0':'M0 0 Q-5 -34 -21 -30 Q-26 -33 -16 -46 Q-20 -66 1 -78 Q14 -62 16 -42 Q27 -25 13 -32 Q4 -25 0 0',navy)+
   path('M0 5 Q8 -33 0 -63M2 -32l-13 -12M3 -46l9 -9M2 -24l11 -11',cut+' stroke-width="1.5"'))
 }
 function shell(r){
  return group(r,path('M-32 3Q-21 -17 -7 -22Q4 -29 14 -18Q29 -8 32 6C37 26 -39 29 -32 3Z',paper)+
   reps(6,n=>path('M'+(-31+n*3.7)+' '+(2-n*4.4)+' C-27 '+(25-n*5)+' '+(26-n*2.4)+' '+(24-n*5)+' '+(31-n*4.3)+' '+(5-n*4.5),stroke+' stroke-width="'+(n%3?1.2:3)+'"'))+
   path('M-10 -19L-23 14M-3 -22L-6 20M3 -21L15 18M10 -17L28 12',stroke+' stroke-width=".9"'))
 }
 function egg(r,show){
  return group(r,path('M-24 1C-24 -16 -13 -34 0 -34C13 -34 24 -16 24 1C24 33 -24 33 -24 1Z',paper)+(show?oval(0,0,14,14,navy)+path('M-10 -2Q-8 -9 -3 -10',cut):path('M-18 -1Q-17 15 -3 16M-16 1L-11 9',stroke)))
 }
 let art=[
 ()=>path('M17 62Q12 48 31 39Q59 28 86 19Q114 14 123 36L123 46Q121 62 97 66Q70 67 48 80Q22 86 17 62',paper)+
 path('M18 55C14 34 56 34 83 18C112 6 144 45 108 55Q63 60 46 71Q20 77 18 55Z',tint)+
 path('M25 51Q26 40 50 39Q67 39 83 27Q95 20 106 29Q120 41 103 46L75 50Q60 50 47 60Q26 72 25 51',navy)+
 path('M47 38Q54 46 50 60M52 49L63 42M75 32Q77 44 87 49M95 24L90 36L100 46M90 37L81 40M29 56L43 47',cut),
 ()=>path('M15 48Q40 15 79 33L104 44Q114 47 128 30Q122 51 127 69L103 55Q42 88 15 48Z',paper)+path('M17 47Q53 10 103 45L115 44Q86 51 45 46Z',navy)+path('M42 31Q58 12 74 30ZM60 53L78 51L67 60ZM76 62L88 68L89 59Z',navy)+oval(32,44,3,3,navy)+path('M42 37Q51 47 40 61M17 49L29 50M52 56L59 59M93 49L92 55M83 50L82 56M100 48L99 53',stroke)+path('M56 35L60 41M66 34L69 41M78 36L81 42',cut),
 ()=>path('M22 36L63 19L119 32V65L77 82L22 68Z',tint)+path('M22 36L63 19L119 32L77 50Z',paper)+path('M77 50L119 32V65L77 82Z',navy)+reps(10,j=>path('M'+(82+3.4*j)+' '+(53-1.45*j)+'v22',cut+' stroke-width=".8"'))+reps(8,j=>oval(28+j*5.8,46+j*1.45+(j%3)*6,.55,.55,navy))+
 reps(5,j=>group('translate('+(57+j*6)+' '+(32+(j%2)*4)+') rotate('+j*37+')',oval(0,0,5,2.7,paper))),
 ()=>path('M22 38Q32 80 70 80Q109 80 118 38',navy)+oval(70,38,48,18,paper)+reps(3,k=>reps(6,j=>group('translate('+(33+j*13+k*3)+' '+(36-k*7+Math.sin(j*3.6+k)*4)+') rotate('+(j*25+k*17)+')',oval(0,0,7.7,5.6,(k+j)%3?paper:tint))))+path('M32 58Q65 78 107 58M36 65Q65 83 101 65',cut+' stroke-width="1.3"'),
 ()=>leaf(71,85,-44,.88,1)+leaf(69,84,35,.94,1)+leaf(70,84,-7,1,1)+path('M64 79L45 48M69 81L71 41M73 82L95 47',cut+' stroke-width="2"'),
 ()=>leaf(54,82,-39,.75,0)+leaf(56,83,59,.98,0)+leaf(54,82,34,1,0)+leaf(55,83,2,.84,0)+path('M48 88L56 76L54 88',paper),
 ()=>egg('translate(51 56) rotate(-27)',false)+egg('translate(90 55) rotate(29)',true),
 ()=>shell('translate(51 41) rotate(-25) scale(.89)')+shell('translate(87 59) rotate(17)'),
 ()=>oval(70,54,37,29,tint)+path('M68 29Q38 9 39 26Q48 41 68 29M70 28Q77 8 101 16Q94 32 70 28Z',navy)+path('M58 31Q68 39 80 33M68 33L66 17M40 55Q42 70 56 75',stroke)+reps(12,j=>oval(76+j%4*4,56+Math.floor(j/4)*5-Math.cos(j)*2,.62,.62,navy)),
 ()=>path('M66 34Q68 14 83 11L86 16Q74 19 74 34Z',navy)+path('M50 26Q58 23 66 30Q88 20 91 33Q113 23 95 70Q90 83 79 78Q65 89 53 76C40 78 39 68 36 51Q29 24 50 26Z',tint)+path('M54 76Q44 32 66 30M79 78Q87 68 83 43M43 35Q38 44 44 54',stroke),
 ()=>path('M60 80L60 62L38 43L52 37L67 55L73 32L83 39L78 53L100 39L105 48L77 66L77 81Z',paper)+reps(10,j=>oval(39+(j%5)*15+(j<5?1:5),37-Math.sin(j%5/4*3.14)*15+Math.floor(j/5)*11,13,11,navy))+reps(20,j=>path('M'+(34+j%10*7)+' '+(38-Math.sin(j%10/9*3.14)*15+Math.floor(j/10)*9)+'q2 -4 5 -2',cut+' stroke-width="1.5"'))
,()=>reps(3,j=>group(['translate(42 47) rotate(-29)','translate(92 40) rotate(22)','translate(69 67) rotate(-9)'][j],
  path('M-28 0 Q-32 -21 -4 -20 Q29 -21 30 -4 L29 5 Q29 20 -3 19 Q-28 19 -28 0Z',navy)+oval(0,-5,28,14,paper)+oval(0,-6,21,9,tint)+reps(4,k=>oval(-18+k*12,12-(k-1.5)**2*2,4.7,4,paper)+oval(-18+k*12,12-(k-1.5)**2*2,1.1,1,navy))))
 ][i]();
 return '<svg viewBox="0 0 140 98" aria-hidden="true" fill="none" stroke="'+blueInk+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>'
}
function drawing(n,young){
 const rings=(x,y,r)=>reps(6,j=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r+j*10)+'" fill="none" stroke="white" stroke-opacity="'+(.58-j*.09)+'"/>');
 const ball=(x,y,r,text='Fe',attr='')=>'<g transform="translate('+x+' '+y+')"><g '+attr+'><circle r="'+r+'" fill="white" stroke="#0033ad" stroke-width="2"/><text text-anchor="middle" y="'+r*.33+'" fill="#0033ad" font-family="Helvetica,Arial,sans-serif" font-size="'+(young&&text==='Fe'?r*.79:r*.98)+'">'+(text==='Fe'&&young?'てつ':text)+'</text></g></g>';
 const move=(path,time,offset,inner)=>'<g>'+inner+'<animateMotion dur="'+time+'s" begin="'+offset+'s" path="'+path+'" repeatCount="indefinite"/></g>';
 const route=(d,w=1,o=.6)=>'<path d="'+d+'" fill="none" stroke="white" stroke-width="'+w+'" opacity="'+o+'"/>';
 let s='';
 const cell='<g transform="rotate(-22)"><ellipse rx="93" ry="60" cy="6" fill="#0033ad" stroke="white" stroke-width="2"/><ellipse rx="96" ry="58" fill="url(#disc)"/><ellipse rx="55" ry="28" fill="url(#bowl)"/>'+reps(6,i=>'<ellipse rx="'+(90-i*6)+'" ry="'+(52-i*4)+'" fill="none" stroke="#0033ad" opacity=".26" stroke-width=".8"/>')+'</g>';
 const oxygen=ball(0,0,18,young?'さんそ':'O₂').replace('17.64"',young?'10.5"':'17.64"').replace('y="5.94"',young?'y="3.5"':'y="5.94"');
 const lab=(x,y,what,size=23)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="white" font-weight="500" font-size="'+size+'">'+what+'</text>';
 if(n===0){
  for(let j=0;j<14;j++){
   let z=201+j*4;
   s+=route('M-20 '+z+'q30 -90 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0',1,.32+j*.039)
  }
  s+=lab(273,80,young?'ちょう':'小 腸',23)+lab(270,340,young?'ちの ながれ':'血 液',23);
  s+=reps(4,j=>route('M-20 '+(295+8*j)+' C140 '+(285+8*j)+' 360 '+(325+8*j)+' 550 '+(274+8*j),.85,.7));
  s+=reps(4,j=>move('M-30 125 C160 104 210 138 270 140S485 120 570 110',7,-j*1.75,ball(0,0,14,'Fe')));
  s+=reps(3,j=>move('M-30 90 C100 75 224 135 238 185 S208 290 328 301 S460 293 580 286',7,-j*7/3,ball(0,0,24)));
 }else if(n===1){
  s+=rings(270,202,124);
  for(let j=0;j<4;j++){
   let deg=j*90;
   s+='<g transform="rotate('+deg+' 270 202)"><path d="M265 191C216 233 151 209 154 151S199 80 233 87S301 146 265 191Z" fill="url(#bowl)" stroke="white" stroke-width="1.4"/>'+reps(8,k=>'<ellipse cx="217" cy="151" rx="'+(55-k*4)+'" ry="'+(60-k*4)+'" stroke="white" opacity=".4" fill="none" transform="rotate('+(-28+k*9)+' 217 151)"/>')+'</g>';
  }
  for(let j=0;j<4;j++){
   const a=j%2?1:-1,b=j<2?-1:1,x=270+a*54,y=202+b*54;
   s+=ball(x,y,23);
   s+='<g transform="translate('+x+' '+y+')">'+move('M'+(a*190)+' '+(b*125)+' Q'+(a*50)+' '+(b*90)+' '+(a*30)+' '+(b*29)+' l0 0 l0 0',4,-j*.83,oxygen).replace('<animateMotion','<animateMotion calcMode="linear" keyTimes="0;0.48;0.88;1" keyPoints="0;1;1;1"')+'</g>'
  }
  s+=lab(270,382,young?'ちの なかの てつ':'ヘモグロビン');
 }else if(n===2){
  for(let j=0;j<14;j++)s+=route('M-40 '+(88+j*8)+'C160 '+(110+j*8)+' 340 '+(6+j*8)+' 600 '+(98+j*8),.9,.55-Math.sin(j/14*3.14)*.45);
  for(let j=0;j<11;j++)s+=route('M0 '+(297+j*5)+'Q120 '+(254+j*5)+' 230 '+(290+j*5)+'T540 '+(276+j*5),2,.86-j*.06);
  s+=lab(270,363,young?'きんにく':'筋 肉',23);
  s+=reps(3,j=>move('M-140 140 C70 177 280 78 680 138',10,-3.333*j,cell));
  s+=reps(3,j=>move('M-140 140 C70 177 280 78 680 138',10,-3.333*j,'<g transform="translate(4 -8)">'+oxygen+'<animateTransform attributeName="transform" type="translate" dur="10s" begin="-'+(3.333*j)+'s" values="0,-8;0,-8;-55,172;-45,204" keyTimes="0;0.46;0.62;1" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.6;.68;1" dur="10s" begin="-'+(3.333*j)+'s" repeatCount="indefinite"/></g>'));
 }else{
  s+=rings(270,200,119)+reps(120,j=>'<path d="M270 87v'+(j%10?5:12)+'" transform="rotate('+j*3+' 270 200)" stroke="white" stroke-width="'+(j%10?1:3)+'"/>');
  s+=lab(266,218,'120',78)+lab(270,255,young?'にち':'DAYS',16);
  s+='<g><animateTransform attributeName="transform" type="rotate" values="0 270 200;360 270 200" dur="24s" repeatCount="indefinite"/><g transform="translate(132 143) scale(.65)">'+cell+'</g><g transform="translate(408 257) scale(.65)">'+cell+'</g></g>';
  s+=reps(4,j=>move('M270 60A140 140 0 1 1 269.99 60',24,-j*6-2.7,ball(0,0,19)))
 }
 return '<svg viewBox="0 0 540 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+(young?['てつが ちょうを とおる','さんそが てつに くっつく','さんそが きんにくに とどく','てつを また つかう'][n]:['鉄の一部が小腸で吸収される様子','ヘモグロビンの鉄と酸素の結合','赤血球から筋肉への酸素の移動','赤血球の寿命と鉄の再利用'][n])+'"><defs><radialGradient id="disc" cx="40%" cy="30%" r="75%"><stop stop-color="white"/><stop offset=".68" stop-color="#e9f2ff"/><stop offset="1" stop-color="#477cea"/></radialGradient><radialGradient id="bowl"><stop stop-color="#0033ad"/><stop offset="1" stop-color="#b5d9ff"/></radialGradient></defs>'+s+'</svg>'
}