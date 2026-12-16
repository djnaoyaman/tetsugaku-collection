'use strict';
(()=>{
const works=[
 {id:'stars',label:['うちゅう','宇宙'],name:'STELLAR IRON',start:60,paint:drawStars,
  title:['ほしが はじけた！','血の中に、星のかけら。'],
  guide:['ほしを ひろげてみよう','星の爆発を指でたどる'],ends:[['ほし','ひろがる'],['爆発前','宇宙に広がる']],
  copy:[
  ['ほしが ばくはつすると、なかに あった てつが とおくまで とびちる。ちきゅうが できる ずっと まえにも、そんな ことが あったんだ。','いま、きみの ちの なかで さんそを はこんでいる てつ。ずっと ずっと さかのぼると、ほしまで たどりつくよ。'],
  ['地球と鉄。先にできたのは、どっちだと思う？　地球が生まれる前に、宇宙にはもう鉄がありました。','星が爆発してまき散らした鉄の一部が、やがて地球の材料になりました。今、あなたの赤血球の中で酸素とくっついている鉄にも、そんな長い歴史があります。'],
  ['星が爆発した跡には、どれほどの鉄があるのでしょう。観測の手がかりは、鉄が出す特有のX線です。カシオペヤ座Aでは、鉄だけで地球およそ7万個分の質量と推定されています。','太陽系の鉄にも、いくつもの星の爆発が関わっています。大質量星が最期に起こす爆発のほか、白色矮星という星の爆発も、宇宙に鉄をまき散らしました。'],
  ['X線で超新星の残骸を眺めると、鉄の分布がわかります。元素によって、放つX線のエネルギーが違うからです。カシオペヤ座Aに広がる鉄の質量は、地球のおよそ7万倍と見積もられています。','では、私たちの血の鉄もこの星から？　ここで見ているのは、鉄が宇宙に広がった一例です。太陽系の鉄の起源はもっと古く、大質量星の重力崩壊による爆発と白色矮星の爆発の両方にさかのぼります。']],
  refs:[['NASA / Chandra','https://www.chandra.harvard.edu/elements/']]},
 {id:'ocean',label:['うみ','太古の海'],name:'ANCIENT OCEAN',start:52,paint:drawOcean,
  title:['うみの なかが みどり？','太古の海は緑だった？'],
  guide:['てつの つぶを ふやそう','鉄を含む粒子の多さを変える'],ends:[['すくない','おおい'],['少ない','多い']],
  copy:[
  ['むかしの うみに もぐったら、なにいろの ひかりが みえたかな。てつの はいった つぶを ふやしてみよう。','つぶが あおい ひかりを すいとると、みどりが めだつね。むかしの うみも こうだったかも、と かんがえている ひとが いるよ。'],
  ['昔の海には、今よりたくさんの鉄がとけていました。そこに酸素が加わると、鉄をふくむ小さなつぶができます。','つぶが青い光を吸いこめば、水の中で緑の光が目立つかもしれません。緑の光を使って育つ生き物がいるのは、こんな海でくらしていたから？　研究者たちが考えた「緑の海仮説」です。'],
  ['緑の光を使って光合成をするシアノバクテリアがいます。その能力が、昔の海で役立ったとしたら？','海水に溶けた鉄が酸化してできる粒子は、青い光を吸収します。水中では緑の光が目立ち、それを利用できる生物が繁栄したかもしれない。2025年に発表された仮説です。'],
  ['約25億年前の海に差し込んだ光の色を、今どうやって調べるのか。研究者たちは、三価鉄の沈殿が水中を進む光に及ぼす影響を計算し、現生のシアノバクテリアを使った実験と照らし合わせました。','水中で緑の光が優勢になり、その光を集める仕組みが進化した可能性があります。計算や実験から組み立てた仮説です。当時の海を上から見たとき、どこまで緑に見えたかはわかりません。']],
  refs:[['東北大学','https://www.es.tohoku.ac.jp/JP/?p=3618'],['Matsuo et al., 2025','https://pubmed.ncbi.nlm.nih.gov/39966498/']]},
 {id:'oxygen',label:['さんそ','酸素'],name:'FOUR BONDS',start:50,paint:drawOxygen,
  title:['さんそが ぴたっ。','酸素の席は、四つ。'],
  guide:['さんそを つけたり はなしたり','酸素を鉄に近づけてみよう'],ends:[['はなす','つける'],['離れる','結びつく']],
  legend:['ぎんいろは てつ。しろい つぶは ふたつで さんその ひとくみ。この えの なかで いくつ くっつくか、かぞえてね。','銀の球は鉄原子、白い2粒で酸素分子1つ。絵で結合した分子を数えます。実際の結合順序や速さを再現したものではありません。'],
  copy:[
  ['しろい つぶが ふたつで ひとくみ。これが さんそだよ。ぎんいろの たまに ちかづけてみて。いくつ くっついたかな。','はいで くっついた さんそは、あしの きんにくの ところで はなれるよ。ぎんいろの てつは、そのまま のこるね。'],
  ['赤血球の中からヘモグロビンを一つ取り出して、大きくした絵です。銀色の丸は鉄。いくつ見つかりますか。','鉄は4つあります。鉄一つに、酸素の分子が一つずつくっつきます。白いつぶを二つで一組と数えると、全部で4組運べます。'],
  ['一呼吸ごとに鉄を使い切っていたら、食事が追いつきそうにありません。酸素を離すところまで、絵を戻してみてください。','ヘモグロビンの中には、鉄原子を中心にしたヘムが4つあります。酸素が離れても鉄はヘムに残り、肺でまた酸素と結合できます。'],
  ['ヘモグロビンは四つの部分からできていて、それぞれがヘムを一つ持っています。ヘムの中心の二価鉄に結合できる酸素は1分子。白い球を二つ一組で描いたのは、酸素分子が二つの酸素原子からできているためです。','数字を押すと、結合した酸素が0〜4分子の絵を比べられます。実際には酸素が結合していくにつれ、残る場所での結びつきやすさも変わります。操作の目盛から血液の酸素飽和度や酸素分圧は読み取れません。']],
  refs:[['NCBI Bookshelf','https://www.ncbi.nlm.nih.gov/books/NBK2263/'],['成人ヘモグロビンの結合に関する研究','https://pmc.ncbi.nlm.nih.gov/articles/PMC4526547/'],['米国NIH','https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/']]},
 {id:'run',label:['はしる','スポーツ'],name:'IN MOTION',start:68,paint:drawRun,
  title:['はしる あしにも、てつ。','歩く。走る。息がはずむ。'],
  guide:['あるく はやさを かえてみよう','歩く速さから走る速さへ'],ends:[['あるく','はしる'],['歩く','走る']],
  copy:[
  ['あるいて、はしって、また あるく。はしりだすと、あしの うごきと いっしょに、いきも はやく なるね。','たくさん うごく きんにくは、さんそを たくさん つかうよ。そこまで さんそを はこぶ ときに、ちの なかの てつが はたらくんだ。'],
  ['歩いていた人が走り出すと、足の筋肉が使う酸素も増えます。肺から筋肉まで、酸素はどうやってとどくのでしょう。','血液の中で酸素を運ぶのはヘモグロビン。筋肉の中で酸素をたくわえるのはミオグロビン。名前が似たこの二つ、どちらにも鉄が入っています。'],
  ['息がはずむころ、足の筋肉はたくさんの酸素を使っています。血液で酸素を運ぶヘモグロビンにも、筋肉で酸素を蓄えるミオグロビンにも、鉄が含まれます。','鉄が不足すると、持久力に影響が出ることがあります。ただ、タイムだけで原因はわかりません。いつもの練習でひどく疲れる日が続くなら、食事や休養のことも含めて、保健室や医療機関で相談してください。'],
  ['一歩を踏み出す筋肉に酸素を運ぶ。筋肉の中に酸素を蓄える。酸素を使って栄養素からエネルギーを取り出す。走る足を追うと、鉄の出番が三度あります。','ここで変えられるのは、歩く速さと走る速さです。鉄の不足が持久力や疲労感に影響することはありますが、鉄を多くとるほど速く走れるという関係はありません。']],
  refs:[['日本スポーツ振興センター','https://www.jpnsport.go.jp/hpsc/study/nutrition/reason/function/iron.html'],['Australian Institute of Sport','https://www.ausport.gov.au/ais/position_statements/iron-deficiency']]},
 {id:'memory',label:['のう','脳'],name:'TRACE OF LIGHT',start:0,paint:IronLights.mind,
  title:['どこが ひかった？','光った順番、覚えてる？'],
  copy:[
  ['さいしょに ひかったのは どこ？　つぎは？　ひかりが きえたら、おなじ じゅんばんで まるを おしてみて。','おぼえる ときに はたらくのが、あたまの なかの「のう」。のうが そだつ ときにも、てつが いるよ。あそびの けっかで、てつが たりているかは わからないよ。'],
  ['丸が光っているあいだに、場所と順番をおぼえます。全部消えてから、指で同じ順番におせるかな？','見たものを少しのあいだおぼえておけるのは、脳のはたらきの一つです。脳が育つときにも鉄がいります。いくつ当たったかで、鉄が足りているかはわかりません。'],
  ['黒板からノートに目を移しても、さっき見た文字をしばらく覚えている。この遊びでも、光が消えてから指を動かすまで、順番を少しの間覚えておきます。','鉄は脳の発達にも必要です。鉄欠乏性貧血で集中しにくくなることはありますが、ゲームの正解数から体の鉄の量はわかりません。'],
  ['光が消えたあとも、直前の順番を覚えておく。電話番号を見て、別の画面に打ち込むときにも、短い間だけ情報をとどめておきます。','鉄は成長期の脳の発達に必要で、鉄欠乏性貧血が記憶や集中に影響することもあります。この遊びの結果から、脳の機能や鉄の過不足を判定することはできません。']],
  refs:[['米国CDC','https://www.cdc.gov/infant-toddler-nutrition/vitamins-minerals/iron.html'],['米国NIH','https://ods.od.nih.gov/factsheets/Iron-Consumer/']]},
 {id:'night',label:['ねむり','眠り'],name:'RESTLESS NIGHT',start:6,paint:IronLights.dream,
  title:['あしが むずむず。','布団に入ると、脚がむずむずする。'],
  guide:['あしを うごかす ほうへ ずらしてね','脚を動かすほうへずらし、波の変化を見る'],ends:[['じっとする','うごかす'],['じっとする','脚を動かす']],
  copy:[
  ['おふとんに はいって、じっと していると、あしが むずむず。すこし うごかすと、らくに なる ひとが いるよ。','てつが たりない ことが、かかわっている ときも あるんだ。ねむれない よるが つづいたら、どんな かんじか おうちの ひとに はなしてね。'],
  ['夜、じっとしていると、どうしても足を動かしたくなる。歩くと、しばらく楽になる。こうしたことが起こる病気を「むずむず脚症候群（きゃくしょうこうぐん）」といいます。','鉄の不足が関係する場合もあります。ねむれない理由はいろいろあるので、気になるときは、どんなときに足が気になるかを家の人に話してみてください。'],
  ['夕方から夜、座ったり横になったりしたときに脚を動かしたくなる。動かしている間は楽になる。むずむず脚症候群にみられる特徴です。','脳の中の鉄の少なさが関係する場合があります。眠れないというだけで鉄不足かどうかはわかりません。眠りが妨げられるときは、医療機関で相談してください。'],
  ['布団に入ってじっとすると、脚を動かしたくてたまらない。いったん起きて歩くと、しばらく楽になる。むずむず脚症候群では、こうした症状が夕方から夜にかけて出やすくなります。','脳内の鉄の少なさが関係するという説があります。不眠の原因はさまざまです。眠りを妨げる症状が続くときは、自己判断で鉄剤を飲まず、医療機関でご相談ください。']],
  refs:[['米国国立神経疾患・脳卒中研究所','https://www.ninds.nih.gov/health-information/disorders/restless-legs-syndrome']]},
 {id:'nail',label:['つめ','爪'],name:'ON THE SURFACE',start:47,paint:IronLights.nail,
  title:['すぷーん みたいな つめ？','爪の横顔を見たことがありますか。'],
  guide:['つめの かたちを かえてみよう','爪の反り具合を変えてみよう'],ends:[['まるい','くぼむ'],['丸み','くぼみ']],
  copy:[
  ['つめを よこから みてみよう。すこし やまに なっているかな。まんなかが へこんで、すぷーんに にた かたちに なる ことも あるよ。','てつが たりない ときにも おきるけれど、つめを みるだけでは わからないんだ。きになる ことが あったら、おとなに みせてね。'],
  ['つめを上から見たときと、横から見たとき。どちらが、つめの反り方を見分けやすいでしょう。真ん中がくぼんで先が上を向くと、スプーンに似てきます。','「スプーンづめ」は、鉄が足りなくて貧血になった人に、まれにみられます。ほかの理由でも起こるので、形だけで鉄の量はわかりません。'],
  ['爪の中央がくぼんで、縁が反り返る。横から見ると名前の由来がわかる「スプーン爪」です。鉄欠乏性貧血でまれにみられます。','爪に繰り返し力がかかって、形が変わることもあります。見た目で原因を決めず、気になる変化が続けば、医療機関で相談してください。'],
  ['爪の中央がへこみ、縁が上を向くと、横顔がさじに似てきます。匙状爪（スプーン爪）と呼ばれます。絵は反り具合がわかるように強調してあります。','鉄欠乏性貧血でまれにみられる変化ですが、爪に繰り返し力がかかることでも起こります。反りの深さを見ても、体内の鉄の量を読み取ることはできません。']],
  refs:[['英国NHS','https://www.nhs.uk/conditions/iron-deficiency-anaemia/'],['杏林医学会雑誌','https://www.jstage.jst.go.jp/article/kyorinmed/49/2/49_169/_pdf']]},
 gateStudy,inkStudy,octopusStudy,meteoriteStudy,kettleStudy,...livingIron(),panStudy
];
// Keep the original drawing functions; grade their materials and light in place.
works.sort((a,b)=>galleryPath.indexOf(a.id)-galleryPath.indexOf(b.id));
const oxygenCount=v=>Math.floor(Math.min(100,Math.max(0,v))/25);

const area=document.getElementById('collection');
const by=(id)=>document.getElementById(id);
let level=1,pick=1,idx=0,last=0,seconds=1.5,frame=0,seen=false,stilled=false;
let values=works.map(w=>w.start);
let capillaryStep=null,ferritinView=false,energyStep=null;
const say=(a,b)=>level===0?a:b;
const getPos=()=>works.findIndex(w=>location.hash==='#art-'+w.id);
idx=getPos()>=0?getPos():works.findIndex(w=>w.id==='capillary');
const title=i=>works[i].title[pick],topic=i=>works[i].label[pick];
const heading=i=>works[i].id==='ferritin'&&pick?title(i).replace('直径12ナノメートル','<span class="ferritin-unit">直径12ナノメートル</span><wbr>'):title(i);
let observer,resize,timers=[],filter=0,projecting=false,showtime=0,cycleStart=0,showFrame,notesLast=-1;
const theatre=by('theatre');
function paint(canvas,work,t,u){
 const c=canvas.getContext('2d');c.save();c.setTransform(canvas.width/800,0,0,canvas.height/530,0,0);
 if(work.id==='capillary')work.paint(c,t,u,canvas.id==='liveprint'&&capillaryStep!==null?capillaryObservation.index:null);
 else if(work.id==='ferritin')work.paint(c,t,u,canvas.id==='liveprint'&&ferritinView);
 else if(work.id==='energy')work.paint(c,t,u,canvas.id==='liveprint'?energyStep:null);
 else work.paint(c,t,u);
 c.restore()
}
function refresh(){
 if(!seen&&!projecting&&'IntersectionObserver' in window)return;
 const canvas=by('liveprint');if(!canvas)return;
 const px=Math.min(1600,Math.max(400,Math.round(canvas.clientWidth*Math.min(2.5,devicePixelRatio||1))));
 if(canvas.width!==px){canvas.width=px;canvas.height=Math.round(px*.6625)}
 paint(canvas,works[idx],seconds,values[idx]/100)
}
function tick(tm){
 frame=0;if(document.hidden||!seen||stilled||works[idx].id==='memory')return;
 if(tm-last>=32){seconds+=Math.min(.075,(tm-last)*.001);last=tm;if(!showtime)refresh()}
 frame=requestAnimationFrame(tick)
}
function awaken(){if(!frame&&seen&&!stilled&&!document.hidden)frame=requestAnimationFrame(tick)}
const capillaryLabels=()=>level===0?['まえ','まんなか','あと']:['通る前','通過中','通過後'];
const capillaryNotes=()=>level===0?['しるしは ひだり。まるみを みてね。','しるしは まんなか。つぶが ほそく なった。','しるしは みぎ。まるみが もどった。']:['左側。細い場所に入る手前の赤血球。','中央。壁に沿って横長に変形した赤血球。','右側。通過後に丸みを取り戻す赤血球。'];
function syncCapillary(){
 const status=by('capillaryState');
 if(!status)return;
 const line=capillaryStep===null?say('3つの ばしょを おして おなじ つぶを みよう','3つの地点で同じ赤血球を止めて観察する。'):capillaryNotes()[capillaryStep];
 if(status.textContent!==line)status.textContent=line;
 document.querySelectorAll('[data-capillary-step]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.capillaryStep===capillaryStep)));
 const pic=by('liveprint');if(pic)pic.setAttribute('aria-label',capillaryStep===null?title(idx):line);
 const caption=by('caption');if(caption){const fact=say('あかい つぶの なかの てつは、さんそを はこぶよ。','赤血球に含まれる鉄はヘモグロビンの一部。');if(caption.textContent!==fact)caption.textContent=fact;}
}
function syncFerritin(){
 const button=by('ferritinLens'),status=by('ferritinState');
 if(!button||!status)return;
 const v=values[idx],amount=v===0?say('てつの つぶは なし','中身を描いていない状態'):v<50?say('てつの つぶは すこし','中身が少ない状態'):say('てつの つぶは たくさん','中身が多い状態');
 const line=ferritinView?say('てまえの からが うすく なったよ。なかを みてね。','手前の殻を透かし、内側の鉱物を見ています。'):say('まるい から。なかが どう なっているか みてみよう。','殻の全体を表示。手前を透かすと中身が見やすくなります。');
 button.setAttribute('aria-pressed',String(ferritinView));
 if(status.textContent!==line)status.textContent=line;
 by('scrub')?.setAttribute('aria-valuetext',amount+'。'+say('えの なかの ひかく','模式図での比較'));
 by('liveprint')?.setAttribute('aria-label',line+' '+amount+'。');
}
const energyFact=()=>say('ぎんの つぶは そのまま。ひかりは でんしが うつる え。','銀色は鉄を含む部位。白い光は電子の受け渡しの表現。');
function syncEnergy(){
 const next=by('energyNext'),reset=by('energyReset'),status=by('energyState');
 if(!next||!reset||!status)return;
 const fold=energyFold(values[idx]/100)+1;
 const location=say('えの ひだ '+fold+'ばん','絵のひだ '+fold+' / 12');
 const line=energyStep===null?say('うけわたしを みると、ひかりが ひとつに なるよ。','ひだを選び、銀色の部位を一つずつ照らす。'):location+'。'+say((energyStep+1)+'ばんめが ひかった。ぎんの つぶは そのまま。','部位 '+(energyStep+1)+' / 3 に光。銀色の部位の位置は変わりません。');
 next.textContent=energyStep===null?say('うけわたしを みる','受け渡しを追う'):energyStep===2?say('はじめの ひかりに','最初の光に戻る'):say('つぎへ ひかりを','光を一つ渡す');
 reset.disabled=energyStep===null;
 if(status.textContent!==line)status.textContent=line;
 by('scrub')?.setAttribute('aria-valuetext',location);
 by('liveprint')?.setAttribute('aria-label',line+' '+energyFact());
}
function control(){
 const btn=by('freeze');if(!btn)return;
 btn.setAttribute('aria-pressed',String(stilled));
 btn.setAttribute('aria-label',stilled?say('うごかす','動かす'):say('うごきを とめる','動きを止める'));
 if(!stilled){capillaryStep=null;energyStep=null;}syncCapillary();syncFerritin();syncEnergy();awaken()
}
function soundtrack(){
 const btn=by('speaker');if(!btn)return;
 const on=by('sound').getAttribute('aria-pressed')==='true';
 btn.textContent=(on?'♪  ':'')+say('おと','音')+' '+(on?'ON':'OFF');btn.setAttribute('aria-pressed',on);
}
function stopShow(quiet=true){
 if(quiet)score.silence();
 cancelAnimationFrame(showFrame);
 showtime=0;
 const play=by('animateAll');
 if(play){play.setAttribute('aria-pressed','false');play.textContent=say('▶　うごかす','▶　自動でたどる')}
}
function tune(n){
 if(n===notesLast)return;
 notesLast=n;
 window.ironNote?.([220,246.94,293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880][n],.027)
}
function wire(){
 const track=by('scrub'),screen=by('picture');
 const playingScore=works[idx].id==='ink';
 const readScore=playingScore?score.bind(track,!level,refresh):null;
 if(playingScore){
   track.onkeydown=e=>{
    if(!['ArrowLeft','ArrowDown','ArrowRight','ArrowUp'].includes(e.key))return;
    e.preventDefault();stopShow();
    const delta=e.key==='ArrowLeft'||e.key==='ArrowDown'?-1:1;
    update((score.index(+track.value/100)+delta)*100/7,true)
   }
 }
 const update=(value,listen=false)=>{
   values[idx]=Math.round(Math.max(0,Math.min(100,value)));
   track.value=values[idx];track.style.setProperty('--p',values[idx]+'%');
   if(works[idx].id==='gate'){
    const phase=ironGate.phase(values[idx]),line=ironRoutes.gate[4+pick][phase];
    track.setAttribute('aria-valuetext',line);
    screen.setAttribute('aria-label',line+' '+[say('あいずを おくる','合図を送る'),say('でぐちを おう','出口を追う'),say('もういちど','最初に戻す')][phase]);
    const status=by('gateState');if(status&&status.textContent!==line)status.textContent=line;
   }else if(playingScore)readScore(values[idx],listen);
   else if(works[idx].id==='octopus'){
    const pos=values[idx];
    const description=pos===0?say('さんそが はなれた。うえは とうめい、したは くらい あか。','酸素が離れ、上はほぼ無色、下は暗い赤。'):pos===100?say('さんそが ついた。うえは あお、したは あか。','酸素が結合し、上は青、下は鮮やかな赤。'):say('さんそが うごいているよ','酸素が移動中')+' '+pos;
    track.setAttribute('aria-valuetext',description);
    if(pos===0||pos===100||!screen.hasAttribute('aria-label')||!showtime)screen.setAttribute('aria-label',description+say(' おすと かわるよ',' 押して酸素の結合と解離を切り替える'));
   }else if(works[idx].id==='meteorite'){
    const line=values[idx]<34?say('ひだりから ひかり','左からの光'):values[idx]>66?say('みぎから ひかり','右からの光'):say('まうえから ひかり','正面からの光');
    track.setAttribute('aria-valuetext',line);screen.setAttribute('aria-label',line+'。'+ironRoutes.meteorite[4+pick][values[idx]<34?0:values[idx]>66?2:1])
   }else if(works[idx].id==='pan'){
    const line=ironRoutes.pan[4+pick][ironPan.phase(values[idx])];
    track.setAttribute('aria-valuetext',line);screen.setAttribute('aria-label',line)
   }else if(works[idx].id==='capillary'){
    track.setAttribute('aria-valuetext',values[idx]===0?say('ひろい みち','広い血管'):values[idx]===100?say('ほそい みち','狭い血管'):say('みちの はばを かえる とちゅう','幅を変える途中の模式図'));
    syncCapillary();
   }else if(works[idx].id==='ferritin'){
    syncFerritin();
   }else if(works[idx].id==='energy'){
    syncEnergy();
   }else if(works[idx].id==='oxygen'){
    const n=oxygenCount(values[idx]),moving=values[idx]%25!==0;
    const line=say('くっついた さんそ '+n+'くみ / 4くみ','結合した酸素分子 '+n+' / 4');
    const desc=line+(moving?say('。とちゅうの え。','。移動途中の模式図。'):'');
    track.setAttribute('aria-valuetext',desc);
    const counter=by('oxygenCount');if(counter&&counter.textContent!==line)counter.textContent=line;
    document.querySelectorAll('[data-oxygen-step]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.oxygenStep*25===values[idx])));
   }else track.setAttribute('aria-valuetext',works[idx].ends[pick].join(' – ')+' '+values[idx]+'%');
   if(listen&&!playingScore&&works[idx].id!=='hijiki')tune(Math.round(values[idx]/10));
   const title=by('caption');
   if(title){
    const x=values[idx],id=works[idx].id;
    const line=id==='energy'?energyFact():id==='capillary'?say('あかい つぶの なかの てつは、さんそを はこぶよ。','赤血球に含まれる鉄はヘモグロビンの一部。'):id==='oxygen'?say('ぎんいろは てつ。しろい ふたつぶで さんそ。','銀の球は鉄。白い球二つで酸素1分子。'):ironRoutes[id][4+pick][id==='gate'?ironGate.phase(x):id==='pan'?ironPan.phase(x):x<26?0:x<(id==='cycle'?71:67)?1:2];
    if(title.textContent!==line)title.textContent=line
   }
   refresh()
 };
 track.oninput=()=>{stopShow(!playingScore);capillaryStep=null;update(+track.value,true)};
 if(works[idx].id==='capillary'){
  document.querySelectorAll('[data-capillary-step]').forEach(btn=>btn.onclick=()=>{
   stopShow();capillaryStep=+btn.dataset.capillaryStep;
   seconds=capillaryObservation.time(capillaryStep);stilled=true;control();update(100);
  });
 }
 if(works[idx].id==='ferritin'){
  by('ferritinLens').onclick=()=>{
   stopShow();ferritinView=!ferritinView;stilled=true;control();refresh();
  };
 }
 if(works[idx].id==='energy'){
  by('energyNext').onclick=()=>{stopShow();energyStep=energyStep===null?0:(energyStep+1)%3;stilled=true;control();refresh()};
  by('energyReset').onclick=()=>{stopShow();energyStep=null;control();refresh();by('energyNext').focus({preventScroll:true})};
 }
 if(works[idx].id==='oxygen'){
  document.querySelectorAll('[data-oxygen-step]').forEach(btn=>btn.onclick=()=>{stopShow();update(+btn.dataset.oxygenStep*25,true)});
 }

 const point=e=>{
   capillaryStep=null;
   const r=screen.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   let u=playingScore?(x*800-182)/550:x;
   if(works[idx].id==='citrus'||works[idx].id==='ferritin')u=Math.min(1,Math.hypot(x-.5,(y-.5)*.6625)*2.4);
   if(works[idx].id==='harvest')u=1-y;
   update(u*100,true)
 };
 if(works[idx].id==='gate'){
  screen.tabIndex=0;screen.setAttribute('role','button');
  const advance=()=>{
   stopShow();
   const from=+track.value,to=[50,100,0][ironGate.phase(from)];
   if(stilled||to===0){update(to,true);return}
   const start=performance.now();showtime=1;
   function turn(now){
    if(!showtime||stilled||document.hidden){stopShow();return}
    const f=Math.min(1,(now-start)/740);
    update(from+(to-from)*f,false);
    if(f<1)showFrame=requestAnimationFrame(turn);
    else{stopShow();tune(to/10)}
   }
   showFrame=requestAnimationFrame(turn)
  };
  screen.onclick=advance;
  screen.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)advance()}};
 }else if(works[idx].id==='octopus'){
  screen.tabIndex=0;screen.setAttribute('role','button');
  const flip=()=>{
   stopShow();
   const from=values[idx],to=from>=50?0:100;
   if(stilled){update(to,true);return}
   const start=performance.now();
   showtime=1;
   const move=now=>{
    if(!showtime||document.hidden||stilled){stopShow();return}
    const p=Math.min(1,Math.max(0,(now-start)/1150));
    update(from+(to-from)*p*p*(3-2*p),true);
    if(p<1)showFrame=requestAnimationFrame(move);else stopShow()
   };
   showFrame=requestAnimationFrame(move)
  };
  screen.onclick=flip;
  screen.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)flip()}};
 }else if(works[idx].id==='pan'){
  screen.tabIndex=0;screen.setAttribute('role','button');
  const compare=()=>{stopShow();update([50,100,0][ironPan.phase(values[idx])],true)};
  screen.onclick=compare;
  screen.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)compare()}};
 }else{
 screen.onpointerdown=e=>{stopShow(!playingScore);screen.setPointerCapture(e.pointerId);point(e)};
 screen.onpointermove=e=>{if(screen.hasPointerCapture(e.pointerId))point(e)};
 }
 by('freeze').onclick=()=>{stopShow();chimes.cancel();stilled=!stilled;control()};control();
 const play=by('animateAll');
 if(play)play.onclick=()=>{
  if(showtime){stopShow();return}
  stilled=false;control();showtime=1;cycleStart=performance.now();notesLast=-1;
  play.setAttribute('aria-pressed','true');play.textContent=say('Ⅱ　とめる','Ⅱ　途中で止める');
  if(playingScore)readScore.restart();
  const run=time=>{
   if(!showtime||!projecting||document.hidden||stilled){stopShow();return}
   const k=Math.min(1,(time-cycleStart)/(playingScore?6700:12500));
   // Half a step of lead-in and tail gives all eight notes the same duration.
   update(playingScore?100*(8*k-.5)/7:50-50*Math.cos(k*Math.PI),true);
   if(k<1)showFrame=requestAnimationFrame(run);else stopShow()
  };
  showFrame=requestAnimationFrame(run)
 };
 update(values[idx])
}
function cancelGame(){timers.forEach(clearTimeout);timers=[]}
function game(){
 const keys=Array.from(document.querySelectorAll('.neuron')),trigger=by('startMem'),memo=by('memoryText');
 const len=[3,4,5,5][level];let seq=[],answer=[],open=false;
 const prompt=say('ひかった じゅんに おそう','光った順番に丸を押そう');
 const describe=text=>{memo.textContent=text};
 function cue(n){
  keys[n].classList.add('lit');window.ironNote?.([293.66,369.99,440,587.33,659.25][n]);
  timers.push(setTimeout(()=>keys[n].classList.remove('lit'),450))
 }
 function start(reset){
  if(!projecting&&by("picture").getBoundingClientRect().top<by("topbar").offsetHeight)by("work").scrollIntoView({behavior:"instant",block:"start"});
  cancelGame();answer=[];open=false;keys.forEach(k=>{k.classList.remove('lit');k.disabled=true});
  trigger.disabled=true;by('repeatMem').disabled=true;
  if(reset){
   seq=[];
   for(let i=0;i<len;i++){
    let n=Math.floor(Math.random()*5);seq.push(n===seq.at(-1)?(n+1)%5:n)
   }
  }
  describe(say('どこが ひかるかな？','光る順番を覚えよう'));
  const gap=level===0?990:840;
  seq.forEach((n,j)=>timers.push(setTimeout(()=>{describe((j+1)+' / '+len+'　'+(n+1)+say('ばん','番'));cue(n)},j*gap+420)));
  timers.push(setTimeout(()=>{
    describe(prompt);open=true;trigger.disabled=false;by('repeatMem').disabled=false;
    keys.forEach(k=>k.disabled=false);
    trigger.textContent=say('あたらしく','新しい問題')
  },len*gap+380))
 }
 keys.forEach((key,n)=>{key.disabled=true;key.onclick=()=>{
  if(!open)return;cue(n);answer.push(n);
  const correct=seq[answer.length-1]===n;
  if(correct&&answer.length<len){describe(answer.map(k=>k+1).join(' · ')+'　 '+answer.length+' / '+len);return}
  open=false;keys.forEach(k=>k.disabled=true);
  describe((correct?say('せいかい！','正解！'):say('こたえは ','光った順は '))+seq.map(k=>k+1).join(' · '));
 }});
 trigger.onclick=()=>start(true);
 by('repeatMem').onclick=()=>start(false);by('repeatMem').disabled=true
}
function review(w){
 const [q,a,b,why]=quickQuestions[w.id][level];
 const options=Math.random()<.5?[a,b]:[b,a];
 const panel=by('checkArt');
 panel.innerHTML='<summary>'+say('もんだいに こたえる','この作品から一問')+'<svg class="ic" aria-hidden="true"><use href="#plus"/></svg></summary><h4>'+q+'</h4><div>'+options.map(opt=>'<button>'+opt+'</button>').join('')+'</div><p role="status"></p>';
 const buttons=panel.querySelectorAll('button');
 buttons.forEach((btn,j)=>btn.onclick=()=>{
  const right=options[j]===a;
  buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
  panel.querySelector('p').textContent=(right?say('せいかい！　','正解！　'):say('こたえは「','答えは「')+a+'」。')+why;
  window.ironNote?.(right?660:293.66)
 })
}
function selected(){
 return works.map((w,i)=>i).filter(i=>!filter||ironRoutes[works[i].id][0]+1===filter)
}
function adjacent(direction){
 const all=selected();
 return all[(all.indexOf(idx)+direction+all.length)%all.length]
}
function activatePainting(){
 const memory=works[idx].id==='memory';
 if(memory){game();refresh()}else wire();
 document.querySelectorAll('.tapDish').forEach((btn,j)=>{
   btn.onclick=()=>{window.stopNarration?.();stopShow();chimes.tap(btn,j,seconds,stilled)}
 });
 if('ResizeObserver' in window){resize=new ResizeObserver(refresh);resize.observe(by('picture'))}
 if('IntersectionObserver' in window){observer=new IntersectionObserver(([x])=>{seen=x.isIntersecting;if(seen){refresh();awaken()}});observer.observe(by('picture'))}else{seen=true;refresh();awaken()}
}
function stopPainting(){
 window.stopNarration?.();chimes.cancel();
 cancelGame();stopShow();resize?.disconnect();observer?.disconnect();notesLast=-1;
 seen=false;cancelAnimationFrame(frame);frame=0;
}
function pads(w){
 const memory=w.id==='memory';
 const puzzle=memory?IronLights.nodes.map(([x,y],j)=>'<button class="neuron" style="left:'+x/8+'%;top:'+y/5.3+'%" aria-label="'+(j+1)+'ばん">'+(j+1)+'</button>').join(''):'';
 const controls=memory?
 '<div class="mindbar"><p id="memoryText" role="status">'+say('きえたら ひかった じゅんに おしてね','光が消えたら、光った順に丸を押してください。')+'</p><div><button class="cta" id="startMem">'+say('はじめる','スタート')+'</button><button id="repeatMem" class="textlink">'+say('もういちど みる','同じ順番でもう一度')+'</button></div></div>':
 '<div class="scrubline"><button id="freeze"><span></span></button><div><label for="scrub">'+w.guide[pick]+'</label><div class="track"><span>'+w.ends[pick][0]+'</span><input id="scrub" type="range" min="0" max="100" value="'+values[idx]+'"><span>'+w.ends[pick][1]+'</span></div></div></div>';
 const compare=w.id==='capillary'?'<div class="capillary-control"><div role="group" aria-label="'+say('おなじ つぶの かたちを くらべる','同じ赤血球を観察する場所を選ぶ')+'">'+capillaryLabels().map((label,n)=>'<button data-capillary-step="'+n+'" aria-pressed="false">'+label+'</button>').join('')+'</div><p id="capillaryState" role="status"></p></div>':w.id==='ferritin'?'<div class="ferritin-control"><button id="ferritinLens" aria-pressed="false" aria-describedby="ferritinState">'+say('からを すかす','殻を透かす')+'</button><p id="ferritinState" role="status"></p></div>':w.id==='energy'?'<div class="energy-control"><div role="group" aria-label="'+say('ひかりを うつす','電子の受け渡しを観察する')+'"><button id="energyNext" aria-describedby="energyState"></button><button id="energyReset">'+say('ぜんたいに もどす','全体に戻す')+'</button></div><p id="energyState" role="status"></p></div>':w.id==='oxygen'?'<div class="oxygen-control"><p id="oxygenCount" aria-live="off"></p><div role="group" aria-label="'+say('すうじを おして さんその かずを かえる','模式図で結合した酸素分子の数を選ぶ')+'">'+[0,1,2,3,4].map(n=>'<button data-oxygen-step="'+n+'" aria-label="'+say('さんそ '+n+'くみ','酸素分子 '+n+' 個の結合')+'" aria-pressed="false">'+n+'</button>').join('')+'</div></div>':w.id==='gate'&&!projecting?'<p id="gateState" role="status"></p>':w.id==='ink'?score.controls(!level):w.id!=='hijiki'?'':'<div class="dishButtons">'+[say('すてんれす','ステンレス釜'),say('てつ','鉄釜')].map((s,j)=>'<button class="tapDish" aria-pressed="false" data-unit="'+say('かい','音')+'" data-no="'+say('　おとは おやすみ','　音声非対応')+'"><span>'+s+'</span><b>'+(j?'2.7':'0.3')+'&nbsp;mg</b></button>').join('')+'</div><div role="status" id="echoInfo">'+say('かまを おして、きいてね','釜を押して聞く。鉄0.3mgで一音。')+'</div>';
 return '<div id="picture"  data-scene="'+w.id+'" class="'+(memory?'memory':'')+'"><canvas id="liveprint" role="img" aria-label="'+title(idx)+'"></canvas>'+puzzle+'</div>'+compare+controls
}
const digits=n=>String(n).padStart(2,'0');
function project(i){
 const keepAngle=idx===i&&(works[i].id==='ferritin'||(works[i].id==='energy'&&energyStep!==null));stopPainting();if(works[i].id!=='capillary'||idx!==i||!stilled)capillaryStep=null;if(works[i].id!=='energy'||idx!==i||!stilled)energyStep=null;idx=i;if(!keepAngle)seconds=capillaryStep===null?1.5:capillaryObservation.time(capillaryStep);projecting=true;
 const w=works[i],memory=w.id==='memory';
 const next=adjacent(1),prev=adjacent(-1);
 by('artPanel').replaceChildren();
 theatre.innerHTML='<div class="proHead"><span lang="en">'+digits(i+1)+'　/　'+digits(works.length)+'</span><h2 id="theatreTitle" tabindex="-1">'+heading(i)+'</h2><button id="unproject" aria-label="'+say('とじる','閉じる')+'"><svg class="ic"><use href="#x"/></svg></button></div><div class="screening"><div class="artside">'+pads(w)+'</div></div><div class="proFoot">'+(memory?'':'<div id="caption"></div>')+'<div class="proKeys"><button id="prevPro" aria-label="'+say('まえへ','前の作品')+'">← <span>'+topic(prev)+'</span></button><div>'+(memory?'':'<button id="animateAll"></button>')+(w.id==='ink'||by('sound').style.display==='none'?'':'<button id="speaker"></button>')+'</div><button id="nextPro" aria-label="'+say('つぎへ','次の作品')+'"><span>'+topic(next)+'</span> →</button></div></div>';
 by('unproject').onclick=exitRoom;
 by('prevPro').onclick=()=>project(prev);by('nextPro').onclick=()=>project(next);
 if(by('speaker'))by('speaker').onclick=()=>{by('sound').click();soundtrack()};
 if(!theatre.open)theatre.showModal();
 by('theatreTitle').focus({preventScroll:true});theatre.scrollTop=0;
 soundtrack();stopShow();activatePainting();
 if(!memory&&!stilled)by('animateAll').click()
}
theatre.addEventListener('keydown',e=>{
 if(e.target.matches('input')||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();project(adjacent(e.key==='ArrowRight'?1:-1))}
});
theatre.addEventListener('cancel',e=>{e.preventDefault();exitRoom()});
theatre.addEventListener('close',()=>{if(!theatre.open)exitRoom()});
function exitRoom(){
 if(theatre.open)theatre.close();
 if(!projecting)return;
 stopPainting();projecting=false;theatre.replaceChildren();
 try{history.replaceState(null,'','#art-'+works[idx].id)}catch{}
 display(idx,false);by('room').focus({preventScroll:true});by('work').scrollIntoView({behavior:'instant'})
}
function display(i,focus){
 const keepAngle=idx===i&&(works[i].id==='ferritin'||(works[i].id==='energy'&&energyStep!==null));stopPainting();if(works[i].id!=='capillary'||idx!==i||!stilled)capillaryStep=null;if(works[i].id!=='energy'||idx!==i||!stilled)energyStep=null;idx=i;if(!keepAngle)seconds=capillaryStep===null?1.5:capillaryObservation.time(capillaryStep);
 const w=works[i],r=ironRoutes[w.id],to=adjacent(1);
 area.querySelectorAll('[data-art]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 const [a,b]=w.copy[level];
 const legend=w.legend?w.legend[pick]:w.id==='hijiki'?say('ゆでた ひじきを 100ぐらむずつ。しろい まる ひとつで、てつ 0.3みりぐらむ。','ゆでたひじきの可食部100gあたり。白い点一つが鉄0.3mg。'):w.id==='oxygen'?say('おおきな ぎんの たまは てつ。ちいさな ふたつぶで さんそ。','銀の球は鉄原子、白い2粒で酸素分子1つを表します。'):w.id==='cycle'?say('ときの ながれを はやめているよ。','誕生から再利用までの時間を縮めた模式図です。'):'';
 const source=w.refs.map((r,j)=>'<a target="_blank" rel="noopener noreferrer" href="'+r[1]+'">'+say((j+1)+'ばん',r[0])+'</a>').join('　');
 const readBtn='speechSynthesis' in window?'<button id="readWork" aria-pressed="false">'+say('きく','音声で聞く')+'</button>':'';
 const enlargement=readBtn+'<button id="room"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/></svg>'+say('おおきく みる','大きく見る')+'</button>';
 const trigger='<button class="bridge">'+(r[[2,3,6,7][level]]||r[2+pick])+' </button>';
 const more='<button class="cta" id="following">'+say('つぎは　','次の作品　')+topic(to)+'</button><a href="#collection" class="textlink">'+say('いちらん','作品一覧')+'</a>';
 by('work').innerHTML='<div class="artside"><div class="arthead"><span data-ref="'+digits(i+1)+' / '+digits(works.length)+'" lang="en">'+digits(i+1)+'　/　'+digits(works.length)+'　　 '+w.name+'</span>'+enlargement+'</div><div id="artPanel">'+pads(w)+'</div></div><div class="readside"><div class="pieceid">'+(w.id==='run'&&!level?'はしるときの てつ':say('てつと ','鉄と')+topic(i))+'</div><h3 tabindex="-1" id="currentWork">'+heading(i)+'</h3><div class="storycopy">'+(legend?'<p class="figkey">'+legend+'</p>':'')+'<p>'+a+'</p><p>'+b+'</p></div><button class="lineReader" id="readLines">'+say('おおきな もじで よむ','一文ずつ読む')+'</button><div class="workrefs">'+say('しりょう','資料')+'　'+source+'</div><details id="checkArt"></details>'+trigger+'<div class="workmore">'+more+'</div></div>';
 review(w);activatePainting();
 by('readLines').onclick=()=>{score.silence();chimes.cancel();window.readLines([title(i),legend,a,b].filter(Boolean).map(s=>/[。！？]$/.test(s)?s:s+'。').join(' '))};
 by('following').onclick=()=>choose(to,true);
 by('room').onclick=()=>project(idx);
 if(by('readWork'))by('readWork').onclick=()=>{score.silence();chimes.cancel();window.narrateWork([title(i),legend,a,b].filter(Boolean).map(s=>/[。！？]$/.test(s)?s:s+'。').join(' '))};
 by('work').querySelector('.bridge').onclick=()=>{score.silence();chimes.cancel();window.fromWork(r[1],w.id,topic(i))};
 window.selectedArtwork=()=>({id:w.id,topic:topic(i),dest:r[1]});
 if(focus){
   by('currentWork').focus({preventScroll:true});
   by('work').scrollIntoView({block:'start'})
 }
}
function choose(i,focus){
 try{if(location.hash!=='#art-'+works[i].id)history.pushState(null,'','#art-'+works[i].id)}catch{}
 display(i,focus);
 window.ironNote?.([293.66,329.63,369.99,440,493.88,587.33,659.25][i%7])
}
function filterFilm(group){
 filter=group;
 area.querySelectorAll('[data-group]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===filter)));
 const visible=selected();
 area.querySelectorAll('[data-art]').forEach((b,i)=>b.hidden=!visible.includes(i));
 area.querySelectorAll('[data-series]').forEach(section=>{
  const matching=[...section.querySelectorAll('[data-art]')].filter(btn=>!btn.hidden).length;
  const total=section.querySelectorAll('[data-art]').length;
  section.hidden=matching===0;
  section.querySelector('.film').classList.toggle('filtered',filter!==0);
  section.querySelector('.series-count').textContent=(filter?matching+' / ':'')+total+say('さくひん','作品')+(total<gallerySeriesSize?say('・つくっている とちゅう','・制作中'):'');
 });
 if(!visible.includes(idx))idx=visible[0];
}
function jump(){
 if(projecting){projecting=false;stopPainting();theatre.close();theatre.replaceChildren();display(idx,false)}
 const target=getPos();
 if(target>=0){
  if(!selected().includes(target))filterFilm(0);
  display(target,true)
 }
}
window.addEventListener('hashchange',jump);
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopShow();chimes.cancel();window.stopNarration?.()}else awaken()});
by('motion').addEventListener('click',()=>{stopShow();chimes.cancel();stilled=document.documentElement.classList.contains('paused');control()});
window.mountCollection=m=>{
 stopPainting();
 level=m;pick=level?1:0;stilled=capillaryStep!==null||document.documentElement.classList.contains('paused')||(works[idx].id==='ferritin'&&stilled)||energyStep!==null;
 const group=galleryGroups.map((g,i)=>'<button data-group="'+i+'">'+g[pick]+'</button>').join('');
 const film=works.map((w,i)=>'<button data-art="'+i+'" data-art-id="'+w.id+'" aria-label="'+topic(i)+'　'+title(i)+'"><span class="paper"><canvas width="640" height="424" aria-hidden="true"></canvas></span><span class="artlabel"><small>'+digits(i+1)+'</small>'+topic(i)+'</span></button>');
 const series=gallerySeries.map((ids,i)=>'<section class="workseries" data-series="'+i+'" aria-labelledby="seriesTitle'+i+'"><div class="series-head"><h3 id="seriesTitle'+i+'">'+say('しりーず ','シリーズ ')+digits(i+1)+'</h3><p class="series-count"></p></div><div class="film">'+ids.map(id=>film[galleryPath.indexOf(id)]).join('')+'</div></section>').join('');
 area.innerHTML='<div class="inner"><div class="galleryhead"><h2 id="gallerytitle">'+say('てつと あそぼう。','鉄をめぐる、'+works.length+'の作品。')+'</h2><p>'+say('すきな えを えらんで、さわってみよう。','絵を選ぶと、すぐ下で動かせます。')+'</p></div><div class="filmswitch" role="group" aria-label="'+say('なかまを えらぶ','テーマで選ぶ')+'">'+group+'</div>'+series+'<div id="work"></div></div>';
 area.querySelectorAll('[data-art]').forEach((btn,i)=>btn.onclick=()=>choose(i,true));
 area.querySelectorAll('[data-art] canvas').forEach((canvas,i)=>paint(canvas,works[i],1.5,works[i].start/100));
 area.querySelectorAll('[data-group]').forEach((btn,i)=>btn.onclick=()=>{
  filterFilm(i);display(idx,false);
  if(location.hash.startsWith('#art-'))history.replaceState(null,'','#collection')
 });
 filterFilm(filter);
 // Reserve the whole article before the browser resolves chapter anchors.
 display(idx,false);
};
window.addEventListener('load',()=>{if(getPos()>=0){
 const target=getPos();
 if(idx!==target)display(target,false);
 requestAnimationFrame(()=>by('work').scrollIntoView({behavior:'instant'}))
}},{once:true});
})();
