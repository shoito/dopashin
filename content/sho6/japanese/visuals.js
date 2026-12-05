// 小6国語の図解：熟語の組み立て、敬語の表
const JK={似た意味:{c:'g',a:'＝',d:'似た意味の漢字を重ねる'},反対の意味:{c:'m',a:'⇔',d:'反対（対）の意味の漢字を重ねる'},上が下を修飾:{c:'x',a:'→',d:'上の字が下の字をくわしくする'},'下が「〜を・〜に」':{c:'p',a:'←',d:'下の字が上の字の「〜を・〜に」にあたる'},打ち消し:{c:'n',a:'✕',d:'上の字（不・無・未・非）が下を打ち消す'}};
function jJuku(w,k){const t=JK[k];return vSteps([{s:vChips([[w[0],t.c,'a-pop'],[t.a,'q'],[w[1],t.c,'a-pop']]),c:`<b>${k}</b>：${t.d}`}])}
const KG=[['行く・来る','いらっしゃる','まいる・うかがう'],['言う','おっしゃる','申す・申し上げる'],['食べる','めしあがる','いただく'],['見る','ご覧になる','拝見する'],['する','なさる','いたす'],['いる','いらっしゃる','おる'],['会う','お会いになる','お目にかかる']];
function jKeigo(hl=''){const has=x=>hl&&x.includes(hl);return vSteps([{s:`<table class="ptab"><tr><th>ふつう</th><th>尊敬語<br>（相手の動作）</th><th>謙譲語<br>（自分の動作）</th></tr>${KG.map(r=>`<tr class="${r.some(has)?'on':''}"><td class="c">${r[0]}</td><td class="${has(r[1])?'on':''}" style="font-size:12px">${r[1]}</td><td class="${has(r[2])?'on':''}" style="font-size:12px">${r[2]}</td></tr>`).join('')}</table>`,c:'相手を上げる＝尊敬語、自分を下げる＝謙譲語'}])}
BVIZ.keigo=(q,a)=>jKeigo(a.replace(/（.*）/,'').split('・')[0]||'');
BVIZ.doon=(q,a,e,w)=>vSteps([{s:vChips([[a,'r a-pop'],...(w||[]).slice(0,2).map(x=>[x,'k'])]),c:e||''}]);
BVIZ.okuri=(q,a,e,w)=>vSteps([{s:jBig(a.replace(/^(.)/,'<span class="sp-add">$1</span>'))+`<p class="jline">✗ ${(w||[])[0]||''}</p>`,c:e||''}]);
BVIZ.bushu=(q,a)=>{const m=q.match(/「(.)」「(.)」(?:「(.)」)?/);return m?vSteps([{s:jBig([m[1],m[2],m[3]].filter(Boolean).join('　')),c:`共通の部首：<b>${a}</b>`}]):null};
