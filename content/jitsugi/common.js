// 実技4教科の共通部品：答えを大きく見せる図
const tBig=(a,e,cap)=>vSteps([{s:`<div style="font-size:clamp(20px,5.6vw,28px);font-weight:900;line-height:1.35;text-align:center">${a}</div>${e?`<p class="jline">${e}</p>`:''}`,c:cap||'ポイントを声に出して覚えよう'}]);
const tViz=(capf)=>(q,a,e)=>tBig(a,e,typeof capf==='function'?capf(q+a):capf);
const hideT=(svg,re)=>svg.replace(/<text([^>]*)>([^<]*)<\/text>/g,(m,a,t)=>re.test(t)?'':m);
