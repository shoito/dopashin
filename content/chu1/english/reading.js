// 英語の会話表現・長文読解（中1〜中3共通の部品）
// 会話・文法の問題集の図：答えの英文を大きく、ポイントを下に
const eBig=(en,jp)=>`<div class="ebig" style="font-size:clamp(20px,5.5vw,28px);font-weight:900;line-height:1.35;text-align:center">${en}</div>${jp?`<p class="jline">${jp}</p>`:''}`;
const eBankViz=cap=>(q,a,e)=>vSteps([{s:eBig(a,''),c:(e||'').replace(/<[^>]+>/g,'').split('→')[0]||cap},{s:eBig(a,cap),c:'声に出して3回読もう'}]);
// 長文：{t, p:[英文...], ja:[和訳...], qs:[[問い, 正解, '誤答,誤答,誤答', 解説, 根拠の文番号]]}
const ePsg=(ps,hl=-1)=>`<div class="psg"><b class="pt">${ps.t}</b>${ps.p.map((s,i)=>`<span class="ps${i===hl?' on':''}" lang="en"><sup>${i+1}</sup>${s} </span>`).join('')}</div>`;
function readDeck(id,name,P){deck(id,name,P.flatMap((ps,i)=>ps.qs.map((x,k)=>[`p${i}q${k}`,()=>{const[qq,a,w,e,hl]=x;
 const o=V(Q(`<div class="lead">${qq}</div>${ePsg(ps)}`,a,w.split('|'),e),{e:vSteps([{s:ePsg(ps,hl),c:`根拠は <b>${hl+1}文目</b>（黄色）`},{s:`<p lang="en" style="font-weight:800">${ps.p[hl]}</p><p class="jline">${ps.ja[hl]}</p>`,c:'和訳で確かめよう'}])});o.say=ps.p.join(' ');return o}])))}
