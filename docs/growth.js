'use strict';
const growthStudy=(()=>{
 // Japanese DRIs (2025), trace minerals, Fe, table 2. Store hundredths of a litre.
 const data=[[166,207,274],[162,206,263]];
 const copy=[
 ['せが のびると、ちも ふえる？','きょねんの ずぼんが みじかい。あしが のびたんだね。からだが おおきく なると、なかを ながれる ちも ふえるよ。','しろい せんを ひいて、みぎの びんを みてみよう。','ちの なかには、さんそを はこぶ あかい つぶが あるよ。つぶを もっと つくる ときにも、てつが いるんだ。','あかい ところが たかいほど、ちが おおいよ。ひとりずつ ちがうから、きみの りょうは この えからは わからないよ。','あさの なっとうと みかんを さがす'],
 ['背が伸びると、血も増える？','一年生のころに着ていた体操服。今、そでに手を通したら、手首がどれくらい出るかな。外から見えない血液の量も、体の大きさとともに変わります。','左のびんの液面に線を引いてみて。右のびんで線より上にある量は、牛乳の1リットルパックに入りきるかな？','赤血球が運ぶ酸素は、ヘモグロビンの中の鉄にくっつきます。体から毎日少しずつ出ていく鉄のほかに、増える血液の分も食べ物からとります。','びんの中の液面が高いほど、血液の量が多いという図です。年齢ごとの体重をもとに計算した例で、一人の成長を追った記録ではありません。','給食に出る豆腐と野菜を選ぶ'],
 ['去年のユニフォームが、もう短い。','手足が伸びた分、血液の量はどう変わるのでしょう。スポーツをしている男女76人を12歳、13歳、15歳で調べた研究があります。','まず小学生の例で、6〜7歳の液面に線を重ねてみよう。','研究では、体重から脂肪の重さを引いた「除脂肪量」が増えるにつれ、血液量もヘモグロビンの総量も増えました。古い赤血球から鉄を回収しても、新たに増える分と、日々失う分の鉄がいります。','図には日本の食事摂取基準の推定値を使いました。12歳からの研究とは別の資料です。液面の高さは血液量を表し、赤の濃さに意味はありません。','昼食に、豆腐と野菜を選ぶ'],
 ['濃度が同じなら、鉄の量も同じ？','血液検査のヘモグロビン濃度に、全身の血液量を掛けると総量がわかります。仮に濃度が同じでも、体が大きくなり、血液が増えれば、ヘモグロビンの材料になる鉄もそれだけ多く要ります。','6〜7歳の液面に線を引き、10〜11歳との差を見比べてください。','競技に取り組む男女76人を12、13、15歳で調べた研究では、血液量とヘモグロビン総量の増加は、主に除脂肪量の増加と関連しました。日本の基準では、日々の損失に加え、成長に伴ってヘモグロビンや組織などに蓄積する鉄も見込みます。','図は食事摂取基準の表2から。体重を使った回帰式による年齢区分別の推定値です。液面の高さが血液量を示します。個人の測定値や摂取量には換算できません。','弁当に入れる青菜と果物を選ぶ']
 ];
 let group=0,mark=false;
 function plateArt(){
  let etch='',cells='';
  for(let j=0;j<23;j++)etch+='<path d="M-6 '+(j*10)+' q22 -8 46 0 t46 0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".6"/>';
  for(let j=0;j<32;j++)cells+='<use href="#gDisk" transform="translate('+(6+(j*37)%64)+' '+(j*7)+') rotate('+(j*53%180)+') scale('+(0.47+j%5*.14)+')"/>';
  return '<svg class="gPlate" viewBox="0 0 360 258" aria-hidden="true"><defs>'+
  '<linearGradient id="gInk" x2="0" y2="1"><stop stop-color="#ff997d"/><stop offset=".25" stop-color="#f04344"/><stop offset="1" stop-color="#80063c"/></linearGradient>'+
  '<linearGradient id="gGlass"><stop stop-color="#fff" stop-opacity=".08"/><stop offset=".09" stop-color="#fff" stop-opacity=".39"/><stop offset=".17" stop-color="#fff" stop-opacity=".06"/><stop offset=".75" stop-color="#aff" stop-opacity=".06"/><stop offset="1" stop-color="#b6dbff" stop-opacity=".42"/></linearGradient>'+
  '<g id="gDisk"><ellipse rx="11" ry="6" fill="#970328" stroke="#ffab94"/><ellipse cy="-1" rx="10" ry="5" fill="#f84943"/><ellipse cy="-1" rx="6" ry="2.6" fill="#a31029"/></g>'+
  '<clipPath id="gCut"><rect width="76" height="225" rx="5"/></clipPath></defs>'+
  [22,142,262].map((x,i)=>'<g transform="translate('+x+' 14)"><rect width="76" height="225" rx="5" fill="#133e9b"/><g clip-path="url(#gCut)"><g class="gLiquid"><rect width="76" height="225" fill="url(#gInk)"/>'+etch+cells+'<path d="M0 0H76" stroke="#ffeacc" stroke-width="4"/></g></g><rect width="76" height="225" rx="5" fill="url(#gGlass)" stroke="#c8eaff"/><path d="M-3 3H79M4 221H72" stroke="#fff" stroke-width="2"/>'+Array.from({length:29},(_,j)=>'<path d="M76 '+(225-7.5*(j+1))+'h-'+((j+1)%5?4:11)+'" stroke="white" stroke-opacity=".85"/>').join('')+'</g>').join('')+
  '<path class="gMark" d="M8 0H352" stroke="white" stroke-width="2.5" stroke-dasharray="5 3"/></svg>'
 }
 function mount(mode,speak,bigType,stopReading){
  const root=document.createElement('section'),t=copy[mode],kids=mode===0,ages=['6〜7','8〜9','10〜11'].map(a=>a+(kids?'さい':'歳'));
  const names=kids?['おんなのこ','おとこのこ']:['女児','男児'];
  root.id='growth';root.setAttribute('aria-labelledby','growthTitle');
  document.querySelector('#amount .inner').append(root);
  root.innerHTML='<div><h3 id="growthTitle">'+t[0]+'</h3><p>'+t[1]+'</p><p>'+t[2]+'</p></div><div class="gPrint"><div class="gTabs">'+names.map(n=>'<button>'+n+'</button>').join('')+'</div>'+plateArt()+'<div class="gNumbers"></div><button class="gDraw"></button><div class="gAnswer" role="status" aria-atomic="true"></div></div>'+
  '<div><p>'+t[3]+'</p><p class="gNote">'+t[4]+'</p><a class="textlink" href="#day-table">'+t[5]+'</a><details><summary>'+(kids?'おうちの ひとへ':'図の数値と研究の出典')+'</summary><a href="https://www.mhlw.go.jp/content/10904750/001580157.pdf#page=4" target="_blank" rel="noopener">厚生労働省「日本人の食事摂取基準（2025年版）」鉄・表2　血液量の推定値と算出方法 ↗</a><a href="https://pubmed.ncbi.nlm.nih.gov/32175972/" target="_blank" rel="noopener">Landgraff・Hallén（2020）12〜15歳の競技者の血液量とヘモグロビン総量の追跡研究 ↗</a></details></div>';
  const draw=root.querySelector('.gDraw'),buttons=root.querySelectorAll('.gTabs button');
  const listen=document.createElement('div');
  listen.className='gListen';
  listen.innerHTML='<button>'+(kids?'おおきな もじで よむ':'一文ずつ読む')+'</button>'+('speechSynthesis' in window?'<button id="growthVoice" aria-pressed="false">'+(kids?'きく':'音声で聞く')+'</button>':'');
  root.firstElementChild.append(listen);
  const transcript=()=>[t[0],t[1],t[2],names[group]+(kids?'の ちの りょうの めやす。':'の血液量の推定値。'),...ages.map((a,i)=>a+(kids?'で ':'で')+(data[group][i]/100).toFixed(2)+(kids?'りっとる。':' L。')),mark?root.querySelector('.gAnswer').textContent:'',t[3],t[4]].join(' ');
  listen.firstElementChild.onclick=()=>bigType(transcript());
  const voice=listen.querySelector('#growthVoice');
  if(voice)voice.onclick=()=>speak(transcript(),voice);
  function update(){
   let v=data[group],diff=((v[2]-v[0])/100).toFixed(2);
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
   root.querySelectorAll('.gLiquid').forEach((g,i)=>g.setAttribute('transform','translate(0 '+(225-v[i]*.75)+')'));
   root.querySelector('.gNumbers').innerHTML=ages.map((a,i)=>'<span>'+a+'<b>'+(v[i]/100).toFixed(2)+(kids?'りっとる':' L')+'</b></span>').join('');
   const line=root.querySelector('.gMark');
   line.setAttribute('transform','translate(0 '+(239-v[0]*.75)+')');
   line.style.display=mark?'':'none';
   draw.textContent=mark?(kids?'せんを けす':'線を消す'):(kids?'しろい せんを ひく':'6〜7歳の高さに線を引く');
   root.querySelector('.gAnswer').textContent=mark?(kids?'みぎの びんの せんから うえは、1りっとるの ぎゅうにゅうぱっくに はいりきらないね。':names[group]+'の推定値は、10〜11歳で6〜7歳より '+diff+' L 多くなります。'+(mode===1?' 1 Lのパックから少しあふれます。':'')):(kids?'びんの なかの ちの りょうを くらべよう。':names[group]+'の血液量の推定値（年齢別）');
  }
  buttons.forEach((b,i)=>b.onclick=()=>{stopReading();group=i;update()});
  draw.onclick=()=>{stopReading();mark=!mark;update()};update()
 }
 return {mount,copy,data};
})();
