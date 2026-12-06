// 美術：色相環（12色）
const HUE=[['赤','#e60033'],['赤みの橙','#f0502a'],['黄みの橙','#f8a400'],['黄','#ffe600'],['黄緑','#a8c813'],['緑','#22a84a'],['青緑','#009a8c'],['緑みの青','#0091b8'],['青','#0062ae'],['青紫','#3c3594'],['紫','#76308f'],['赤紫','#b3226f']];
const wheel=(hl=[],lines=[])=>{const cx=150,cy=140,r=100;let g='';HUE.forEach(([n,c],i)=>{const a=(i/12)*2*Math.PI-Math.PI/2,a2=((i+1)/12)*2*Math.PI-Math.PI/2,R=hl.includes(i)?r+14:r;
 const p=(t,rr)=>[cx+rr*Math.cos(t),cy+rr*Math.sin(t)];const[x1,y1]=p(a,R),[x2,y2]=p(a2,R),[x3,y3]=p(a2,R*.55),[x4,y4]=p(a,R*.55);
 g+=`<path d="M${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${R*.55} ${R*.55} 0 0 0 ${x4} ${y4}Z" fill="${c}" stroke="${hl.includes(i)?'currentColor':'#fff'}" stroke-width="${hl.includes(i)?3:1.5}"/>`;
 if(hl.includes(i)){const[tx,ty]=p((a+a2)/2,R+18);g+=vT(tx,ty+4,n,'text-anchor="middle" font-size="12" font-weight="900" fill="currentColor"')}});
 for(const[i,j]of lines){const m=t=>((t+.5)/12)*2*Math.PI-Math.PI/2;g+=`<line x1="${cx+60*Math.cos(m(i))}" y1="${cy+60*Math.sin(m(i))}" x2="${cx+60*Math.cos(m(j))}" y2="${cy+60*Math.sin(m(j))}" stroke="currentColor" stroke-width="3" stroke-dasharray="6 4" class="a-draw"/>`}
 return vS(300,290,g,'色相環')};
deck('hoshoku','色相環と補色',HUE.map(([n],i)=>{const j=(i+6)%12;return['h'+i,()=>V(Q(L(`12色の色相環で、「${n}」の補色（向かい合う色）は？`),HUE[j][0],[HUE[(i+5)%12][0],HUE[(i+7)%12][0],[HUE[(i+1)%12][0],'となりの色（類似色）']],`色相環で正反対の位置 → <b>${HUE[j][0]}</b>`),{q:wheel([i]),e:vSteps([{s:wheel([i,j],[[i,j]]),c:'補色はとなりに置くとたがいを引き立て、混ぜると無彩色に近づく'}])})]}));
// 美術：図で解くカード
deck('meido','明度・彩度・三原色（図）',[['m1',()=>V(Q(L('図のように、白に近づくほど高くなるのは？'),'明度',['彩度','色相','補色'],'明るさ＝<b>明度</b>'),{q:hideT(fScale('mei',6),/明度|彩度/),e:vSteps([{s:fScale('mei',6),c:'白に近いほど明度が高い'}])})],
 ['s1',()=>V(Q(L('図のように、あざやかさの度合いを何という？'),'彩度',['明度','色相','無彩色'],'あざやかさ＝<b>彩度</b>'),{q:hideT(fScale('sai',6),/明度|彩度/),e:vSteps([{s:fScale('sai',6),c:'右ほど彩度が高い（いちばん高い色が純色）'}])})],
 ['a1',()=>V(Q(L('光の三原色をすべて重ねると何色？'),'白',['黒','灰色','茶色'],'光は重ねるほど明るくなる（加法混色）→ <b>白</b>'),{q:hideT(fMix('add'),/中心/),e:vSteps([{s:fMix('add'),c:'赤＋緑＝黄、緑＋青＝シアン、赤＋青＝マゼンタ'}])})],
 ['a2',()=>V(Q(L('光の赤と緑を重ねると何色に見える？'),'黄',['茶','白','紫'],'赤＋緑 → <b>黄</b>（加法混色）'),{e:vSteps([{s:fMix('add'),c:'テレビやスマホの画面はこのしくみ'}])})],
 ['b1',()=>V(Q(L('色料の三原色をすべて混ぜると何色に近づく？'),'黒',['白','黄','青'],'色料は混ぜるほど暗くなる（減法混色）→ <b>黒に近い</b>'),{q:hideT(fMix('sub'),/中心/),e:vSteps([{s:fMix('sub'),c:'印刷のインクはこのしくみ（CMY＋黒）'}])})],
 ['b2',()=>V(Q(L('色料のシアンとイエローを混ぜると何色？'),'緑',['赤','紫','白'],'シアン＋イエロー → <b>緑</b>'),{e:vSteps([{s:fMix('sub'),c:'シアン＋マゼンタ＝青、マゼンタ＋イエロー＝赤'}])})]]);
