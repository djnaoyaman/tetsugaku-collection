'use strict';
(() => {
  // In-memory only. Preserve the six choices when the reader changes edition.
  let ledgerOpen=false;
  const menu = [3, 8, 1, 10, 0, 9];
  const pictures = [
    '<path d="M2 21h24M6 25h16M6 21a8 8 0 0 1 16 0M14 4v5M3 10l3 3M25 10l-3 3"/>',
    '<circle cx="14" cy="14" r="6.5"/><path d="M14 1v3M14 24v3M1 14h3M24 14h3M5 5l2 2M21 21l2 2M5 23l2-2M21 7l2-2"/>',
    '<path d="M14 3A11 11 0 1 0 25 17 10 10 0 0 1 14 3ZM22 3v6M19 6h6"/>'
  ];
  const shuffle = '<path d="M2 6h4c6 0 10 16 16 16h4m-4-4 4 4-4 4M2 22h4c2 0 4-2 5-4m6-8c2-3 3-4 5-4h4m-4-4 4 4-4 4"/>';
  const glyph = art => '<svg viewBox="0 0 28 28" class="ic" aria-hidden="true">'+art+'</svg>';
  const tint = [
    ['#ed7268','#ffc6b6'],['#71accf','#e9f2ff'],['#ffdfa7','#fff3d8'],
    ['#3470cb','#cb8239'],['#47a366'],['#148479'],['#ffc035'],['#ecd4ac'],
    ['#419b56','#ffb632'],['#419b56','#ff674c'],['#46a66c'],['#a74168','#ffd5d3']
  ];
  const namesForKids = {9:'あかぴーまん',10:'ぶろっこりー'};

  window.mountDay = function(mode) {
    const kitchen = document.querySelector('#food .kitchen');
    if (!kitchen) return;
    document.getElementById('day-table')?.remove();
    const young = mode === 0;
    const words = (a,b) => young ? a : b;
    const name = i => young ? (namesForKids[i] || foods[i][1]) : foods[i][0];
    const meals = words(['あさ','ひる','よる'],['朝','昼','夜']);
    const first = words('ひとしなめ','一品目');
    const second = words('やさいか くだもの','野菜か果物');
    const day = document.createElement('section');
    day.id = 'day-table';
    day.setAttribute('aria-labelledby','day-heading');
    function dish(slot) {
      const side = slot % 2;
      const caption = meals[slot >> 1] + 'の' + (side ? second : first);
      const options = foods.map((f,i) => {
        if (!foodGroups[side].includes(i)) return '';
        return '<option value="'+i+'"'+(menu[slot]===i?' selected':'')+'>'+name(i)+'　'+f[5]+'g</option>';
      }).join('');
      return '<label class="day-dish"><span class="day-art" aria-hidden="true"></span>'+
        '<span class="day-label" aria-hidden="true"><b></b><svg class="ic" aria-hidden="true"><use href="#ch"/></svg></span>'+
        '<span class="day-grams" aria-hidden="true"></span>'+
        '<select autocomplete="off" aria-label="'+caption+'">'+options+'</select></label>';
    }
    day.innerHTML =
      '<div class="day-title"><h3 id="day-heading">'+words('いちにちの しょくたく','一日の食卓')+'</h3>'+
      '<button type="button">'+glyph(shuffle)+words('ぜんぶ かえる','全部入れ替える')+'</button></div>'+
      '<p class="day-how">'+[
        'あさは なにを たべた？　えを おすと、おさらの なかみが かわるよ。',
        '朝ごはんの納豆を、ゆで卵にかえてみよう。下の合計はどう変わるかな？　絵をおすと、食べものを選べます。',
        '朝食、お弁当、夕食に二品ずつ。絵を押して、昨日食べたものに近い組み合わせをつくってみよう。',
        '朝、昼、夜に二品ずつ。絵を選んで一皿だけ替えると、その一皿で合計がどれだけ変わるかを確かめられます。'
      ][mode]+'</p>'+
      '<div class="day-trio">'+meals.map((time,j) =>
        '<div class="day-meal"><h4>'+glyph(pictures[j])+time+'</h4>'+dish(j*2)+dish(j*2+1)+'</div>'
      ).join('')+'</div>'+
      '<div class="day-result"><output aria-live="polite" aria-atomic="true"></output>'+
      '<div><p class="day-thought"></p><p class="day-method">'+words(
        'g（ぐらむ）は たべられる ところの おもさ。ここに でたのは、6つの おさらに ある てつを たした、およその かずだよ。1にちに いる てつの りょうとは ちがうよ。',
        '重さは食べられる部分だけ。鉄は選んだ6品を合計してから、小数第1位に丸めています。1日の推奨量や、体に吸収される量とは異なります。'
      )+'</p></div></div>';
    const breakdown=document.createElement('details');
    breakdown.className='meal-ledger';
    breakdown.innerHTML='<summary>'+words('てつの たしざんを みる','朝・昼・夜に分けて計算を見る')+'<svg class="ic" aria-hidden="true"><use href="#plus"/></svg></summary><div></div>';
    breakdown.open=ledgerOpen;
    breakdown.ontoggle=()=>{if(breakdown.isConnected)ledgerOpen=breakdown.open};
    day.append(breakdown);
    kitchen.after(day);
    function explain(total){
      const mg=n=>(n/1000).toFixed(2)+words(' みりぐらむ',' mg');
      const rows=meals.map((m,j)=>{
        const items=menu.slice(j*2,j*2+2);
        const sum=items.reduce((n,i)=>n+foods[i][4]*foods[i][5],0);
        return '<section><h5>'+m+'<span>'+mg(sum)+'</span></h5>'+items.map(i=>{
          const f=foods[i];
          const src='<a target="_blank" rel="noopener noreferrer" href="https://fooddb.mext.go.jp/details/details.pl?ITEM_NO='+f[3]+'">'+words(name(i),f[2].includes(f[0])?f[2]:f[0]+'（'+f[2]+'）')+'</a>';
          return '<div>'+src+'<span>'+f[5]+' g</span><b>'+mg(f[4]*f[5])+'</b></div>'
        }).join('')+'</section>'
      }).join('');
      breakdown.querySelector('div').innerHTML='<p>'+words('たべものの なまえを おすと、もとに した ひょうが ひらくよ。','食品名から文部科学省の成分表を開けます。可食部100gあたりの鉄の量に、選んだ重さ（g）を掛け、100で割ります。')+'</p>'+rows+
      '<p>'+words('ぜんぶで '+mg(total)+'。たべものの てつの うち、ちに はいるのは いちぶだよ。','丸める前の合計は '+mg(total)+'。足し算をたどれるように、小数第2位まで示しました。同じ食品でも鉄の量にはばらつきがあります。')+'</p><a href="#art-gate">'+[
        'てつが ちに はいる ところを みよう',
        'どこで鉄の通り道がせまくなる？',
        '合計から吸収量を決められない理由を、細胞の出口で見る',
        '食卓から血液までの間にある調節の仕組みを見る'
      ][mode]+'</a>'
    }
    const labels = [...day.querySelectorAll('.day-dish')];
    function draw(slot, animate) {
      const item = labels[slot], i = menu[slot];
      const art = item.querySelector('.day-art');
      art.dataset.item = i;
      art.style.setProperty('--tone', tint[i][0]);
      art.style.setProperty('--wash', tint[i][1] || '#e9f2ff');
      art.innerHTML = plate(i);
      if (animate) art.firstElementChild.classList.add('day-enter');
      item.querySelector('b').textContent = name(i);
      item.querySelector('.day-grams').textContent = foods[i][5] + ' g';
      item.querySelector('select').value = String(i);
    }
    function total(slot) {
      // f[4] is tenths of mg per 100 g, so f[4] * grams is exactly micrograms.
      const micrograms = menu.reduce((sum,i) => sum + foods[i][4]*foods[i][5],0);
      explain(micrograms);
      const mg = (Math.round(micrograms / 100) / 10).toFixed(1);
      day.querySelector('output').innerHTML = '<span>'+words('6つぶんの てつ','6品に含まれる鉄')+
        '</span><strong>'+words('やく','約')+' <b>'+mg+'</b> '+words('みりぐらむ','mg')+'</strong>';
      const main = menu[slot & ~1], side = menu[slot | 1];
      const plant = main >= 2 && main <= 5;
      day.querySelector('.day-thought').textContent = main===11 ? [
        'たこにも てつが あるよ。たまごと おなじ おもさで くらべてね。',
        'ゆでダコとゆで卵はどちらも50g。入れかえて、鉄の合計がどう変わるか見てみよう。',
        'マダコはゆでたものを50g。可食部100gに鉄0.2mgなので、ここでは0.1mgです。',
        'ゆでたマダコ50gとゆで卵50g。調理の状態と重さをそろえると、一品を替えたときの違いが見えてきます。'
      ][mode] : [
        name(main)+'と '+name(side)+'。どちらにも てつが あるよ。',
        '牛もも肉とかつおは、どちらも80g。入れかえたら、鉄の合計はどう変わるかな？',
        plant ? name(side)+'のビタミンCが、'+name(main)+'に含まれる非ヘム鉄の吸収を助けます。'
              : 'お弁当の一品を小松菜からほうれん草に変えたら？ どちらもゆでた葉を60gずつ使っています。',
        plant ? name(main)+'と'+name(side)+'。植物性の食品に含まれる非ヘム鉄は、ビタミンCと組み合わせると吸収されやすくなります。'
              : '同じ大豆から作っても、一度に食べる量は違います。ここでは納豆を40g、木綿豆腐を100gにしました。'
      ][mode];
    }
    labels.forEach((item,k) => {
      draw(k,false);
      item.querySelector('select').addEventListener('change', e => {
        menu[k] = Number(e.currentTarget.value);
        draw(k,true);
        total(k);
        window.ironNote?.([330,392,440,494,523,587][k]);
      });
    });
    day.querySelector('button').addEventListener('click',() => {
      menu.forEach((old,k) => {
        const choicesForDish = foodGroups[k%2];
        const unique = choicesForDish.filter(i => !menu.slice(0,k).includes(i));
        const fresh = unique.filter(i => i !== old);
        const choices = fresh.length ? fresh : unique;
        menu[k] = choices[Math.floor(Math.random()*choices.length)];
        draw(k,true);
      });
      total(0);
      window.ironNote?.(659.25);
    });
    total(0);
  };
})();
