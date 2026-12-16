'use strict';
const teaTable=(()=>{
 let scene=0;
 const text=[
  ['おちゃの じかんを かえると？','おとな 12にんが、おかゆを たべた ときの おはなし。おかゆの となりに、なにを おこう。','おみず','こうちゃ','あとで こうちゃ','この ひは おみず。つぎは「こうちゃ」を おしてみて。','こうちゃを いっしょに のんだ ひは、おみずの ひより おかゆの てつが からだに はいりにくかったよ。','こんどは 1じかん まってから こうちゃ。おかゆと いっしょに のんだ ときより、てつが からだに はいりやすく なったよ。','ここまでが、おとなの じっけん。きみの あさごはんに おまめが あったら、となりに みかんは どう？　びたみんしーが てつを とりこむのを たすけるよ。'],
  ['同じおかゆで、飲みものをかえたら？','イギリスで、大人の女性12人が日をかえて同じおかゆを食べました。飲みものを選んで、どんなちがいがあったか見てみよう。','水とおかゆ','紅茶とおかゆ','1時間後に紅茶','この日はおかゆと水。ここで体に入った鉄の量をもとに、紅茶の日とくらべました。','おかゆといっしょに紅茶を飲んだ日は、水の日よりも鉄が体に入りにくくなりました。','今度は紅茶を飲むのを1時間待ちました。おかゆといっしょに飲んだときより、体に入った鉄が多くなりました。','この実験だけで、お茶の時間を決めることはできません。反対に、鉄を取りこみやすくするのは、みかんなどにふくまれるビタミンCです。'],
  ['紅茶を飲むのを、1時間待ったら？','紅茶に含まれるポリフェノールは、非ヘム鉄の吸収を抑えることがあります。英国の研究で、女性12人が日を変えて同じおかゆを食べたときの結果を比べてみよう。','食事と水','食事と紅茶','食後1時間に紅茶','体に入った鉄を追跡できるように、おかゆに鉄の安定同位体を加えました。水を飲んだときの結果が比較の基準です。','おかゆに入っている鉄の量は同じ。それでも紅茶を一緒に飲むと、水のときより非ヘム鉄の平均吸収率が下がりました。','紅茶を飲むのを1時間遅らせると、食事中に飲んだときよりも、吸収を抑える作用が弱まりました。','比べたのは一食での吸収です。毎日の食事で鉄が足りているかはわかりません。吸収を助ける組み合わせには、豆腐と、ビタミンCを含む赤ピーマンがあります。'],
  ['食後の紅茶、すぐにいれますか。','英国で、貧血がなく鉄の蓄えも十分な女性12人が、日を変えて同じおかゆを食べました。おかゆに加えた鉄の安定同位体を追うと、飲み物と飲む時間で差が出ました。','食事中に水','食事中に紅茶','食後1時間に紅茶','水を飲んだとき、非ヘム鉄の吸収率は平均5.7％（標準偏差8.5ポイント）。この値を基準に、紅茶の影響を調べました。','紅茶を一緒に飲むと、平均3.6％（標準偏差4.2ポイント）。紅茶のポリフェノールには、非ヘム鉄の吸収を抑える働きがあります。','紅茶を1時間後に飲んだときは平均5.7％（標準偏差5.4ポイント）。食事中に紅茶を飲んだときより、吸収を抑える作用が弱まりました。','同じ条件でも、吸収率には個人差があります。この平均値を自分の献立に掛けたり、食後は必ず1時間待つと決めたりはできません。吸収を助ける組み合わせを試すなら、豆料理にビタミンCを含む赤ピーマンを添えてみてください。']
 ];
 function mount(mode){
  const s=text[mode],a=document.createElement('section');
  a.id='tea';a.setAttribute('aria-labelledby','teaTitle');
  a.innerHTML='<div class="teagrid"><div><h3 id="teaTitle">'+s[0]+'</h3><p>'+s[1]+'</p>'+
   '<svg viewBox="0 0 440 150" aria-hidden="true" stroke="#0033ad" stroke-width="2" fill="white" stroke-linejoin="round">'+
   '<path d="M14 124H426M27 76Q40 26 97 63Q125 61 138 77" fill="#e9f2ff"/><path d="M19 74Q30 117 65 118L66 124H99L100 118Q135 115 144 74Z" fill="#0033ad"/><path d="M30 82H135M35 90H130" stroke="white"/>'+
   '<g class="cup"><path d="M60 74Q120 61 71 106"/><path d="M0 64Q3 118 39 118Q78 117 78 64Z"/><ellipse class="brew" cx="39" cy="64" rx="39" ry="7"/><path d="M-14 118Q39 133 92 118Z"/><path d="M26 97Q19 92 18 83" stroke-width="4"/></g>'+
   '<g transform="translate(370 40)"><circle r="32"/>'+Array.from({length:12},(_,i)=>'<path d="M0 -29v4" transform="rotate('+i*30+')"/>').join('')+'<path d="M0 0V-22"/><path class="hour" d="M0 0V-15" stroke-width="5"/></g></svg></div>'+
   '<div><div class="teaChoice" role="group" aria-labelledby="teaTitle">'+s.slice(2,5).map(t=>'<button>'+t+'</button>').join('')+'</div><p role="status" aria-atomic="true"></p><p>'+s[8]+'</p><div class="workrefs">'+(mode?'資料':'しりょう')+'　<a href="https://pubmed.ncbi.nlm.nih.gov/29046302/" target="_blank" rel="noopener">'+(mode?'紅茶の時間・2017年':'1ばん')+'</a>　<a href="https://pubmed.ncbi.nlm.nih.gov/10999016/" target="_blank" rel="noopener">'+(mode?'飲み物と鉄':'2ばん')+'</a>　<a href="https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/" target="_blank" rel="noopener">'+(mode?'米国NIH':'3ばん')+'</a></div></div></div>';
  const choices=a.querySelectorAll('button');
  function select(i){
   scene=i;a.dataset.time=i;
   choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   a.querySelector('[role=status]').textContent=s[5+i]
  }
  choices.forEach((b,i)=>b.onclick=()=>select(i));select(scene);
  document.querySelector('#food .duo').after(a)
 }
 return {mount,text}
})();
