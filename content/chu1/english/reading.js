// 英語の会話表現・長文読解（中1〜中3共通の部品）
// 会話・文法の問題集の図：答えの英文を大きく、ポイントを下に
const eBig=(en,jp)=>`<div class="ebig" style="font-size:clamp(20px,5.5vw,28px);font-weight:900;line-height:1.35;text-align:center">${en}</div>${jp?`<p class="jline">${jp}</p>`:''}`;
const eFill=(q,a)=>{const m=q.match(/（[　\s]*）|\([\s　]*\)|_{2,}/);if(!m)return null;let head=q.slice(0,m.index),tail=q.slice(m.index+m[0].length);if(/[A-Za-z,.!?\x27]$/.test(head))head+=' ';if(/^[A-Za-z]/.test(tail))tail=' '+tail;const jm=tail.match(/（([^）]*[ぁ-んァ-ヶ一-龥][^）]*)）/);const t2=tail.replace(/（[^）]*）/g,'');return{blank:`${head}<span class="x-dim" style="text-decoration:none">（ ? ）</span>${t2}`,full:`${head}<span class="x-new">${a}</span>${t2}`,jp:jm?jm[1]:''}};
const ePat=ee=>{const pat=ee.split(/[：:→]/)[0];if(!/＋/.test(pat))return'';return vChips(pat.split('＋').map((t,i)=>[t.replace(/（[^）]*）/g,'').trim(),['x','r','g','k'][i%4]+(i===1?' a-pop':'')]))};
const eBankViz=cap=>(q,a,e)=>{const ee=(e||'').replace(/<[^>]+>/g,'').trim(),f=eFill(q,a),chips=ePat(ee);
 if(f)return vSteps([{s:eBig(f.blank,f.jp),c:'どこに何が入る？'},{s:eBig(f.full,f.jp),c:ee||cap},...(chips?[{s:chips,c:'形で覚える'}]:[])]);
 const key=(ee.split(/[＝=：]/)[0]||'').split(/[\s\/〜~]+/).filter(w=>/^[a-z\x27]{2,}$/i.test(w)).map(w=>w.toLowerCase());
 const hl=a.split(' ').map(w=>{const b=w.toLowerCase().replace(/[^a-z\x27]/g,'');return b&&key.some(k=>b===k||(k.length>3&&b.startsWith(k.slice(0,4))))?`<span class="x-new">${w}</span>`:w}).join(' ');
 return vSteps([{s:eBig(q.replace(/<[^>]+>/g,''),''),c:'こんな場面で'},{s:eBig(hl,''),c:ee||cap},...(chips?[{s:chips,c:'形で覚える'}]:[{s:eBig(a,''),c:'声に出して3回読もう'}])])};
// 長文：{t, p:[英文...], ja:[和訳...], qs:[[問い, 正解, '誤答,誤答,誤答', 解説, 根拠の文番号]]}
const ePsg=(ps,hl=-1)=>`<div class="psg"><b class="pt">${ps.t}</b>${ps.p.map((s,i)=>`<span class="ps${i===hl?' on':''}" lang="en"><sup>${i+1}</sup>${s} </span>`).join('')}</div>`;
function readDeck(id,name,P){deck(id,name,P.flatMap((ps,i)=>ps.qs.map((x,k)=>[`p${i}q${k}`,()=>{const[qq,a,w,e,hl]=x;
 const o=V(Q(`<div class="lead">${qq}</div>${ePsg(ps)}`,a,w.split('|'),e),{e:vSteps([{s:ePsg(ps,hl),c:`根拠は <b>${hl+1}文目</b>（黄色）`},{s:`<p lang="en" style="font-weight:800">${ps.p[hl]}</p><p class="jline">${ps.ja[hl]}</p>`,c:'和訳で確かめよう'}])});o.say=ps.p.join(' ');return o}])))}