deck('enkin','遠近法と構図（図）',[['p1',()=>V(Q(L('この図の遠近法は？'),'一点透視図法',['二点透視図法','空気遠近法','三分割法'],'消失点が1つ → <b>一点透視図法</b>'),{q:fPersp(1),e:vSteps([{s:fPersp(1),c:'奥へ向かう線がすべて1点に集まる'}])})],
 ['p2',()=>V(Q(L('この図の遠近法は？'),'二点透視図法',['一点透視図法','空気遠近法','日の丸構図'],'消失点が2つ → <b>二点透視図法</b>'),{q:fPersp(2),e:vSteps([{s:fPersp(2),c:'建物の角を正面から見るときに使う'}])})],
 ['c1',()=>V(Q(L('この構図は？'),'三分割法',['日の丸構図','シンメトリー','放射構図'],'線の交点に主役 → <b>三分割法</b>'),{q:hideT(fComp('3'),/構図|三分割|シンメトリー|対称|日の丸/),e:vSteps([{s:fComp('3'),c:'写真やポスターでもよく使う'}])})],
 ['c2',()=>V(Q(L('この構図は？'),'シンメトリー（左右対称）',['三分割法','日の丸構図','アシンメトリー'],'左右対称 → <b>シンメトリー</b>'),{q:hideT(fComp('sym'),/構図|三分割|シンメトリー|対称|日の丸/),e:vSteps([{s:fComp('sym'),c:'安定感・おごそかな感じ'}])})],
 ['c3',()=>V(Q(L('この構図は？'),'日の丸構図',['三分割法','シンメトリー','対角線構図'],'主役を真ん中 → <b>日の丸構図</b>'),{q:hideT(fComp('c'),/構図|三分割|シンメトリー|対称|日の丸/),e:vSteps([{s:fComp('c'),c:'力強いが単調になりやすい'}])})]]);
deck('chokoku','彫刻刀と版画（図）',[...CHISEL.map(([n,d,u])=>[n,()=>V(Q(L(`「${u}」のに向く彫刻刀は？`),n,CHISEL.filter(x=>x[0]!==n).map(x=>x[0]),`<b>${n}</b>：${u}`),{e:vSteps([{s:fChisel(n),c:'刃先の形で彫れる線が変わる'}])})]),
 ...PRINT.map(([n,u])=>[n,()=>V(Q(L(`赤いインクの位置から、この版画の種類は？`),n,PRINT.filter(x=>x[0]!==n).map(x=>x[0]),`<b>${n}</b>：${u}`),{q:hideT(fPrint(n),/./),e:vSteps([{s:fPrint(n),c:'どこにインクがつくかで4種類に分かれる'}])})])]);
deck('bijutsuzu','美術の年表（図）',AERA.flatMap(([area,list])=>list.flatMap(([n,a,b,ps])=>ps.split('・').filter(p=>!/像|戯画/.test(p)).map(p=>[p,()=>V(Q(L(`${p}が活躍した時代は？（${area}）`),n,sh(list.filter(x=>x[0]!==n).map(x=>x[0])).slice(0,3),`${p} → <b>${n}</b>`),{e:vSteps([{s:fAEra(p),c:'時代の流れの中で覚える'}])})]))));
BVIZ.shikisai=(q,a,e)=>{const s=q+a;if(/光の三原色|加法/.test(s))return vSteps([{s:fMix('add'),c:e||''}]);if(/色料|減法/.test(s))return vSteps([{s:fMix('sub'),c:e||''}]);if(/明度|明清|暗清|明るさ/.test(s))return vSteps([{s:fScale('mei'),c:e||''}]);if(/彩度|あざやか|純色/.test(s))return vSteps([{s:fScale('sai'),c:e||''}]);if(/補色|色相/.test(s))return vSteps([{s:wheel([0,6],[[0,6]]),c:e||''}]);return vSteps([{s:wheel([0,3,6,9]),c:e||'暖色（赤〜黄）・寒色（青緑〜青）'}])};
BVIZ.gihou=(q,a,e)=>{const s=q+a;const c=CHISEL.find(x=>s.includes(x[0]));if(c)return vSteps([{s:fChisel(c[0]),c:e||''}]);const p=PRINT.find(x=>s.includes(x[0])||x[1].split('・').some(y=>s.includes(y.split('（')[0])));if(p)return vSteps([{s:fPrint(p[0]),c:e||''}]);if(/一点透視/.test(s))return vSteps([{s:fPersp(1),c:e||''}]);if(/二点透視/.test(s))return vSteps([{s:fPersp(2),c:e||''}]);if(/三分割/.test(s))return vSteps([{s:fComp('3'),c:e||''}]);if(/シンメトリー|対称/.test(s))return vSteps([{s:fComp('sym'),c:e||''}]);return tBig(a,e,'表現の技法')};
BVIZ.bijutsushi=(q,a,e)=>vSteps([{s:fAEra(q+a),c:e||'作品・作者・時代をセットで'}]);
