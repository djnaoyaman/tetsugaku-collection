'use strict';
(()=>{
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>Array.from(c.querySelectorAll(s));
const icon=k=>'<svg class="ic" aria-hidden="true"><use href="#'+k+'"/></svg>', note=(f=523)=>window.ironNote?.(f);
const ids=['story','food','amount','quiz'];
const defaultAges=[0,2,3,6];
let mode=1;
try{const p=localStorage.getItem('tetsugaku-edition');if(['0','1','2','3'].includes(p))mode=Number(p)}catch{}
let young,ed,step=0,mainFood=2,side=8,age=defaultAges[mode],kind=0,q=0,answers=[];
let readAloud=false, speech;
const tr=(child,regular)=>young?child:regular;
const label=(name,en)=>'<div class="sectionlabel"><span>'+name+'</span><i></i><small lang="en">'+en+'</small></div>';
const go=(idx,text)=>'<a href="#'+ids[idx]+'" class="textlink">'+text+'</a>';
const more=()=>'<button data-source class="textlink">'+tr('くわしい しりょう','出典・計算方法')+'</button>';
const topButton=()=>'<a href="#home" class="textlink">'+tr('はじめに もどる','表紙に戻る')+'</a>';
const x=()=>'<button class="close" data-close aria-label="とじる">'+icon('x')+'</button>';
const number=n=>Math.round(n*10)/10;
const foodName=i=>young?({9:'あかぴーまん',10:'ぶろっこりー'}[i]||foods[i][1]):foods[i][0];
const fe=i=>foods[i][4]*foods[i][5];
const fmt=mcg=>(Math.round(mcg/100)/10).toFixed(1);
const nameOf=i=>'<a href="https://fooddb.mext.go.jp/details/details.pl?ITEM_NO='+foods[i][3]+'" target="_blank" rel="noopener noreferrer">'+(foods[i][2].includes(foods[i][0])?foods[i][2]:foods[i][0]+'・'+foods[i][2])+'（'+foods[i][3].split('_')[1]+'）</a>';
function nav(){
 $('.browse').textContent=tr('さくひんを みる',galleryPath.length+'の作品を見る');
 const links='<a href="#collection">'+tr('さくひん','作品集')+'</a>'+ids.map((id,i)=>'<a href="#'+id+'">'+ed.nav[i]+'</a>').join('');
 $('.primary').innerHTML=links;
 $('#level span').textContent=mode===0?'ひらがな':mode===1?'よみかた':ed.name;
 $('#level').setAttribute('aria-label','よみかたをえらぶ　'+ed.name);
 $('#overline').textContent=ed.cover[0]; $('#lead').innerHTML=ed.cover[1];$('#sub').innerHTML=ed.cover[2];$('.start span').textContent=ed.cover[3];
 $('#levels').innerHTML=x()+'<h2 id="levelTitle">よみかたを えらぶ</h2><p>えらぶと、おはなしと くいずが かわります。</p><div class="list">'+editions.map((l,i)=>'<button data-mode="'+i+'" aria-pressed="'+(mode===i)+'"><span>'+l.name+'<small>'+l.who+'</small></span>'+(mode===i?icon('check'):'')+'</button>').join('')+'</div>';
 $('#contents').innerHTML=x()+'<h2 id="tocTitle">もくじ</h2><nav class="list">'+links+'<button data-level>よみかた <small>'+ed.name+'</small></button><button data-source>'+tr('しりょう','出典・このサイトについて')+'</button></nav>';
 $('footer').innerHTML='<div class="inner foot">'+$('.brand').outerHTML+'<div><button class="textlink" data-level>よみかた</button>'+more()+topButton()+'</div></div>';
}
function dialog(content){
 for(let d of $$('dialog[open]'))if(d!==content)d.close();
 if(!content.open){content.showModal();content.scrollTop=0}
}
function references(){
 const sources=[
 ['厚生労働省','日本人の食事摂取基準（2025年版）','https://www.mhlw.go.jp/stf/newpage_44138.html','報告書の一覧と正誤表。数値は2025年版を使用。'],
 ['厚生労働省','微量ミネラル「鉄」・鉄の食事摂取基準','https://www.mhlw.go.jp/content/10904750/001316469.pdf#page=60','本文286頁以降、基準表345頁。体内の鉄量、吸収、再利用、年齢別推奨量と付加量。'],
 ['文部科学省','日本食品標準成分表（八訂）増補2023年','https://fooddb.mext.go.jp/','可食部100gあたりの成分値を使用。食品別の参照先は下記に掲載。'],
 ['米国国立衛生研究所（NIH）','Iron — Health Professional Fact Sheet','https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/','非ヘム鉄とビタミンC、鉄欠乏の経過、フェリチンと炎症。'],
 ['米国国立衛生研究所（NIH）','Vitamin C — Health Professional Fact Sheet','https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/','ビタミンCの役割と鉄の吸収。'],
 ['Hallberg ほか','食事に含まれるビタミンCと鉄の吸収','https://pubmed.ncbi.nlm.nih.gov/3700141/','食事の内容を変えて、ビタミンCと鉄の吸収の関係を調べた研究。'],
 ['世界保健機関（WHO）','Anaemia','https://www.who.int/news-room/fact-sheets/detail/anaemia','貧血の症状や原因、予防。'],
 ['NCBI Bookshelf','Physiology, Oxygen Transport','https://www.ncbi.nlm.nih.gov/books/NBK538336/','ヘモグロビンの構造と酸素の結合。'],
 ['PubMed Central','鉄と筋肉の機能に関する研究','https://pmc.ncbi.nlm.nih.gov/articles/PMC12037468/','ミトコンドリアの電子伝達における鉄の役割。']
 ];
 $('#sources').innerHTML=x()+'<h2 id="sourcesTitle">'+tr('てつがくこれくしょんの しりょう','鉄学コレクションについて')+'</h2>'+(young?'<p>えの いろや おおきさは、みやすい ように かえて あるよ。くいずの てんすうで、きみの からだに てつが たりているかは わからないよ。</p><h3>おうちの ひとへ</h3>':'')+'<p>みそ汁の豆腐に含まれる鉄と、肺で酸素を受け取る鉄。その間には、どんな道のりがあるのでしょう。『鉄学コレクション』は、絵を動かしながら読める教科書です。表紙は鉄を題材にした作品です。図や動画では、仕組みが見えるように色や大きさ、速さを変えています。</p><p>ここにある数字やクイズの結果で、鉄が足りているかは判断できません。気になる症状が続くときは医療機関に、治療中の食事については担当の医師や管理栄養士にご相談ください。</p><h3>参考資料</h3>'+sources.map(s=>'<div class="ref"><small>'+s[0]+'</small><a href="'+s[2]+'" target="_blank" rel="noopener noreferrer">'+s[1]+'</a><p>'+s[3]+'</p></div>').join('')+'<h3>食品の成分値と計算方法</h3><p>成分表の100gあたりの値に、食べられる部分の重さ（g）を掛け、100で割ります。鉄は図鑑で選んだ2品、または「一日の食卓」の6品を足し、最後に小数第1位に四捨五入しました。調味料やごはんなど、選んだ食品以外は含みません。ビタミンCは添えた野菜か果物1品の量です。</p><div class="foodref">'+foods.map((f,i)=>nameOf(i)).join('')+'</div><p>お使いのブラウザには、選んだ読み方とアクセス解析の許可・拒否の設定を記憶します。年齢や区分、操作・入力・回答・結果は保存も送信もしません。アクセス解析は成人または保護者が許可した場合の公開サイト全体の閲覧数だけです。ページ下部から設定を変更できます。</p>';
 dialog($('#sources'))
}
function bigType(copy,noVoice=false){
 stopReading();
 const lines=copy.replaceAll('<br>','').match(/[^。！？]+[。！？]?[」』]?/gu)?.map(t=>t.trim()).filter(Boolean)||[copy];
 const reader=$('#reader');
 let pos=0;
 reader.innerHTML=x()+'<h2 id="readerLabel">'+tr('ひとつずつ よむ','一文ずつ読む')+'</h2>'+(noVoice?'<p class="unvoiced">'+tr('おとが でない ときは、ここで よめるよ。','音声を再生できませんでした。ここで一文ずつ読めます。')+'</p>':'')+'<div id="quote" aria-live="polite" aria-atomic="true"></div><div class="quoteControls"><button id="lastLine">'+tr('まえ','前へ')+'</button><span></span><button id="nextLine"></button></div>';
 const prev=$('#lastLine'),next=$('#nextLine');
 function update(){
  $('#quote').textContent=lines[pos];prev.disabled=!pos;
  $('.quoteControls span').textContent=(pos+1)+' / '+lines.length;
  next.textContent=pos+1===lines.length?tr('とじる','閉じる'):tr('つぎ','次へ');
  reader.scrollTop=0
 }
 prev.onclick=()=>{if(pos>0){pos--;update();if(!pos)next.focus({preventScroll:true})}};
 next.onclick=()=>{if(pos+1===lines.length)reader.close();else{pos++;update()}};
 reader.onkeydown=e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()};
 update();dialog(reader);next.focus({preventScroll:true})
}
window.readLines=bigType;
window.stopNarration=stopReading;
window.narrateWork=words=>speak(words);
function stopReading(){
 const growthVoice=$('#growthVoice');
 if(growthVoice){growthVoice.textContent=tr('きく','音声で聞く');growthVoice.setAttribute('aria-pressed','false')}
 if($('#readWork')){$('#readWork').textContent=tr('きく','音声で聞く');$('#readWork').setAttribute('aria-pressed','false')}
 if(speech){speech.onend=speech.onerror=null;window.speechSynthesis.cancel();speech=null}
 readAloud=false;
 if($('#say')){$('#say span').textContent=tr('きく','音声で聞く');$('#say').setAttribute('aria-pressed','false')}
}
function speak(words,control){
 const forArt=typeof words==='string',button=control||(forArt?$('#readWork'):$('#say')),target=forArt?button:$('#say span');
 const pressed=button.getAttribute('aria-pressed')==='true';
 stopReading();if(pressed)return;
 const copy=forArt?words:ed.story[step].map(s=>/[。！？]$/.test(s)?s:s+'。').join(' ').replaceAll('<br>',young?' ':'');
 if(typeof SpeechSynthesisUtterance==='undefined')return bigType(copy,true);
 speech=new SpeechSynthesisUtterance(copy.replace(/(\d)\s*L\b/g,'$1リットル').replace(/(\d)〜(\d)/g,'$1から$2').replace(/(\d)\s*nm/g,'$1ナノメートル').replace(/(\d)\s*g/g,'$1グラム').replaceAll('µm','マイクロメートル').replaceAll('（Cu）','').replaceAll('（Fe）','').replaceAll('ATP','エーティーピー').replaceAll('脾臓（ひぞう）','ひぞう').replaceAll('匙状爪（スプーン爪）','スプーン爪').replaceAll('むずむず脚症候群（きゃくしょうこうぐん）','むずむずきゃくしょうこうぐん').replaceAll('mg','ミリグラム').replaceAll('<br>','').replaceAll('Fe（鉄）','エフイー、鉄').replaceAll('。。','。'));speech.lang='ja-JP';speech.rate=young?.83:.95;
 const voice=window.speechSynthesis.getVoices().find(v=>v.lang.startsWith('ja')&&v.localService);
 if(voice)speech.voice=voice;
 speech.onend=stopReading;
 speech.onerror=()=>{if(!document.hidden&&!$('dialog[open]'))bigType(copy,true);else stopReading()};
 readAloud=true;button.setAttribute('aria-pressed','true');target.textContent=tr('とめる','読み上げを停止');window.speechSynthesis.speak(speech)
}
function story(){
 $('#story').innerHTML='<div class="inner">'+label(ed.nav[0],'THE JOURNEY')+'<div class="tabs" role="group" aria-label="てつの たび">'+ed.tabs.map((t,i)=>'<button data-step="'+i+'">'+t+'</button>').join('')+'</div><div class="chapter"><div class="scene"></div><div class="chaptertext"><div class="lines" aria-live="polite"></div><div class="storyactions"><button class="cta" id="next"></button>'+('speechSynthesis' in window?'<button id="say" aria-pressed="false"><svg class="ic" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg><span>'+tr('きく','音声で聞く')+'</span></button>':'')+'</div></div></div><div class="qa"><h3>'+tr('もっと しりたい','鉄とからだの疑問')+'</h3><div>'+ed.qa.map(a=>'<details><summary>'+a[0]+icon('plus')+'</summary><p>'+a[1]+'</p></details>').join('')+'</div></div></div>';
 if($('#say'))$('#say').onclick=speak;
 const one=document.createElement('button');one.className='lineReader';one.textContent=tr('おおきな もじ','一文ずつ読む');one.onclick=()=>bigType(ed.story[step].join(' '));$('.storyactions').append(one);
 $('#next').onclick=()=>{if(step<3){changeStep(step+1,true)}else location.hash='food'};
 changeStep(step)
}
let ticker;
function timeline(n){
 clearInterval(ticker);
 const duration=[7,4,10,24][n],panel=$('.scene');
 panel.innerHTML='<div class="screen">'+drawing(n,young)+'</div><div class="timebar"><button id="playScene" aria-label="うごきを とめる" aria-pressed="false"><span></span></button><input aria-label="アニメーションの じかん" type="range" min="0" max="'+duration+'" step="0.01" value="0"><small>'+tr('うごかしてみよう','スライドして観察')+'</small></div>';
 const svg=$('svg',panel),screen=$('.screen',panel),input=$('input',panel),btn=$('#playScene');
 if(!svg.pauseAnimations||!svg.getCurrentTime){$('.timebar',panel).hidden=true;return}
 function update(){
  const paused=svg.animationsPaused();
  if(!scrubbing)input.value=svg.getCurrentTime()%duration;
  btn.setAttribute('aria-pressed',String(paused));btn.setAttribute('aria-label',paused?'うごかす':'うごきを とめる')
 }
 let scrubbing=false;
 btn.onclick=()=>{if(svg.animationsPaused())svg.unpauseAnimations();else svg.pauseAnimations();update()};
 function jump(t){
  svg.pauseAnimations();svg.setCurrentTime(Math.max(0,Math.min(duration-.001,t)));update()
 }
 input.oninput=()=>jump(Number(input.value));
 function drag(e){const r=screen.getBoundingClientRect();jump((e.clientX-r.left)/r.width*duration);input.value=svg.getCurrentTime()}
 screen.onpointerdown=e=>{screen.setPointerCapture(e.pointerId);scrubbing=true;drag(e)};
 screen.onpointermove=e=>{if(scrubbing)drag(e)};
 screen.onlostpointercapture=()=>{scrubbing=false};
 update();ticker=setInterval(()=>{if(!document.hidden&&panel.getBoundingClientRect().bottom>=0&&panel.getBoundingClientRect().top<innerHeight)update()},100)
}
function changeStep(n,user){
 stopReading();step=n;
 $$('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
 timeline(n);
 const [h,t,e]=ed.story[n];
 $('.lines').innerHTML='<h2 id="storytitle">'+h+'</h2><p>'+t+'</p><p>'+e+'</p>';
 $('#next').textContent=step<3?tr('つぎへ','次へ')+'　'+ed.tabs[step+1]:ed.nav[1]+'へ';
 window.pauseArt?.();
 if(user){note([293.66,369.99,440,587.33][n]);$('#story').scrollIntoView({block:'start'})}
}
function food(){
 $('#food').innerHTML='<div class="inner">'+label(ed.nav[1],'IRON ON YOUR PLATE')+'<h2 id="foodtitle">'+ed.food[0]+'</h2><p class="intro">'+ed.food[1]+'</p><div class="kitchen"><div class="shelf" role="group" aria-label="'+tr('たべもの','食品を選ぶ')+'">'+foodGroups[0].map(i=>'<button data-main="'+i+'">'+plate(i)+'<span>'+foodName(i)+'</span><small>'+foods[i][5]+'g</small><b>'+fmt(fe(i))+' <small>mg</small></b></button>').join('')+'</div><div class="combo"><h3>'+tr('やさいか くだものを えらぶ','一緒に食べるなら、どれ？')+'</h3><div class="sides" role="group" aria-label="ビタミンC">'+foodGroups[1].map(i=>'<button data-side="'+i+'">'+plate(i)+foodName(i)+'</button>').join('')+'</div><div class="pair" aria-live="polite"></div></div></div><div class="duo"><h3>'+tr('てつと びたみんしー','鉄とビタミンCの関係')+'</h3><div><p>'+ed.food[2]+'</p><p>'+ed.food[3]+'</p><details class="compare"><summary>'+tr('びたみんしーは てつの かわりに なる？','ビタミンCは鉄の代わりになる？')+icon('plus')+'</summary><p>'+['さんそが くっつくのは てつ。びたみんしーは、おまめの てつを からだに とりこむ ときに はたらくよ。だから、どっちも いるんだ。','ビタミンCがあっても、酸素を運ぶヘモグロビンをつくるには鉄がいります。人はどちらも自分の体でつくれません。例えば朝ごはんの納豆と、食後のみかん。これで両方がとれます。','鉄はヘモグロビンの材料です。ビタミンCには、皮膚や腱にあるコラーゲンをつくるのを助ける働きもあります。どちらも体の中ではつくれないので、食事から両方をとります。','ビタミンCがあっても、ヘモグロビンの材料になる鉄は別に必要です。ビタミンCは非ヘム鉄の吸収に加え、コラーゲンの合成も助けます。どちらも体内ではつくれないので、食事からとります。'][mode]+'</p></details></div></div><div class="fine">'+tr('ぐらむは、たべられる ところの おもさ。おにくや あさりは ひを とおして たべてね。','重さは食べられる部分の一例です。牛肉とあさりは加熱前の重さで計算しました。食べるときは火を通します。青菜はゆでたもの、かつおは春獲りの生です。')+' '+more()+'</div></div>';
 pair()
}
function pair(){
 $$('[data-main]').forEach((b,i)=>b.setAttribute('aria-pressed',String(+b.dataset.main===mainFood)));$$('[data-side]').forEach((b,i)=>b.setAttribute('aria-pressed',String(+b.dataset.side===side)));
 const a=foods[mainFood],b=foods[side],c=number(b[8]*b[5]/100);
 $('.pair').innerHTML='<h4>'+(side===8?(mainFood===0?tr('やいた おにく','焼いた牛肉'):a[young?7:6].replace(/に$/,''))+tr('の あとに、みかん。','のあとに、みかん。'):(mainFood===0?tr('やいた おにく','焼いた牛肉'):a[young?7:6].replace(/に$/,''))+tr('と、','と')+b[young?7:6].replace(/を。$/,'。'))+'</h4><div class="sum"><span>'+tr('ふたしなに ある てつ','2品の鉄')+'</span><strong>'+tr('やく','約')+' <b>'+fmt(fe(mainFood)+fe(side))+'</b> mg</strong></div><div class="calcs">'+[mainFood,side].map(i=>'<p><span>'+foodName(i)+' '+foods[i][5]+'g</span><span>'+(fe(i)/1000).toFixed(2)+' mg</span></p>').join('')+'</div><p class="pairNote">'+tr('ふたつを たした あとの、およその かずだよ。','食品に含まれる鉄を足し、小数第1位に丸めました。体に吸収されるのは、その一部です。')+'</p><p class="vit">'+foodName(side)+tr('の びたみんしー　','のビタミンC　')+c+' mg</p>'
}
function ageText(i){
 return i===9?tr('75さいから','75歳以上'):rda[i][0]+tr('さい','歳')
}
function amount(){
 $('#amount').innerHTML='<div class="inner">'+label(ed.nav[2],'DAILY IRON')+'<div class="calc"><div><h2 id="amounttitle">'+ed.amount[0]+'</h2><p class="intro">'+ed.amount[1]+'</p><div class="selects"><label>'+tr('とし','年齢')+'<span><select id="age">'+rda.map((row,j)=>'<option value="'+j+'" '+(age===j?'selected':'')+'>'+ageText(j)+'</option>').join('')+'</select>'+icon('ch')+'</span></label><label>'+tr('くぶん','区分')+'<span><select id="kind"></select>'+icon('ch')+'</span></label></div><div id="caution"></div></div><div id="meter" aria-live="polite"></div></div><div class="duo"><h3>'+tr('どれくらい おもい？','数字の読み方')+'</h3><div><p>'+ed.amount[2]+'</p><p>'+ed.amount[3]+'</p></div></div><div class="fine">'+tr('おうちの ひとへ　','')+'厚生労働省「日本人の食事摂取基準（2025年版）」6歳以上の鉄の推奨量。 '+more()+'</div></div>';
 $('#age').onchange=e=>{age=+e.target.value;selectKind()};
 $('#kind').onchange=e=>{kind=+e.target.value;meter()};selectKind()
}
function selectKind(){
 let opts=young?['おとこのこ','おんなのこ','じょせい（げっけい あり）','にんしん しょき','にんしん ちゅうき・こうき','じゅにゅうき']:['男性','女性','女性（月経あり）','妊娠初期','妊娠中期・後期','授乳期'];
 if(rda[age][3]){
  opts[1]=tr('じょせい（げっけい なし）','女性（月経なし）');
  if(age<4)opts=opts.slice(0,3)
 }else opts=opts.slice(0,2);
 if(kind>=opts.length)kind=1;
 $('#kind').innerHTML=opts.map((v,i)=>'<option value="'+i+'" '+(kind===i?'selected':'')+'>'+v+'</option>').join('');
 meter()
}
function meter(){
 const row=rda[age],value=kind<3?row[kind+1]:row[2]+addOns[kind-3];
 let dots=reps(40,i=>'<circle cx="0" cy="-125" r="'+(i<value*2?4.7:2.6)+'" transform="rotate('+9*i+')" fill="'+(i<value*2?blueInk:'#b6c9e3')+'"/>');
 $('#meter').innerHTML='<svg viewBox="-140 -140 280 280" aria-hidden="true">'+dots+'</svg><div><span>'+tr('1にちの めやす','鉄の推奨量')+'</span><b>'+value.toFixed(1)+'</b><strong>'+tr('みりぐらむ','mg / 日')+'</strong></div><small>'+tr('あおい つぶ ひとつで 0.5mg','青い粒1つで 0.5mg')+'</small>';
 $('#caution').innerHTML=kind>=3?'<p>'+tr('にんしん・じゅにゅうき の めやす','同年齢の女性（月経なし）の推奨量に付加量を加算')+'<br>'+row[2].toFixed(1)+' mg ＋ '+addOns[kind-3].toFixed(1)+' mg</p>':kind===2?'<p>'+tr('げっけいの りょうが おおい ときは、おいしゃさんに そうだん しよう。','過多月経（月経血量が1周期80mL以上）の方には、この値を適用しません。気になるときは医療機関にご相談ください。')+'</p>':'';
}
function quiz(){
 $('#quiz').innerHTML='<div class="inner">'+label(ed.nav[3],'QUIZ')+'<div class="test"><div class="count"></div><div class="question" aria-live="polite"></div></div></div>';ask(false)
}
function ask(focus){
 let done=q>=ed.quiz.length;
 $('.count').innerHTML='<div><b>'+String(done?5:q+1).padStart(2,'0')+'</b><span> / 05</span></div><div class="progress">'+reps(5,i=>'<i class="'+(i<answers.length?'filled':i===q?'current':'')+'"></i>')+'</div><p>'+ed.name+'</p>';
 if(done){
  let count=answers.filter((a,i)=>a===ed.quiz[i][2]).length;
  $('.question').innerHTML='<h2 id="quiztitle" tabindex="-1">'+tr('5もんの うち '+count+'もん せいかい！','5問中、'+count+'問正解！')+'</h2><p>'+tr('きょう たべた ものを、ずかんで さがしてみよう。','食べもの図鑑で、今日の食事に近い組み合わせを探してみてください。')+'</p>'+answers.map((a,i)=>a===ed.quiz[i][2]?'':'<details><summary>'+ed.quiz[i][0]+icon('plus')+'</summary><p>'+ed.quiz[i][3]+'</p></details>').join('')+'<div class="again"><button class="cta" id="retry">'+tr('もういちど','もう一度挑戦')+'</button>'+go(1,ed.nav[1])+'</div>';
  $('#retry').onclick=()=>{answers=[];q=0;ask(true)}
 }else{
  const [question,options]=ed.quiz[q];
  $('.question').innerHTML='<h2 id="quiztitle" tabindex="-1">'+question+'</h2><div class="opts">'+options.map((a,i)=>'<button data-opt="'+i+'"><span>'+String.fromCharCode(65+i)+'</span>'+a+'</button>').join('')+'</div><div id="feedback"></div>'
 }
 if(focus){$('#quiztitle').focus({preventScroll:true});$('#quiz').scrollIntoView({block:'start'})}
}
function answer(index){
 if(answers.length>q)return;answers.push(index);
 const [question,opts,correct,why]=ed.quiz[q],hit=correct===index;
 note(hit?659.25:392);
 $$('[data-opt]').forEach((b,i)=>{b.disabled=true;b.classList.toggle('correct',i===correct);if(i===index&&!hit)b.classList.add('incorrect')});
 $('#feedback').innerHTML='<h3 tabindex="-1">'+(hit?tr('せいかい！','正解！'):tr('こたえは ','答えは ')+String.fromCharCode(65+correct)+'　'+opts[correct])+'</h3><p>'+why+'</p><button class="cta" id="continue">'+(q<4?tr('つぎの もんだい','次の問題'):tr('けっかを みる','結果を見る'))+'</button>';
 $('#feedback h3').focus({preventScroll:true});$('#feedback').scrollIntoView({block:'nearest'});
 $('#continue').onclick=()=>{q++;ask(true)}
}
function render(){
 ed=editions[mode];young=mode===0;
 document.body.classList.toggle('young',young);
 nav();story();food();window.mountDay(mode);teaTable.mount(mode);amount();growthStudy.mount(mode,speak,bigType,stopReading);quiz();window.mountCollection(mode);track()
}
window.fromWork=(dest,id,caption)=>{
 stopReading();
 if(typeof dest==='number'){changeStep(dest,false);dest='story'}
 if(id==='octopus'){mainFood=11;side=10;pair()}
 if(id==='citrus'){mainFood=2;side=8;pair()}
 if(id==='harvest'){mainFood=2;pair()}
 if(id==='hijiki'){mainFood=4;pair()}
 addReturn(dest,id,caption,true)
};
function addReturn(dest,id,caption,navigate){
 document.querySelectorAll('.return-work').forEach(n=>n.remove());
 const section=$('#'+dest);
 const link=document.createElement('a');
 link.className='return-work';link.href='#art-'+id;link.textContent=caption+tr('に もどる','の作品に戻る');
 (section.querySelector('.inner')||section).prepend(link);
 if(!navigate)return;history.pushState({via:id},'','#'+dest);
 link.focus({preventScroll:true});section.scrollIntoView({block:'start'})
};
function track(){
 const y=window.scrollY;
 $('#topbar').classList.toggle('scrolled',y>12);
 $$('.primary a').forEach((a,i)=>a.classList.toggle('active',$(a.hash).getBoundingClientRect().top<=innerHeight*.4&&$(a.hash).getBoundingClientRect().bottom>innerHeight*.4))
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a');if(!b)return;
 let d=b.dataset;
 if(b.closest('dialog')&&(b.matches('a[href^="#"]')||'close' in d))b.closest('dialog').close();
 if('level' in d||b.id==='level')dialog($('#levels'));
 if(b.classList.contains('menu'))dialog($('#contents'));
 if('source' in d)references();
 if('mode' in d){
  $('#levels').close();if(+d.mode===mode)return;
  let anchor=["work","growth","tea","day-table","collection",...ids].find(id=>$('#'+id).getBoundingClientRect().bottom>innerHeight*.33&&$('#'+id).getBoundingClientRect().top<innerHeight*.33);
  stopReading();mode=+d.mode;age=defaultAges[mode];kind=0;answers=[];q=0;
  try{localStorage.setItem('tetsugaku-edition',String(mode))}catch{}
  render();
  const art=window.selectedArtwork?.();
  if(art&&history.state?.via===art.id)addReturn(typeof art.dest==='number'?'story':art.dest,art.id,art.topic,false);
  if(anchor)$('#'+anchor).scrollIntoView({behavior:'instant'});else if(window.scrollY<innerHeight*.7)window.scrollTo({top:0,behavior:'instant'});
 }
 if('art'in d||'source'in d||'level'in d||b.id==='level'||b.classList.contains('menu'))stopReading();
 if('step'in d)changeStep(+d.step,true);
 if('main'in d){mainFood=+d.main;pair();note(330+mainFood*33);if(innerWidth<741&&$('.pair').getBoundingClientRect().bottom>innerHeight) $('.pair').scrollIntoView({block:'nearest'})}
 if('side'in d){side=+d.side;pair();note(440+side*22)}
 if('opt'in d)answer(+d.opt);
 if(b.tagName==='A')stopReading()
});
for(let d of $$('dialog'))d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()});
window.addEventListener('scroll',track,{passive:true});
window.addEventListener('pagehide',stopReading);
render();
})();