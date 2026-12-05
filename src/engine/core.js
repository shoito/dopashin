// 全教科で共通の小さな道具。問題データ（generators.js / banks）はこれを使う。
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const fm=n=>Number.isInteger(n)?String(n):String(+n.toFixed(2));
// 問題文。math があれば lead は小さな見出し、なければ lead を大きく表示
const L=(lead,math)=>math?`<p class="lead">${lead}</p><div class="math">${math}</div>`:`<p class="lead big">${lead}</p>`;
// 4択問題をつくる。cands から重複を除いて3つ、足りなければ fb() で補う。say は英語の読み上げ用
function Q(q,ans,cands,exp,fb,say){const set=[ans];for(const c of cands){if(c!=null&&!set.includes(c))set.push(c);if(set.length===4)break}
 let g=0;while(fb&&set.length<4&&g++<80){const c=fb();if(!set.includes(c))set.push(c)}const ch=sh(set);return{q,ch,ok:ch.indexOf(ans),ansH:ans,exp,say}}
const SK={};const def=(id,name,g)=>SK[id]={name,g};
// 問題集（banks/*.txt）を登録する。1行1問：問題|正解|誤答1,誤答2,誤答3|解説（解説は省略可）
function bank(id,name,txt,lead){const items=txt.trim().split('\n').map(l=>l.trim().split('|'));let deck=[];
 def(id,name,()=>{if(!deck.length)deck=sh(items);const[q,a,w,e]=deck.pop();return Q(lead?L(lead,q):L(q),a,sh(w.split(',')),e?`${e}<br>→ <b>${a}</b>`:`答え：<b>${a}</b>`)});
 SK[id].items=items}
