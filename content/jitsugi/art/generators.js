// 美術：色相環（12色）
const HUE=[['赤','#e60033'],['赤みの橙','#f0502a'],['黄みの橙','#f8a400'],['黄','#ffe600'],['黄緑','#a8c813'],['緑','#22a84a'],['青緑','#009a8c'],['緑みの青','#0091b8'],['青','#0062ae'],['青紫','#3c3594'],['紫','#76308f'],['赤紫','#b3226f']];
const wheel=(hl=[],lines=[])=>{const cx=150,cy=140,r=100;let g='';HUE.forEach(([n,c],i)=>{const a=(i/12)*2*Math.PI-Math.PI/2,a2=((i+1)/12)*2*Math.PI-Math.PI/2,R=hl.includes(i)?r+14:r;
 const p=(t,rr)=>[cx+rr*Math.cos(t),cy+rr*Math.sin(t)];const[x1,y1]=p(a,R),[x2,y2]=p(a2,R),[x3,y3]=p(a2,R*.55),[x4,y4]=p(a,R*.55);
 g+=`<path d="M${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${R*.55} ${R*.55} 0 0 0 ${x4} ${y4}Z" fill="${c}" stroke="${hl.includes(i)?'currentColor':'#fff'}" stroke-width="${hl.includes(i)?3:1.5}"/>`;
 if(hl.includes(i)){const[tx,ty]=p((a+a2)/2,R+18);g+=vT(tx,ty+4,n,'text-anchor="middle" font-size="12" font-weight="900" fill="currentColor"')}});
 for(const[i,j]of lines){const m=t=>((t+.5)/12)*2*Math.PI-Math.PI/2;g+=`<line x1="${cx+60*Math.cos(m(i))}" y1="${cy+60*Math.sin(m(i))}" x2="${cx+60*Math.cos(m(j))}" y2="${cy+60*Math.sin(m(j))}" stroke="currentColor" stroke-width="3" stroke-dasharray="6 4" class="a-draw"/>`}
 return vS(300,290,g,'色相環')};
deck('hoshoku','色相環と補色',HUE.map(([n],i)=>{const j=(i+6)%12;return['h'+i,()=>V(Q(L(`12色の色相環で、「${n}」の補色（向かい合う色）は？`),HUE[j][0],[HUE[(i+5)%12][0],HUE[(i+7)%12][0],[HUE[(i+1)%12][0],'となりの色（類似色）']],`色相環で正反対の位置 → <b>${HUE[j][0]}</b>`),{q:wheel([i]),e:vSteps([{s:wheel([i,j],[[i,j]]),c:'補色はとなりに置くとたがいを引き立て、混ぜると無彩色に近づく'}])})]}));
BVIZ.shikisai=tViz(s=>/三原色/.test(s)?'光は加法混色（明るく）、色料は減法混色（暗く）':'色の三属性：色相・明度・彩度');
BVIZ.gihou=tViz(s=>/彫刻刀|刀/.test(s)?'彫刻刀は刃の形で使い分け':/遠近|透視/.test(s)?'遠近法':'モダンテクニック・デザイン');
BVIZ.bijutsushi=tViz(s=>/北斎|広重|師宣|宗達|雪舟|運慶|鳥獣|ジャポニスム/.test(s)?'日本の美術':'作品・作者・時代をセットで');
